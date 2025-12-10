import React, { useEffect, useState } from 'react';
import api from '../api/axios';

const MyBookings = () => {
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showPaymentModal, setShowPaymentModal] = useState(false);
    const [selectedBooking, setSelectedBooking] = useState(null);
    const [paymentProcessing, setPaymentProcessing] = useState(false);

    useEffect(() => {
        fetchBookings();
    }, []);

    const fetchBookings = async () => {
        try {
            const response = await api.get('/bookings/');
            setBookings(response.data);
        } catch (error) {
            console.error('Failed to fetch bookings', error);
        } finally {
            setLoading(false);
        }
    };

    const openPaymentModal = (booking) => {
        setSelectedBooking(booking);
        setShowPaymentModal(true);
    };

    const handlePayment = async () => {
        setPaymentProcessing(true);
        try {
            // Simulate payment processing delay
            await new Promise(resolve => setTimeout(resolve, 1500));

            await api.post('/payments/', {
                booking: selectedBooking.id,
                amount: selectedBooking.total_amount
            });
            alert('✅ Payment Successful! (Dummy Payment - No real transaction)');
            setShowPaymentModal(false);
            fetchBookings();
        } catch (error) {
            console.error('Payment error:', error);
            alert('Payment failed. Please try again.');
        } finally {
            setPaymentProcessing(false);
        }
    };

    const handleCancel = async (bookingId) => {
        if (!window.confirm('Are you sure you want to cancel this booking?')) return;
        try {
            await api.post(`/bookings/${bookingId}/cancel/`);
            alert('Booking cancelled');
            fetchBookings();
        } catch {
            alert('Cancellation failed');
        }
    };

    if (loading) return <div className="flex justify-center items-center h-screen">Loading...</div>;

    return (
        <div className="container mx-auto p-6">
            <h1 className="text-3xl font-bold mb-8 text-gray-800">My Bookings</h1>

            {bookings.length > 0 ? (
                <div className="space-y-6">
                    {bookings.map(booking => (
                        <div key={booking.id} className="bg-white p-6 rounded-xl shadow-md flex flex-col md:flex-row justify-between items-center">
                            <div className="mb-4 md:mb-0">
                                <h3 className="text-xl font-bold text-gray-900">Booking #{booking.id}</h3>
                                <p className="text-gray-600">Date: {new Date(booking.travel_date).toLocaleDateString()}</p>
                                <p className="text-gray-600">People: {booking.number_of_people}</p>
                                <p className="text-lg font-bold text-blue-600 mt-2">Total: ₹{booking.total_amount}</p>
                            </div>

                            <div className="flex flex-col items-end space-y-2">
                                <span className={`px-3 py-1 rounded-full text-sm font-semibold 
                                    ${booking.status === 'Confirmed' ? 'bg-green-100 text-green-800' :
                                        booking.status === 'Pending' ? 'bg-yellow-100 text-yellow-800' :
                                            booking.status === 'Paid' ? 'bg-blue-100 text-blue-800' :
                                                'bg-red-100 text-red-800'}`}>
                                    {booking.status}
                                </span>

                                <div className="flex space-x-3 mt-2">
                                    {booking.status === 'Pending' && (
                                        <button
                                            onClick={() => openPaymentModal(booking)}
                                            className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
                                        >
                                            Pay Now
                                        </button>
                                    )}
                                    {booking.status !== 'Cancelled' && booking.status !== 'Paid' && (
                                        <button
                                            onClick={() => handleCancel(booking.id)}
                                            className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-colors"
                                        >
                                            Cancel
                                        </button>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="text-center py-12 bg-white rounded-xl shadow-sm">
                    <p className="text-gray-500 text-lg">You haven't made any bookings yet.</p>
                </div>
            )}

            {/* Payment Modal */}
            {showPaymentModal && selectedBooking && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                    <div className="bg-white rounded-xl p-8 max-w-md w-full mx-4">
                        <h2 className="text-2xl font-bold mb-4 text-gray-800">Dummy Payment</h2>
                        <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-6">
                            <p className="text-sm text-yellow-800">
                                ⚠️ This is a simulated payment. No real transaction will occur.
                            </p>
                        </div>

                        <div className="space-y-3 mb-6">
                            <div className="flex justify-between">
                                <span className="text-gray-600">Booking ID:</span>
                                <span className="font-bold">#{selectedBooking.id}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-600">Travel Date:</span>
                                <span className="font-bold">{new Date(selectedBooking.travel_date).toLocaleDateString()}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-600">Number of People:</span>
                                <span className="font-bold">{selectedBooking.number_of_people}</span>
                            </div>
                            <div className="flex justify-between text-lg pt-3 border-t">
                                <span className="font-bold">Total Amount:</span>
                                <span className="font-bold text-green-600">${selectedBooking.total_amount}</span>
                            </div>
                        </div>

                        <div className="flex space-x-3">
                            <button
                                onClick={handlePayment}
                                disabled={paymentProcessing}
                                className="flex-1 bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition-colors disabled:bg-gray-400"
                            >
                                {paymentProcessing ? 'Processing...' : 'Confirm Payment'}
                            </button>
                            <button
                                onClick={() => setShowPaymentModal(false)}
                                disabled={paymentProcessing}
                                className="flex-1 bg-gray-500 text-white py-3 rounded-lg hover:bg-gray-600 transition-colors disabled:bg-gray-400"
                            >
                                Cancel
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default MyBookings;
