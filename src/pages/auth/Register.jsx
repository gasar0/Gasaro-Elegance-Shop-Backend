import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../../api/axios';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import toast from 'react-hot-toast';

function Register() {
  const navigate = useNavigate();
  const [allLocations, setAllLocations] = useState([]);
  const [provinces, setProvinces] = useState([]);
  const [districts, setDistricts] = useState([]);
  const [sectors, setSectors] = useState([]);
  const [cells, setCells] = useState([]);
  const [villages, setVillages] = useState([]);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    phoneNumber: '',
    role: 'CLIENT',
    provinceId: '',
    districtId: '',
    sectorId: '',
    cellId: '',
    villageId: '',
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchLocations();
  }, []);

  const fetchLocations = async () => {
    try {
      const response = await api.get('/location/all');
      const locations = response.data || [];
      setAllLocations(locations);
      setProvinces(locations.filter(l => l.type === 'PROVINCE'));
    } catch (error) {
      console.error('Location fetch error:', error);
      toast.error('Failed to fetch locations');
      setAllLocations([]);
      setProvinces([]);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });

    if (name === 'provinceId' && value) {
      const selectedDistricts = allLocations.filter(l => l.type === 'DISTRICT' && l.parent?.id === value);
      setDistricts(selectedDistricts);
      setSectors([]);
      setCells([]);
      setVillages([]);
      setFormData(prev => ({ ...prev, districtId: '', sectorId: '', cellId: '', villageId: '' }));
    } else if (name === 'districtId' && value) {
      const selectedSectors = allLocations.filter(l => l.type === 'SECTOR' && l.parent?.id === value);
      setSectors(selectedSectors);
      setCells([]);
      setVillages([]);
      setFormData(prev => ({ ...prev, sectorId: '', cellId: '', villageId: '' }));
    } else if (name === 'sectorId' && value) {
      const selectedCells = allLocations.filter(l => l.type === 'CELL' && l.parent?.id === value);
      setCells(selectedCells);
      setVillages([]);
      setFormData(prev => ({ ...prev, cellId: '', villageId: '' }));
    } else if (name === 'cellId' && value) {
      const selectedVillages = allLocations.filter(l => l.type === 'VILLAGE' && l.parent?.id === value);
      setVillages(selectedVillages);
      setFormData(prev => ({ ...prev, villageId: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const locationId = formData.villageId || formData.cellId || formData.sectorId || formData.districtId || formData.provinceId;
      const submitData = {
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        password: formData.password,
        phoneNumber: formData.phoneNumber,
        role: formData.role,
        locationId: locationId,
      };
      
      await api.post('/auth/register', submitData);
      toast.success('Registration successful! Please login.');
      navigate('/login');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1a5f3f] to-[#0f3d28] flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-xl p-8 w-full max-w-2xl">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800">Create Account</h1>
          <p className="text-gray-600 mt-2">Join Gasaro Elegance Shop</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-2 gap-4">
            <Input
              label="First Name"
              name="firstName"
              value={formData.firstName}
              onChange={handleInputChange}
              required
            />

            <Input
              label="Last Name"
              name="lastName"
              value={formData.lastName}
              onChange={handleInputChange}
              required
            />

            <Input
              label="Email"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              required
            />

            <Input
              label="Phone Number"
              name="phoneNumber"
              value={formData.phoneNumber}
              onChange={handleInputChange}
              required
            />

            <Input
              label="Password"
              type="password"
              name="password"
              value={formData.password}
              onChange={handleInputChange}
              required
            />

            <div className="mb-4">
              <label className="block text-gray-700 font-medium mb-2">
                Role <span className="text-red-500">*</span>
              </label>
              <select
                name="role"
                value={formData.role}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
              >
                <option value="CLIENT">Client (Buyer)</option>
                <option value="SELLER">Seller</option>
              </select>
            </div>

            <div className="col-span-2 mb-4">
              <label className="block text-gray-700 font-medium mb-2">
                Province <span className="text-red-500">*</span>
              </label>
              <select
                name="provinceId"
                value={formData.provinceId}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
              >
                <option value="">Select Province</option>
                {provinces.map((province) => (
                  <option key={province.id} value={province.id}>
                    {province.name}
                  </option>
                ))}
              </select>
            </div>

            {formData.provinceId && (
              <div className="col-span-2 mb-4">
                <label className="block text-gray-700 font-medium mb-2">
                  District <span className="text-red-500">*</span>
                </label>
                <select
                  name="districtId"
                  value={formData.districtId}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                >
                  <option value="">Select District</option>
                  {districts.map((district) => (
                    <option key={district.id} value={district.id}>
                      {district.name}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {formData.districtId && (
              <div className="col-span-2 mb-4">
                <label className="block text-gray-700 font-medium mb-2">
                  Sector
                </label>
                <select
                  name="sectorId"
                  value={formData.sectorId}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                >
                  <option value="">Select Sector (Optional)</option>
                  {sectors.map((sector) => (
                    <option key={sector.id} value={sector.id}>
                      {sector.name}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {formData.sectorId && (
              <div className="col-span-2 mb-4">
                <label className="block text-gray-700 font-medium mb-2">
                  Cell
                </label>
                <select
                  name="cellId"
                  value={formData.cellId}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                >
                  <option value="">Select Cell (Optional)</option>
                  {cells.map((cell) => (
                    <option key={cell.id} value={cell.id}>
                      {cell.name}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {formData.cellId && (
              <div className="col-span-2 mb-4">
                <label className="block text-gray-700 font-medium mb-2">
                  Village
                </label>
                <select
                  name="villageId"
                  value={formData.villageId}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                >
                  <option value="">Select Village (Optional)</option>
                  {villages.map((village) => (
                    <option key={village.id} value={village.id}>
                      {village.name}
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>

          <Button type="submit" variant="primary">
            {loading ? 'Registering...' : 'Register'}
          </Button>

          <div className="mt-4 text-center">
            <span className="text-gray-600">Already have an account? </span>
            <Link to="/login" className="text-[#1a5f3f] hover:underline">
              Login
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Register;