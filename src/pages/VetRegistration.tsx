import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import farmBg from '../assets/farm-bg.jpg';
import { authAPI } from '../services/api';

const VetRegistration: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    aadhaarNumber: '',
    village: '',
    password: '',
    confirmPassword: '',
    role: 'vet',
    licenseNumber: '',
    specialization: '',
    experience: '',
  });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Validation
    if (
      !formData.name ||
      !formData.email ||
      !formData.phone ||
      !formData.address ||
      !formData.aadhaarNumber ||
      !formData.village ||
      !formData.password ||
      !formData.confirmPassword ||
      !formData.licenseNumber ||
      !formData.specialization ||
      !formData.experience
    ) {
      setError('Please fill in all required fields');
      return;
    }

    const aadhaarRegex = /^[2-9]{1}[0-9]{3}[0-9]{4}[0-9]{4}$/;
    if (!aadhaarRegex.test(formData.aadhaarNumber)) {
      setError('Please enter a valid 12-digit Aadhaar number');
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords don't match");
      return;
    }

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters long');
      return;
    }

    try {
      const { name, email, phone, address, aadhaarNumber, village, password, role } = formData;
      await authAPI.register({ name, email, phone, address, aadhaarNumber, village, password, role });
      navigate('/vet', { state: { success: 'Registration successful! Welcome to Vet Dashboard.' } });
    } catch (err: any) {
      console.error('Registration error:', err);
      let errorMessage = err?.response?.data?.message || 'Registration failed. Please try again.';
      setError(errorMessage);
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8"
      style={{
        backgroundImage: `url(${farmBg})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}
    >
      <div className="max-w-md w-full space-y-6 bg-white bg-opacity-70 backdrop-blur-sm p-8 rounded-xl shadow-lg">
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
            Vet Registration
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            Join our veterinary network to help farmers
          </p>
          <p className="mt-2 text-center text-sm text-gray-600">
            Already have an account?{' '}
            <Link to="/login" className="font-medium text-teal-600 hover:text-teal-500">
              Login
            </Link>
          </p>
        </div>

        {error && (
          <div className="bg-red-50 border-l-4 border-red-400 p-4">
            <p className="text-sm text-red-700">{error}</p>
          </div>
        )}

        <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={formData.name}
            onChange={handleChange}
            className="block w-full px-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-teal-500 focus:border-teal-500"
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            className="block w-full px-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-teal-500 focus:border-teal-500"
          />
          <input
            type="text"
            name="phone"
            placeholder="Phone Number"
            value={formData.phone}
            onChange={handleChange}
            className="block w-full px-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-teal-500 focus:border-teal-500"
          />
          <input
            type="text"
            name="address"
            placeholder="Address"
            value={formData.address}
            onChange={handleChange}
            className="block w-full px-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-teal-500 focus:border-teal-500"
          />
          <input
            type="text"
            name="village"
            placeholder="Village"
            value={formData.village}
            onChange={handleChange}
            className="block w-full px-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-teal-500 focus:border-teal-500"
          />
          <input
            type="text"
            name="aadhaarNumber"
            placeholder="Aadhaar Number"
            value={formData.aadhaarNumber}
            onChange={handleChange}
            className="block w-full px-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-teal-500 focus:border-teal-500"
          />
          
          {/* Vet-specific fields */}
          <input
            type="text"
            name="licenseNumber"
            placeholder="Veterinary License Number"
            value={formData.licenseNumber}
            onChange={handleChange}
            className="block w-full px-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-teal-500 focus:border-teal-500"
          />
          <select
            name="specialization"
            value={formData.specialization}
            onChange={handleChange}
            className="block w-full px-3 py-3 border border-gray-300 rounded-lg bg-white focus:outline-none focus:ring-teal-500 focus:border-teal-500"
          >
            <option value="">Select Specialization</option>
            <option value="large-animal">Large Animal Medicine</option>
            <option value="small-animal">Small Animal Medicine</option>
            <option value="poultry">Poultry Medicine</option>
            <option value="surgery">Veterinary Surgery</option>
            <option value="reproduction">Animal Reproduction</option>
            <option value="general">General Practice</option>
          </select>
          <select
            name="experience"
            value={formData.experience}
            onChange={handleChange}
            className="block w-full px-3 py-3 border border-gray-300 rounded-lg bg-white focus:outline-none focus:ring-teal-500 focus:border-teal-500"
          >
            <option value="">Years of Experience</option>
            <option value="0-2">0-2 years</option>
            <option value="3-5">3-5 years</option>
            <option value="6-10">6-10 years</option>
            <option value="10+">10+ years</option>
          </select>

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            className="block w-full px-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-teal-500 focus:border-teal-500"
          />
          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirm Password"
            value={formData.confirmPassword}
            onChange={handleChange}
            className="block w-full px-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-teal-500 focus:border-teal-500"
          />

          <button
            type="submit"
            className="w-full py-3 px-4 bg-teal-600 hover:bg-teal-700 text-white font-medium rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-500"
          >
            Register as Veterinarian
          </button>
        </form>

        <div className="text-center">
          <p className="text-sm text-gray-600">
            Are you a farmer?{' '}
            <Link to="/signup" className="font-medium text-teal-600 hover:text-teal-500">
              Register as Farmer
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default VetRegistration;
