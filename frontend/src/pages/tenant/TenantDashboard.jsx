import React, { useState, useEffect } from 'react';
import axiosInstance from '../../utils/axiosInstance';
import { getUserFromToken } from '../../utils/jwtUtils';
import { FaSearch, FaHeart, FaHome, FaEnvelope } from 'react-icons/fa';

const TenantDashboard = () => {
  const [favorites, setFavorites] = useState([]);
  const [recommended, setRecommended] = useState([]);
  const [loading, setLoading] = useState(true);
  const user = getUserFromToken();

  useEffect(() => {
    fetchFavorites();
    fetchRecommended();
  }, []);

  const fetchFavorites = async () => {
    try {
      const response = await axiosInstance.get('/tenant/favorites');
      setFavorites(response.data);
    } catch (error) {
      console.error('Error fetching favorites:', error);
    }
  };

  const fetchRecommended = async () => {
    try {
      const response = await axiosInstance.get('/tenant/recommended');
      setRecommended(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching recommended:', error);
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Sidebar */}
      <div className="flex">
        <div className="w-64 bg-purple-800 text-white min-h-screen p-4">
          <h2 className="text-2xl font-bold mb-8">LandLease Tenant</h2>
          <nav>
            <ul>
              <li className="mb-4">
                <a href="#" className="block py-2 px-4 bg-purple-700 rounded">Dashboard</a>
              </li>
              <li className="mb-4">
                <button className="block py-2 px-4 hover:bg-purple-700 rounded w-full text-left">
                  <FaSearch className="inline mr-2" /> Browse Properties
                </button>
              </li>
              <li className="mb-4">
                <button className="block py-2 px-4 hover:bg-purple-700 rounded w-full text-left">
                  <FaHeart className="inline mr-2" /> Favorites
                </button>
              </li>
              <li className="mb-4">
                <button className="block py-2 px-4 hover:bg-purple-700 rounded w-full text-left">
                  <FaHome className="inline mr-2" /> My Rentals
                </button>
              </li>
              <li className="mb-8">
                <button
                  onClick={() => {
                    localStorage.removeItem('token');
                    window.location.href = '/login';
                  }}
                  className="block py-2 px-4 hover:bg-purple-700 rounded w-full text-left"
                >
                  Logout
                </button>
              </li>
            </ul>
          </nav>
        </div>

        {/* Main Content */}
        <div className="flex-1 p-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2">Welcome back, {user?.name}!</h1>
            <p className="text-gray-600">Find your perfect home with LandLease.</p>
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <button className="bg-purple-600 hover:bg-purple-700 text-white p-6 rounded-lg shadow-md flex items-center justify-center">
              <FaSearch className="text-2xl mr-4" />
              <span className="text-lg font-semibold">Browse Available Properties</span>
            </button>
            <button className="bg-pink-600 hover:bg-pink-700 text-white p-6 rounded-lg shadow-md flex items-center justify-center">
              <FaEnvelope className="text-2xl mr-4" />
              <span className="text-lg font-semibold">Contact Owners</span>
            </button>
          </div>

          {/* Recommended Properties */}
          <div className="bg-white p-6 rounded-lg shadow-md mb-8">
            <h3 className="text-xl font-semibold mb-4">Recommended Properties</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {recommended.slice(0, 6).map((property) => (
                <div key={property._id} className="border rounded-lg p-4 shadow-sm">
                  <h4 className="font-semibold text-lg mb-2">{property.title}</h4>
                  <p className="text-gray-600 mb-2">{property.location}</p>
                  <p className="text-purple-600 font-bold mb-4">${property.price}/month</p>
                  <div className="flex justify-between text-sm text-gray-500">
                    <span>{property.bedrooms} beds</span>
                    <span>{property.bathrooms} baths</span>
                    <span>{property.area} sq ft</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Favorites */}
          <div className="bg-white p-6 rounded-lg shadow-md mb-8">
            <h3 className="text-xl font-semibold mb-4">Your Favorites</h3>
            {favorites.length === 0 ? (
              <p className="text-gray-500">No favorite properties yet. Start browsing!</p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {favorites.map((property) => (
                  <div key={property._id} className="border rounded-lg p-4 shadow-sm flex items-center">
                    <FaHeart className="text-red-500 mr-4" />
                    <div>
                      <h4 className="font-semibold">{property.title}</h4>
                      <p className="text-gray-600">{property.location}</p>
                      <p className="text-purple-600 font-bold">${property.price}/month</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Current Rental Status */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-semibold mb-4">Current Rental Status</h3>
            <div className="text-center py-8">
              <FaHome className="text-4xl text-gray-400 mx-auto mb-4" />
              <p className="text-gray-500">No active rentals at the moment.</p>
              <p className="text-gray-400 text-sm">Browse properties to find your next home!</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TenantDashboard;