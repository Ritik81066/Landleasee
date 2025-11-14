import React, { useState, useEffect } from 'react';
import axiosInstance from '../../utils/axiosInstance';
import { getUserFromToken } from '../../utils/jwtUtils';
import { FaUsers, FaBuilding, FaClock, FaTrash, FaEdit, FaCheck, FaTimes } from 'react-icons/fa';

const AdminDashboard = () => {
  const [overview, setOverview] = useState({});
  const [users, setUsers] = useState([]);
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const user = getUserFromToken();

  useEffect(() => {
    fetchOverview();
    fetchUsers();
    fetchProperties();
  }, []);

  const fetchOverview = async () => {
    try {
      const response = await axiosInstance.get('/admin/overview');
      setOverview(response.data);
    } catch (error) {
      console.error('Error fetching overview:', error);
    }
  };

  const fetchUsers = async () => {
    try {
      const response = await axiosInstance.get('/admin/users');
      setUsers(response.data);
    } catch (error) {
      console.error('Error fetching users:', error);
    }
  };

  const fetchProperties = async () => {
    try {
      const response = await axiosInstance.get('/admin/properties');
      setProperties(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching properties:', error);
      setLoading(false);
    }
  };

  const handleDeleteUser = async (userId) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      try {
        await axiosInstance.delete(`/admin/user/${userId}`);
        fetchUsers();
      } catch (error) {
        console.error('Error deleting user:', error);
      }
    }
  };

  const handleChangeRole = async (userId, newRole) => {
    try {
      await axiosInstance.put(`/admin/user/${userId}`, { role: newRole });
      fetchUsers();
    } catch (error) {
      console.error('Error changing role:', error);
    }
  };

  const handlePropertyStatus = async (propertyId, status) => {
    try {
      await axiosInstance.put(`/admin/property/${propertyId}/status`, { status });
      fetchProperties();
    } catch (error) {
      console.error('Error updating property status:', error);
    }
  };

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Sidebar */}
      <div className="flex">
        <div className="w-64 bg-blue-800 text-white min-h-screen p-4">
          <h2 className="text-2xl font-bold mb-8">LandLease Admin</h2>
          <nav>
            <ul>
              <li className="mb-4">
                <a href="#" className="block py-2 px-4 bg-blue-700 rounded">Dashboard</a>
              </li>
              <li className="mb-4">
                <a href="#" className="block py-2 px-4 hover:bg-blue-700 rounded">Users</a>
              </li>
              <li className="mb-4">
                <a href="#" className="block py-2 px-4 hover:bg-blue-700 rounded">Properties</a>
              </li>
              <li className="mb-8">
                <button
                  onClick={() => {
                    localStorage.removeItem('token');
                    window.location.href = '/login';
                  }}
                  className="block py-2 px-4 hover:bg-blue-700 rounded w-full text-left"
                >
                  Logout
                </button>
              </li>
            </ul>
          </nav>
        </div>

        {/* Main Content */}
        <div className="flex-1 p-8">
          <h1 className="text-3xl font-bold mb-8">Admin Dashboard</h1>

          {/* Overview Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="flex items-center">
                <FaUsers className="text-blue-500 text-2xl mr-4" />
                <div>
                  <h3 className="text-lg font-semibold">Total Users</h3>
                  <p className="text-2xl font-bold">{overview.totalUsers || 0}</p>
                </div>
              </div>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="flex items-center">
                <FaBuilding className="text-green-500 text-2xl mr-4" />
                <div>
                  <h3 className="text-lg font-semibold">Total Properties</h3>
                  <p className="text-2xl font-bold">{overview.totalProperties || 0}</p>
                </div>
              </div>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="flex items-center">
                <FaClock className="text-yellow-500 text-2xl mr-4" />
                <div>
                  <h3 className="text-lg font-semibold">Pending Approvals</h3>
                  <p className="text-2xl font-bold">{overview.pendingApprovals || 0}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Properties by City Chart (Simple) */}
          <div className="bg-white p-6 rounded-lg shadow-md mb-8">
            <h3 className="text-xl font-semibold mb-4">Properties by City</h3>
            <div className="space-y-2">
              {overview.propertiesByCity?.map((item, index) => (
                <div key={index} className="flex justify-between">
                  <span>{item._id}</span>
                  <span className="font-semibold">{item.count}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Users Management */}
          <div className="bg-white p-6 rounded-lg shadow-md mb-8">
            <h3 className="text-xl font-semibold mb-4">User Management</h3>
            <div className="overflow-x-auto">
              <table className="w-full table-auto">
                <thead>
                  <tr className="bg-gray-100">
                    <th className="px-4 py-2 text-left">Name</th>
                    <th className="px-4 py-2 text-left">Email</th>
                    <th className="px-4 py-2 text-left">Role</th>
                    <th className="px-4 py-2 text-left">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((u) => (
                    <tr key={u._id} className="border-b">
                      <td className="px-4 py-2">{u.name}</td>
                      <td className="px-4 py-2">{u.email}</td>
                      <td className="px-4 py-2">
                        <select
                          value={u.role}
                          onChange={(e) => handleChangeRole(u._id, e.target.value)}
                          className="border rounded px-2 py-1"
                        >
                          <option value="admin">Admin</option>
                          <option value="owner">Owner</option>
                          <option value="tenant">Tenant</option>
                        </select>
                      </td>
                      <td className="px-4 py-2">
                        <button
                          onClick={() => handleDeleteUser(u._id)}
                          className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                        >
                          <FaTrash />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Property Management */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-semibold mb-4">Property Management</h3>
            <div className="overflow-x-auto">
              <table className="w-full table-auto">
                <thead>
                  <tr className="bg-gray-100">
                    <th className="px-4 py-2 text-left">Title</th>
                    <th className="px-4 py-2 text-left">Owner</th>
                    <th className="px-4 py-2 text-left">Status</th>
                    <th className="px-4 py-2 text-left">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {properties.map((property) => (
                    <tr key={property._id} className="border-b">
                      <td className="px-4 py-2">{property.title}</td>
                      <td className="px-4 py-2">{property.owner?.name || 'N/A'}</td>
                      <td className="px-4 py-2">
                        <span className={`px-2 py-1 rounded text-sm ${
                          property.status === 'active' ? 'bg-green-100 text-green-800' :
                          property.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-red-100 text-red-800'
                        }`}>
                          {property.status}
                        </span>
                      </td>
                      <td className="px-4 py-2">
                        {property.status === 'pending' && (
                          <div className="flex space-x-2">
                            <button
                              onClick={() => handlePropertyStatus(property._id, 'active')}
                              className="bg-green-500 text-white px-2 py-1 rounded hover:bg-green-600"
                            >
                              <FaCheck />
                            </button>
                            <button
                              onClick={() => handlePropertyStatus(property._id, 'rejected')}
                              className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600"
                            >
                              <FaTimes />
                            </button>
                          </div>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;