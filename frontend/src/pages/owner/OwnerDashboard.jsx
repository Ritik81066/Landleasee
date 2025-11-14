import React, { useState, useEffect } from 'react';
import axiosInstance from '../../utils/axiosInstance';
import { getUserFromToken } from '../../utils/jwtUtils';
import { FaPlus, FaList, FaEnvelope, FaEdit, FaTrash, FaHome } from 'react-icons/fa';

const OwnerDashboard = () => {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const user = getUserFromToken();

  useEffect(() => {
    fetchProperties();
  }, []);

  const fetchProperties = async () => {
    try {
      const response = await axiosInstance.get('/owner/properties');
      setProperties(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching properties:', error);
      setLoading(false);
    }
  };

  const handleDeleteProperty = async (propertyId) => {
    if (window.confirm('Are you sure you want to delete this property?')) {
      try {
        await axiosInstance.delete(`/owner/properties/${propertyId}`);
        fetchProperties();
      } catch (error) {
        console.error('Error deleting property:', error);
      }
    }
  };

  const getStatusBadge = (status) => {
    const statusClasses = {
      active: 'bg-green-100 text-green-800',
      pending: 'bg-yellow-100 text-yellow-800',
      rented: 'bg-blue-100 text-blue-800',
    };
    return `px-2 py-1 rounded text-sm ${statusClasses[status] || 'bg-gray-100 text-gray-800'}`;
  };

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Sidebar */}
      <div className="flex">
        <div className="w-64 bg-green-800 text-white min-h-screen p-4">
          <h2 className="text-2xl font-bold mb-8">LandLease Owner</h2>
          <nav>
            <ul>
              <li className="mb-4">
                <a href="#" className="block py-2 px-4 bg-green-700 rounded">Dashboard</a>
              </li>
              <li className="mb-4">
                <button className="block py-2 px-4 hover:bg-green-700 rounded w-full text-left">
                  <FaPlus className="inline mr-2" /> Add Property
                </button>
              </li>
              <li className="mb-4">
                <button className="block py-2 px-4 hover:bg-green-700 rounded w-full text-left">
                  <FaList className="inline mr-2" /> My Listings
                </button>
              </li>
              <li className="mb-4">
                <button className="block py-2 px-4 hover:bg-green-700 rounded w-full text-left">
                  <FaEnvelope className="inline mr-2" /> Messages
                </button>
              </li>
              <li className="mb-8">
                <button
                  onClick={() => {
                    localStorage.removeItem('token');
                    window.location.href = '/login';
                  }}
                  className="block py-2 px-4 hover:bg-green-700 rounded w-full text-left"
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
            <p className="text-gray-600">Manage your property listings and connect with tenants.</p>
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <button className="bg-green-600 hover:bg-green-700 text-white p-6 rounded-lg shadow-md flex items-center justify-center">
              <FaPlus className="text-2xl mr-4" />
              <span className="text-lg font-semibold">Add New Property</span>
            </button>
            <button className="bg-blue-600 hover:bg-blue-700 text-white p-6 rounded-lg shadow-md flex items-center justify-center">
              <FaList className="text-2xl mr-4" />
              <span className="text-lg font-semibold">View My Listings</span>
            </button>
            <button className="bg-purple-600 hover:bg-purple-700 text-white p-6 rounded-lg shadow-md flex items-center justify-center">
              <FaEnvelope className="text-2xl mr-4" />
              <span className="text-lg font-semibold">Booking Requests</span>
            </button>
          </div>

          {/* Properties List */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-semibold mb-4">Your Properties</h3>
            {properties.length === 0 ? (
              <p className="text-gray-500">No properties listed yet. Add your first property!</p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {properties.map((property) => (
                  <div key={property._id} className="border rounded-lg p-4 shadow-sm">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-semibold text-lg">{property.title}</h4>
                      <span className={getStatusBadge(property.status)}>
                        {property.status}
                      </span>
                    </div>
                    <p className="text-gray-600 mb-2">{property.location}</p>
                    <p className="text-green-600 font-bold mb-4">${property.price}/month</p>
                    <div className="flex justify-between">
                      <button className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600 flex items-center">
                        <FaEdit className="mr-1" /> Edit
                      </button>
                      <button
                        onClick={() => handleDeleteProperty(property._id)}
                        className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 flex items-center"
                      >
                        <FaTrash className="mr-1" /> Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Messages Section */}
          <div className="bg-white p-6 rounded-lg shadow-md mt-8">
            <h3 className="text-xl font-semibold mb-4">Recent Messages</h3>
            <div className="space-y-4">
              <div className="border-l-4 border-blue-500 pl-4">
                <p className="font-semibold">John Doe</p>
                <p className="text-gray-600">Interested in your apartment. Can we schedule a viewing?</p>
                <p className="text-sm text-gray-500">2 hours ago</p>
              </div>
              <div className="border-l-4 border-green-500 pl-4">
                <p className="font-semibold">Jane Smith</p>
                <p className="text-gray-600">Thank you for the quick response. Looking forward to the tour.</p>
                <p className="text-sm text-gray-500">1 day ago</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OwnerDashboard;