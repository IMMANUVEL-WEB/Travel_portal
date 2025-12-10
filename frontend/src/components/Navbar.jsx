import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Menu, X, User, LogOut } from 'lucide-react';

const Navbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const [isOpen, setIsOpen] = React.useState(false);

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav className="bg-white shadow-md">
            <div className="container mx-auto px-4">
                <div className="flex justify-between items-center h-16">
                    <Link to="/" className="text-2xl font-bold text-blue-600">
                        TravelPortal
                    </Link>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center space-x-8">
                        <Link to="/" className="text-gray-600 hover:text-blue-600 transition-colors">Home</Link>
                        <Link to="/packages" className="text-gray-600 hover:text-blue-600 transition-colors">Packages</Link>

                        {user ? (
                            <div className="flex items-center space-x-4">
                                <Link to="/my-bookings" className="text-gray-600 hover:text-blue-600 transition-colors">My Bookings</Link>
                                <span className="text-gray-800 font-medium flex items-center">
                                    <User className="w-4 h-4 mr-2" />
                                    {user.username}
                                </span>
                                {user.role === 'admin' && (
                                    <Link to="/admin" className="text-gray-600 hover:text-blue-600 transition-colors">Dashboard</Link>
                                )}
                                <button
                                    onClick={handleLogout}
                                    className="flex items-center text-red-500 hover:text-red-700 transition-colors"
                                >
                                    <LogOut className="w-4 h-4 mr-1" />
                                    Logout
                                </button>
                            </div>
                        ) : (
                            <div className="flex items-center space-x-4">
                                <Link to="/login" className="text-gray-600 hover:text-blue-600 transition-colors">Login</Link>
                                <Link to="/register" className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                                    Register
                                </Link>
                            </div>
                        )}
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden">
                        <button onClick={() => setIsOpen(!isOpen)} className="text-gray-600 hover:text-gray-900 focus:outline-none">
                            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                        </button>
                    </div>
                </div>

                {/* Mobile Menu */}
                {isOpen && (
                    <div className="md:hidden pb-4">
                        <div className="flex flex-col space-y-4">
                            <Link to="/" className="text-gray-600 hover:text-blue-600" onClick={() => setIsOpen(false)}>Home</Link>
                            <Link to="/packages" className="text-gray-600 hover:text-blue-600" onClick={() => setIsOpen(false)}>Packages</Link>
                            {user ? (
                                <>
                                    <span className="text-gray-800 font-medium">{user.username}</span>
                                    {user.role === 'admin' && (
                                        <Link to="/admin" className="text-gray-600 hover:text-blue-600" onClick={() => setIsOpen(false)}>Dashboard</Link>
                                    )}
                                    <button onClick={() => { handleLogout(); setIsOpen(false); }} className="text-red-500 hover:text-red-700 text-left">Logout</button>
                                </>
                            ) : (
                                <>
                                    <Link to="/login" className="text-gray-600 hover:text-blue-600" onClick={() => setIsOpen(false)}>Login</Link>
                                    <Link to="/register" className="text-blue-600 font-medium" onClick={() => setIsOpen(false)}>Register</Link>
                                </>
                            )}
                        </div>
                    </div>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
