import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../api/axios';

import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const PackageDetails = () => {
    const { id } = useParams();
    const [pkg, setPkg] = useState(null);
    const [travelDate, setTravelDate] = useState('');
    const [people, setPeople] = useState(1);
    const { user } = useAuth();
    const navigate = useNavigate();

    const [reviews, setReviews] = useState([]);
    const [rating, setRating] = useState(5);
    const [comment, setComment] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true);
                const [pkgResponse, reviewsResponse] = await Promise.all([
                    api.get(`/packages/${id}/`),
                    api.get(`/reviews/?package=${id}`)
                ]);
                setPkg(pkgResponse.data);
                setReviews(reviewsResponse.data);
                setError(null);
            } catch (err) {
                console.error('Error fetching package details:', err);
                setError('Failed to load package details. Please try again.');
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [id]);

    const handleReviewSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await api.post('/reviews/', {
                package: id,
                rating,
                review_text: comment
            });
            setReviews([...reviews, response.data]);
            setComment('');
            setRating(5);
            alert('Review submitted successfully!');
        } catch (error) {
            console.error('Review submission error:', error);
            alert('Failed to submit review. Please try again.');
        }
    };

    const handleBook = async () => {
        if (!user) {
            alert('Please login to book a package');
            navigate('/login');
            return;
        }

        if (!travelDate) {
            alert('Please select a travel date');
            return;
        }

        try {
            await api.post('/bookings/', {
                package: pkg.id,
                travel_date: travelDate,
                number_of_people: people
            });
            alert('Booking successful!');
            navigate('/admin'); // Redirect to dashboard/bookings
        } catch (error) {
            console.error(error);
            alert('Booking failed');
        }
    };

    if (loading) return (
        <div className="flex justify-center items-center h-screen">
            <div className="text-center">
                <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto mb-4"></div>
                <p className="text-gray-600">Loading package details...</p>
            </div>
        </div>
    );

    if (error) return (
        <div className="flex justify-center items-center h-screen">
            <div className="text-center bg-red-50 p-8 rounded-xl border border-red-200">
                <p className="text-red-600 text-lg mb-4">{error}</p>
                <button
                    onClick={() => window.location.reload()}
                    className="bg-red-600 text-white px-6 py-2 rounded-lg hover:bg-red-700 transition-colors"
                >
                    Retry
                </button>
            </div>
        </div>
    );

    if (!pkg) return (
        <div className="flex justify-center items-center h-screen">
            <p className="text-gray-600">Package not found.</p>
        </div>
    );

    return (
        <div className="container mx-auto p-6">
            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
                <div className="h-96 bg-gray-200 w-full relative">
                    {pkg.images && pkg.images.length > 0 ? (
                        <img
                            src={pkg.images[0].image}
                            alt={pkg.title}
                            className="w-full h-full object-cover"
                        />
                    ) : (
                        <div className="flex items-center justify-center h-full text-gray-500 text-2xl">
                            No Image Available
                        </div>
                    )}
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-8">
                        <h1 className="text-4xl font-bold text-white mb-2">{pkg.title}</h1>
                        <p className="text-white/90 text-lg">📍 {pkg.city}, {pkg.country}</p>
                    </div>
                </div>

                <div className="p-8 grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="md:col-span-2 space-y-8">
                        <div>
                            <h2 className="text-2xl font-bold mb-4">Overview</h2>
                            <p className="text-gray-600 leading-relaxed">{pkg.description}</p>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="bg-blue-50 p-4 rounded-lg">
                                <span className="block text-sm text-gray-500">Duration</span>
                                <span className="text-xl font-bold text-blue-900">{pkg.duration_days} Days</span>
                            </div>
                            <div className="bg-green-50 p-4 rounded-lg">
                                <span className="block text-sm text-gray-500">Price per Person</span>
                                <span className="text-xl font-bold text-green-900">₹{pkg.price_per_person}</span>
                            </div>
                        </div>

                        {/* Reviews Section */}
                        <div className="border-t pt-8">
                            <h2 className="text-2xl font-bold mb-6">Reviews</h2>

                            {/* Review Form */}
                            {user && (
                                <form onSubmit={handleReviewSubmit} className="mb-8 bg-gray-50 p-6 rounded-xl">
                                    <h3 className="text-lg font-bold mb-4">Write a Review</h3>
                                    <div className="mb-4">
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Rating</label>
                                        <select
                                            value={rating}
                                            onChange={(e) => setRating(parseInt(e.target.value))}
                                            className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                                        >
                                            <option value="5">5 - Excellent</option>
                                            <option value="4">4 - Very Good</option>
                                            <option value="3">3 - Good</option>
                                            <option value="2">2 - Fair</option>
                                            <option value="1">1 - Poor</option>
                                        </select>
                                    </div>
                                    <div className="mb-4">
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Review</label>
                                        <textarea
                                            value={comment}
                                            onChange={(e) => setComment(e.target.value)}
                                            className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none h-24"
                                            placeholder="Share your experience..."
                                            required
                                        ></textarea>
                                    </div>
                                    <button
                                        type="submit"
                                        className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                                    >
                                        Submit Review
                                    </button>
                                </form>
                            )}

                            {/* Reviews List */}
                            <div className="space-y-6">
                                {reviews.length > 0 ? (
                                    reviews.map(review => (
                                        <div key={review.id} className="bg-white border p-6 rounded-xl shadow-sm">
                                            <div className="flex justify-between items-start mb-2">
                                                <div>
                                                    <span className="font-bold text-gray-900">{review.user_email}</span>
                                                    <span className="text-gray-500 text-sm ml-2">{new Date(review.created_at).toLocaleDateString()}</span>
                                                </div>
                                                <div className="flex text-yellow-400">
                                                    {[...Array(5)].map((_, i) => (
                                                        <span key={i}>{i < review.rating ? '★' : '☆'}</span>
                                                    ))}
                                                </div>
                                            </div>
                                            <p className="text-gray-700">{review.review_text}</p>
                                        </div>
                                    ))
                                ) : (
                                    <p className="text-gray-500 italic">No reviews yet. Be the first to review!</p>
                                )}
                            </div>
                        </div>
                    </div>

                    <div className="bg-gray-50 p-6 rounded-xl h-fit sticky top-4">
                        <h3 className="text-xl font-bold mb-4">Book This Tour</h3>
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Travel Date</label>
                                <input
                                    type="date"
                                    className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                                    value={travelDate}
                                    onChange={(e) => setTravelDate(e.target.value)}
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Number of People</label>
                                <input
                                    type="number"
                                    min="1"
                                    className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                                    value={people}
                                    onChange={(e) => setPeople(parseInt(e.target.value))}
                                />
                            </div>

                            <div className="pt-4 border-t border-gray-200">
                                <div className="flex justify-between items-center mb-4">
                                    <span className="font-medium">Total Amount</span>
                                    <span className="text-2xl font-bold text-blue-600">
                                        ₹{(pkg.price_per_person * people).toFixed(2)}
                                    </span>
                                </div>
                                <button
                                    onClick={handleBook}
                                    className="w-full bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-blue-700 transition-colors"
                                >
                                    Book Now
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PackageDetails;
