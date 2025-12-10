import React, { useEffect, useState } from 'react';
import api from '../../api/axios';

const Dashboard = () => {
    const [stats, setStats] = useState(null);

    useEffect(() => {
        api.get('/admin/dashboard/').then(res => setStats(res.data));
    }, []);

    if (!stats) return <div className="flex justify-center items-center h-screen">Loading...</div>;

    return (
        <div className="container mx-auto p-6">
            <h1 className="text-3xl font-bold mb-8 text-gray-800">Admin Dashboard</h1>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <div className="bg-white p-6 rounded-xl shadow-md border-l-4 border-blue-500">
                    <h3 className="text-gray-500 text-sm font-medium uppercase">Total Revenue</h3>
                    <p className="text-3xl font-bold text-gray-800 mt-2">₹{stats.total_revenue}</p>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-md border-l-4 border-green-500">
                    <h3 className="text-gray-500 text-sm font-medium uppercase">Total Bookings</h3>
                    <p className="text-3xl font-bold text-gray-800 mt-2">{stats.total_bookings}</p>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-md border-l-4 border-yellow-500">
                    <h3 className="text-gray-500 text-sm font-medium uppercase">Total Users</h3>
                    <p className="text-3xl font-bold text-gray-800 mt-2">{stats.total_users}</p>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-md border-l-4 border-red-500">
                    <h3 className="text-gray-500 text-sm font-medium uppercase">Active Packages</h3>
                    <p className="text-3xl font-bold text-gray-800 mt-2">{stats.active_packages}</p>
                </div>
            </div>

            {/* Recent Activity Placeholder */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white rounded-xl shadow-md p-6">
                    <h2 className="text-xl font-bold mb-4 text-gray-800">Quick Actions</h2>
                    <div className="space-y-3">
                        <a href="/admin/packages" className="block bg-blue-50 hover:bg-blue-100 p-4 rounded-lg transition-colors">
                            <h3 className="font-bold text-blue-900">Manage Packages</h3>
                            <p className="text-sm text-gray-600">Create, edit, and delete tour packages</p>
                        </a>
                        <a href="/my-bookings" className="block bg-green-50 hover:bg-green-100 p-4 rounded-lg transition-colors">
                            <h3 className="font-bold text-green-900">View Bookings</h3>
                            <p className="text-sm text-gray-600">Manage customer bookings</p>
                        </a>
                    </div>
                </div>

                <div className="bg-white rounded-xl shadow-md p-6">
                    <h2 className="text-xl font-bold mb-4 text-gray-800">Recent Activity</h2>
                    <div className="text-gray-500 text-center py-8">
                        <p>No recent activity to display.</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
