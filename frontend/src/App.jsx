import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import PackageList from './pages/PackageList';
import PackageDetails from './pages/PackageDetails';
import Dashboard from './pages/Admin/Dashboard';
import PackageManagement from './pages/Admin/PackageManagement';
import PackageForm from './pages/Admin/PackageForm';

import MyBookings from './pages/MyBookings';

function App() {
  return (
    <Router>
      <AuthProvider>
        <div className="min-h-screen bg-gray-50 flex flex-col">
          <Navbar />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/packages" element={<PackageList />} />
              <Route path="/packages/:id" element={<PackageDetails />} />
              <Route path="/my-bookings" element={<MyBookings />} />
              <Route path="/admin" element={<Dashboard />} />
              <Route path="/admin/packages" element={<PackageManagement />} />
              <Route path="/admin/packages/create" element={<PackageForm />} />
              <Route path="/admin/packages/edit/:id" element={<PackageForm />} />
            </Routes>
          </main>
          <footer className="bg-gray-900 text-white py-12">
            <div className="container mx-auto px-4">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
                <div>
                  <h3 className="text-xl font-bold mb-4">TravelPortal</h3>
                  <p className="text-gray-400">Making your dream vacations a reality since 2025.</p>
                </div>
                <div>
                  <h4 className="font-bold mb-4">Quick Links</h4>
                  <ul className="space-y-2 text-gray-400">
                    <li><a href="/" className="hover:text-white">Home</a></li>
                    <li><a href="/packages" className="hover:text-white">Packages</a></li>
                    <li><a href="/login" className="hover:text-white">Login</a></li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-bold mb-4">Contact</h4>
                  <ul className="space-y-2 text-gray-400">
                    <li>Boscosoft Technologies</li>
                    <li>Athanavoor, Yelagiri hills</li>
                    <li>immans358@gmail.com</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-bold mb-4">Follow Us</h4>
                  <div className="flex space-x-4">
                    <a href="#" className="text-gray-400 hover:text-white">Twitter</a>
                    <a href="#" className="text-gray-400 hover:text-white">Facebook</a>
                    <a href="#" className="text-gray-400 hover:text-white">Instagram</a>
                  </div>
                </div>
              </div>
              <div className="border-t border-gray-800 pt-8 text-center text-gray-500">
                <p>&copy; 2025 TravelPortal. All rights reserved.</p>
              </div>
            </div>
          </footer>
        </div>
      </AuthProvider>
    </Router>
  );
}

export default App;
