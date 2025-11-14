import React from 'react';
import { Link } from 'react-router-dom';
import { FaSearch, FaHome, FaFilter, FaComments, FaCreditCard, FaMapMarkerAlt, FaPhone, FaEnvelope, FaLinkedin, FaInstagram } from 'react-icons/fa';

function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar */}
      <nav className="bg-white shadow-md fixed w-full z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-blue-600">LandLease</h1>
            </div>
            <div className="flex items-center space-x-4">
             <Link to="/" className="text-gray-700 hover:text-blue-600">Home</Link>
             <a href="#" className="text-gray-700 hover:text-blue-600">Browse Properties</a>
             <Link to="/login" className="text-gray-700 hover:text-blue-600">Login / Signup</Link>
             <Link to="/about" className="text-gray-700 hover:text-blue-600">About</Link>
             <Link to="/contact" className="text-gray-700 hover:text-blue-600">Contact</Link>
           </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative bg-cover bg-center h-screen flex items-center" style={{backgroundImage: 'url(https://images.unsplash.com/photo-1564013799919-ab600027ffc6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80)'}}>
        <div className="absolute inset-0 bg-black opacity-50"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h1 className="text-5xl md:text-6xl font-bold mb-4">Discover Your Dream Home Today!</h1>
          <p className="text-xl md:text-2xl mb-8">LandLease connects owners and tenants easily, making property rental simple and secure.</p>
          <div className="flex flex-col md:flex-row items-center justify-center space-y-4 md:space-y-0 md:space-x-4">
            <input type="text" placeholder="Enter city or location" className="px-4 py-2 rounded-lg w-full md:w-64" />
            <select className="px-4 py-2 rounded-lg">
              <option>Price Range</option>
              <option>$0 - $1000</option>
              <option>$1000 - $2000</option>
              <option>$2000+</option>
            </select>
            <button className="bg-blue-600 hover:bg-blue-700 px-6 py-2 rounded-lg font-semibold">Search</button>
          </div>
          <button className="mt-8 bg-teal-500 hover:bg-teal-600 px-8 py-3 rounded-lg font-semibold text-lg">Browse Properties</button>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">Why Choose LandLease?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center p-6 bg-gray-50 rounded-lg shadow-md">
              <FaHome className="text-4xl text-blue-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Verified Listings</h3>
              <p className="text-gray-600">All properties are verified for authenticity and quality.</p>
            </div>
            <div className="text-center p-6 bg-gray-50 rounded-lg shadow-md">
              <FaFilter className="text-4xl text-blue-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Smart Filters</h3>
              <p className="text-gray-600">Find exactly what you're looking for with advanced filters.</p>
            </div>
            <div className="text-center p-6 bg-gray-50 rounded-lg shadow-md">
              <FaComments className="text-4xl text-blue-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Direct Owner Contact</h3>
              <p className="text-gray-600">Communicate directly with property owners.</p>
            </div>
            <div className="text-center p-6 bg-gray-50 rounded-lg shadow-md">
              <FaCreditCard className="text-4xl text-blue-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Secure Payments</h3>
              <p className="text-gray-600">Safe and secure payment processing.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Locations */}
      <section className="py-16 bg-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">Popular Locations</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="relative rounded-lg overflow-hidden shadow-md">
              <img src="https://images.unsplash.com/photo-1582510003544-4d00b7f74220?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80" alt="Delhi" className="w-full h-48 object-cover" />
              <div className="absolute inset-0 bg-black opacity-40"></div>
              <div className="absolute bottom-4 left-4 text-white">
                <h3 className="text-xl font-semibold">Delhi</h3>
                <p className="text-sm">Explore properties in the capital city.</p>
              </div>
            </div>
            <div className="relative rounded-lg overflow-hidden shadow-md">
              <img src="https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80" alt="Mumbai" className="w-full h-48 object-cover" />
              <div className="absolute inset-0 bg-black opacity-40"></div>
              <div className="absolute bottom-4 left-4 text-white">
                <h3 className="text-xl font-semibold">Mumbai</h3>
                <p className="text-sm">Find your place in the city of dreams.</p>
              </div>
            </div>
            <div className="relative rounded-lg overflow-hidden shadow-md">
              <img src="https://images.unsplash.com/photo-1596176530529-78163a4f7af2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80" alt="Bangalore" className="w-full h-48 object-cover" />
              <div className="absolute inset-0 bg-black opacity-40"></div>
              <div className="absolute bottom-4 left-4 text-white">
                <h3 className="text-xl font-semibold">Bangalore</h3>
                <p className="text-sm">Tech hub with amazing properties.</p>
              </div>
            </div>
            <div className="relative rounded-lg overflow-hidden shadow-md">
              <img src="https://images.unsplash.com/photo-1587135941948-670b381f08ce?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80" alt="Chennai" className="w-full h-48 object-cover" />
              <div className="absolute inset-0 bg-black opacity-40"></div>
              <div className="absolute bottom-4 left-4 text-white">
                <h3 className="text-xl font-semibold">Chennai</h3>
                <p className="text-sm">Coastal city with vibrant culture.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">List Your Property Today!</h2>
          <p className="text-xl mb-8">Join thousands of owners earning from their properties.</p>
          <button className="bg-teal-500 hover:bg-teal-600 px-8 py-3 rounded-lg font-semibold text-lg">Get Started</button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-lg font-semibold mb-4">LandLease</h3>
              <p className="text-gray-400">Find Your Perfect Space with Ease.</p>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
              <ul className="space-y-2">
                <li><Link to="/" className="text-gray-400 hover:text-white">Home</Link></li>
                <li><a href="#" className="text-gray-400 hover:text-white">Browse Properties</a></li>
                <li><Link to="/about" className="text-gray-400 hover:text-white">About</Link></li>
                <li><Link to="/contact" className="text-gray-400 hover:text-white">Contact</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">Contact</h3>
              <p className="text-gray-400 flex items-center"><FaEnvelope className="mr-2" /> info@landlease.com</p>
              <p className="text-gray-400 flex items-center"><FaPhone className="mr-2" /> +1 234 567 890</p>
              <p className="text-gray-400 flex items-center"><FaMapMarkerAlt className="mr-2" /> 123 Main St, City, State</p>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">Follow Us</h3>
              <div className="flex space-x-4">
                <a href="#" className="text-gray-400 hover:text-white"><FaLinkedin /></a>
                <a href="#" className="text-gray-400 hover:text-white"><FaInstagram /></a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Home;