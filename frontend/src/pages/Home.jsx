import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
    return (
        <div>
            {/* Hero Section with Background */}
            <div className="relative h-[600px] overflow-hidden">
                {/* Background Image with Overlay */}
                <div
                    className="absolute inset-0 bg-cover bg-center bg-no-repeat transform scale-105 hover:scale-110 transition-transform duration-[3000ms]"
                    style={{
                        backgroundImage: `url('https://images.unsplash.com/photo-1488646953014-85cb44e25828?q=80&w=2000')`,
                    }}
                >
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-900/80 via-purple-900/70 to-blue-900/80"></div>
                </div>

                {/* Animated Floating Elements */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    <div className="absolute top-20 left-10 w-20 h-20 bg-white/10 rounded-full animate-float"></div>
                    <div className="absolute top-40 right-20 w-16 h-16 bg-white/10 rounded-full animate-float-delayed"></div>
                    <div className="absolute bottom-32 left-1/4 w-24 h-24 bg-white/10 rounded-full animate-float-slow"></div>
                </div>

                {/* Hero Content */}
                <div className="relative container mx-auto px-4 h-full flex items-center justify-center text-center">
                    <div className="max-w-4xl animate-fade-in-up">
                        <h1 className="text-6xl md:text-7xl font-bold mb-6 text-white drop-shadow-2xl animate-slide-down">
                            Discover Your Next Adventure
                        </h1>
                        <p className="text-xl md:text-2xl mb-8 text-white/90 max-w-2xl mx-auto drop-shadow-lg animate-slide-up">
                            Explore the world's most beautiful destinations with our curated tour packages.
                            Unforgettable experiences await.
                        </p>
                        <Link
                            to="/packages"
                            className="inline-block bg-white text-blue-600 px-10 py-4 rounded-full font-bold text-lg hover:bg-blue-50 transition-all duration-300 shadow-2xl hover:shadow-white/50 hover:scale-105 transform animate-pulse-slow"
                        >
                            Browse Packages →
                        </Link>
                    </div>
                </div>

                {/* Scroll Indicator */}
                <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
                    <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
                        <div className="w-1 h-3 bg-white/70 rounded-full mt-2 animate-scroll"></div>
                    </div>
                </div>
            </div>

            {/* Features Section */}
            <div className="container mx-auto px-4 py-16">
                <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">Why Choose Us?</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="text-center p-8 bg-white rounded-xl shadow-md hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100 hover:border-blue-200">
                        <div className="text-5xl mb-4 transform hover:scale-110 transition-transform duration-300">🌍</div>
                        <h3 className="text-xl font-bold mb-3 text-gray-800">Global Destinations</h3>
                        <p className="text-gray-600">Access to exclusive tours in over 50 countries worldwide.</p>
                    </div>
                    <div className="text-center p-8 bg-white rounded-xl shadow-md hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100 hover:border-green-200">
                        <div className="text-5xl mb-4 transform hover:scale-110 transition-transform duration-300">💰</div>
                        <h3 className="text-xl font-bold mb-3 text-gray-800">Best Price Guarantee</h3>
                        <p className="text-gray-600">We offer competitive prices without compromising on quality.</p>
                    </div>
                    <div className="text-center p-8 bg-white rounded-xl shadow-md hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100 hover:border-purple-200">
                        <div className="text-5xl mb-4 transform hover:scale-110 transition-transform duration-300">🛡️</div>
                        <h3 className="text-xl font-bold mb-3 text-gray-800">Secure Booking</h3>
                        <p className="text-gray-600">Your payments and personal information are always safe with us.</p>
                    </div>
                </div>
            </div>
            {/* Testimonials Section */}
            <div className="bg-gradient-to-b from-gray-50 to-gray-100 py-16">
                <div className="container mx-auto px-4">
                    <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">What Our Travelers Say</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100">
                            <div className="text-yellow-400 text-2xl mb-3">⭐⭐⭐⭐⭐</div>
                            <p className="text-gray-600 mb-4 italic">"The best travel experience I've ever had. The booking process was seamless and the tour was amazing!"</p>
                            <div className="flex items-center">
                                <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center text-white font-bold mr-3 shadow-md">JD</div>
                                <div>
                                    <h4 className="font-bold text-gray-800">John Doe</h4>
                                    <p className="text-sm text-gray-500">New York, USA</p>
                                </div>
                            </div>
                        </div>
                        <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100">
                            <div className="text-yellow-400 text-2xl mb-3">⭐⭐⭐⭐⭐</div>
                            <p className="text-gray-600 mb-4 italic">"Highly recommend TravelPortal. Great prices and excellent customer support."</p>
                            <div className="flex items-center">
                                <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center text-white font-bold mr-3 shadow-md">JS</div>
                                <div>
                                    <h4 className="font-bold text-gray-800">Jane Smith</h4>
                                    <p className="text-sm text-gray-500">London, UK</p>
                                </div>
                            </div>
                        </div>
                        <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100">
                            <div className="text-yellow-400 text-2xl mb-3">⭐⭐⭐⭐⭐</div>
                            <p className="text-gray-600 mb-4 italic">"A truly unforgettable journey. Everything was perfectly organized."</p>
                            <div className="flex items-center">
                                <div className="w-12 h-12 bg-gradient-to-br from-purple-400 to-purple-600 rounded-full flex items-center justify-center text-white font-bold mr-3 shadow-md">MK</div>
                                <div>
                                    <h4 className="font-bold text-gray-800">Mike Johnson</h4>
                                    <p className="text-sm text-gray-500">Sydney, Australia</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Home;
