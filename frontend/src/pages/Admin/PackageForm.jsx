import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../../api/axios';

const PackageForm = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const isEdit = Boolean(id);

    const [formData, setFormData] = useState({
        title: '',
        description: '',
        country: '',
        city: '',
        duration_days: 1,
        price_per_person: 0,
        itinerary: '',
        inclusions: '',
        exclusions: ''
    });
    const [images, setImages] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (isEdit) {
            fetchPackage();
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [id]);

    const fetchPackage = async () => {
        try {
            const response = await api.get(`/packages/${id}/`);
            const pkg = response.data;
            setFormData({
                title: pkg.title,
                description: pkg.description,
                country: pkg.country,
                city: pkg.city,
                duration_days: pkg.duration_days,
                price_per_person: pkg.price_per_person,
                itinerary: JSON.stringify(pkg.itinerary || []),
                inclusions: JSON.stringify(pkg.inclusions || []),
                exclusions: JSON.stringify(pkg.exclusions || [])
            });
        } catch (error) {
            console.error('Failed to fetch package', error);
            alert('Failed to load package');
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleImageChange = (e) => {
        setImages(Array.from(e.target.files));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const data = new FormData();
            data.append('title', formData.title);
            data.append('description', formData.description);
            data.append('country', formData.country);
            data.append('city', formData.city);
            data.append('duration_days', formData.duration_days);
            data.append('price_per_person', formData.price_per_person);

            // Parse JSON fields
            try {
                data.append('itinerary', formData.itinerary || '[]');
                data.append('inclusions', formData.inclusions || '[]');
                data.append('exclusions', formData.exclusions || '[]');
            } catch {
                alert('Invalid JSON in itinerary, inclusions, or exclusions');
                setLoading(false);
                return;
            }

            // Add images
            images.forEach(image => {
                data.append('uploaded_images', image);
            });

            if (isEdit) {
                await api.put(`/packages/${id}/`, data, {
                    headers: { 'Content-Type': 'multipart/form-data' }
                });
                alert('Package updated successfully');
            } else {
                await api.post('/packages/', data, {
                    headers: { 'Content-Type': 'multipart/form-data' }
                });
                alert('Package created successfully');
            }
            navigate('/admin/packages');
        } catch (error) {
            console.error('Failed to save package', error);
            alert('Failed to save package');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container mx-auto p-6">
            <h1 className="text-3xl font-bold mb-8 text-gray-800">
                {isEdit ? 'Edit Package' : 'Create Package'}
            </h1>

            <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-md p-8 max-w-4xl">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="md:col-span-2">
                        <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                        <input
                            type="text"
                            name="title"
                            value={formData.title}
                            onChange={handleChange}
                            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                            required
                        />
                    </div>

                    <div className="md:col-span-2">
                        <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                        <textarea
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none h-32"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Country</label>
                        <input
                            type="text"
                            name="country"
                            value={formData.country}
                            onChange={handleChange}
                            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">City</label>
                        <input
                            type="text"
                            name="city"
                            value={formData.city}
                            onChange={handleChange}
                            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Duration (days)</label>
                        <input
                            type="number"
                            name="duration_days"
                            value={formData.duration_days}
                            onChange={handleChange}
                            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                            min="1"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Price per Person (₹)</label>
                        <input
                            type="number"
                            name="price_per_person"
                            value={formData.price_per_person}
                            onChange={handleChange}
                            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                            min="0"
                            step="0.01"
                            required
                        />
                    </div>

                    <div className="md:col-span-2">
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Itinerary (JSON Array)
                        </label>
                        <textarea
                            name="itinerary"
                            value={formData.itinerary}
                            onChange={handleChange}
                            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none h-24 font-mono text-sm"
                            placeholder='["Day 1: Arrival", "Day 2: City Tour"]'
                        />
                    </div>

                    <div className="md:col-span-2">
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Inclusions (JSON Array)
                        </label>
                        <textarea
                            name="inclusions"
                            value={formData.inclusions}
                            onChange={handleChange}
                            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none h-24 font-mono text-sm"
                            placeholder='["Accommodation", "Meals", "Transport"]'
                        />
                    </div>

                    <div className="md:col-span-2">
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Exclusions (JSON Array)
                        </label>
                        <textarea
                            name="exclusions"
                            value={formData.exclusions}
                            onChange={handleChange}
                            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none h-24 font-mono text-sm"
                            placeholder='["Airfare", "Personal expenses"]'
                        />
                    </div>

                    <div className="md:col-span-2">
                        <label className="block text-sm font-medium text-gray-700 mb-1">Images</label>
                        <input
                            type="file"
                            multiple
                            accept="image/*"
                            onChange={handleImageChange}
                            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                        />
                        <p className="text-sm text-gray-500 mt-1">Select one or more images</p>
                    </div>
                </div>

                <div className="flex space-x-4 mt-8">
                    <button
                        type="submit"
                        disabled={loading}
                        className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors disabled:bg-gray-400"
                    >
                        {loading ? 'Saving...' : (isEdit ? 'Update Package' : 'Create Package')}
                    </button>
                    <button
                        type="button"
                        onClick={() => navigate('/admin/packages')}
                        className="bg-gray-500 text-white px-8 py-3 rounded-lg hover:bg-gray-600 transition-colors"
                    >
                        Cancel
                    </button>
                </div>
            </form>
        </div>
    );
};

export default PackageForm;
