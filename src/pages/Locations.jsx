import React, { useState, useEffect } from 'react';
import Layout from '../components/layout/Layout';
import api from '../api/axios';
import Button from '../components/common/Button';
import Input from '../components/common/Input';
import toast from 'react-hot-toast';
import { FaPlus, FaTimes } from 'react-icons/fa';

function Locations() {
  const [locations, setLocations] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    type: 'PROVINCE',
    parentId: '',
  });
  const [parents, setParents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchLocations();
  }, []);

  const fetchLocations = async () => {
    try {
      const response = await api.get('/location/all');
      setLocations(response.data || []);
    } catch (error) {
      console.error(error);
      toast.error('Failed to fetch locations. Is the backend running?');
      setLocations([]);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        name: formData.name,
        type: formData.type,
        parent: formData.parentId ? { id: formData.parentId } : null,
      };
      await api.post('/location/save', payload);
      toast.success('Location added successfully');
      setShowModal(false);
      resetForm();
      fetchLocations();
    } catch (error) {
      toast.error(error.response?.data || 'Failed to add location');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this location?')) {
      try {
        await api.delete(`/location/delete/${id}`);
        toast.success('Location deleted successfully');
        fetchLocations();
      } catch (error) {
        toast.error('Failed to delete location');
      }
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      type: 'PROVINCE',
      parentId: '',
    });
  };

  const handleTypeChange = (e) => {
    const type = e.target.value;
    setFormData({ ...formData, type, parentId: '' });
    
    if (type === 'PROVINCE') {
      setParents([]);
    } else if (type === 'DISTRICT') {
      setParents(locations.filter(l => l.type === 'PROVINCE'));
    } else if (type === 'SECTOR') {
      setParents(locations.filter(l => l.type === 'DISTRICT'));
    } else if (type === 'CELL') {
      setParents(locations.filter(l => l.type === 'SECTOR'));
    } else if (type === 'VILLAGE') {
      setParents(locations.filter(l => l.type === 'CELL'));
    }
  };

  if (loading) {
    return (
      <Layout>
        <div className="text-center py-8">Loading locations...</div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div>
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-gray-800">Locations</h1>
          <Button onClick={() => setShowModal(true)} variant="primary">
            <FaPlus className="inline mr-2" /> Add Location
          </Button>
        </div>

        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Type</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Parent</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {locations.map((location) => (
                <tr key={location.id}>
                  <td className="px-6 py-4 whitespace-nowrap font-medium">{location.name}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="px-2 py-1 bg-green-100 text-green-800 rounded text-sm">{location.type}</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">{location.parent?.name || '-'}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <button
                      onClick={() => handleDelete(location.id)}
                      className="text-red-600 hover:text-red-800"
                    >
                      <FaTimes />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Add Location Modal */}
        {showModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-8 w-full max-w-md max-h-[90vh] overflow-y-auto">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-gray-800">Add Location</h2>
                <button
                  onClick={() => setShowModal(false)}
                  className="text-gray-600 hover:text-gray-800"
                >
                  <FaTimes size={24} />
                </button>
              </div>

              <form onSubmit={handleSubmit}>
                <Input
                  label="Name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="e.g., Kigali City"
                  required
                />

                <div className="mb-4">
                  <label className="block text-gray-700 font-medium mb-2">
                    Type <span className="text-red-500">*</span>
                  </label>
                  <select
                    name="type"
                    value={formData.type}
                    onChange={handleTypeChange}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-[#1a5f3f]"
                  >
                    <option value="PROVINCE">Province</option>
                    <option value="DISTRICT">District</option>
                    <option value="SECTOR">Sector</option>
                    <option value="CELL">Cell</option>
                    <option value="VILLAGE">Village</option>
                  </select>
                </div>

                {formData.type !== 'PROVINCE' && (
                  <div className="mb-4">
                    <label className="block text-gray-700 font-medium mb-2">
                      Parent Location <span className="text-red-500">*</span>
                    </label>
                    <select
                      name="parentId"
                      value={formData.parentId}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-[#1a5f3f]"
                    >
                      <option value="">Select Parent</option>
                      {parents.map((parent) => (
                        <option key={parent.id} value={parent.id}>
                          {parent.name}
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                <div className="flex space-x-3 mt-6">
                  <Button type="submit" variant="primary">
                    Add Location
                  </Button>
                  <Button
                    type="button"
                    onClick={() => setShowModal(false)}
                    variant="secondary"
                  >
                    Cancel
                  </Button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
}

export default Locations;
