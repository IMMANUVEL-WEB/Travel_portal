import React, { useEffect, useState } from 'react';
import api from '../api/axios';
import { Link } from 'react-router-dom';

const PackageList = () => {
    const [packages, setPackages] = useState([]);

    useEffect(() => {
        api.get('/packages/').then(res => setPackages(res.data));
    }, []);

    return (
        <div className="container mx-auto p-6">
            <h2 className="text-4xl font-bold mb-8 text-center text-gray-800">Explore Our Tour Packages</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {packages.map(pkg => (
                    <div key={pkg.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                        <div className="h-48 bg-gray-200 w-full object-cover">
                            {pkg.images && pkg.images.length > 0 ? (
                                <img
                                    src={pkg.images[0].image}
                                    alt={pkg.title}
                                    className="w-full h-full object-cover"
                                />
                            ) : (
                                <div className="flex items-center justify-center h-full text-gray-500">
                                    No Image Available
                                </div>
                            )}
                        </div>
                        <div className="p-6">
                            <div className="flex justify-between items-start mb-2">
                                <h3 className="text-2xl font-bold text-gray-900">{pkg.title}</h3>
                                <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-2.5 py-0.5 rounded">{pkg.duration_days} Days</span>
                            </div>
                            <p className="text-gray-600 mb-4 flex items-center">
                                <span className="mr-1">📍</span> {pkg.city}, {pkg.country}
                            </p>
                            <div className="flex justify-between items-center mt-4">
                                <p className="text-2xl font-bold text-green-600">₹{pkg.price_per_person}</p>
                                <Link to={`/packages/${pkg.id}`} className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                                    View Details
                                </Link>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default PackageList;
