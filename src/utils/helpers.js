// Format money to RWF
export const formatMoney = (amount) => {
  return amount.toLocaleString() + ' RWF';
};

// Format date to readable format
export const formatDate = (dateString) => {
  const date = new Date(dateString);
  return date.toLocaleDateString();
};

// Get badge color for user roles
export const getRoleColor = (role) => {
  if (role === 'ADMIN') return 'bg-purple-100 text-purple-800';
  if (role === 'SELLER') return 'bg-blue-100 text-blue-800';
  if (role === 'CLIENT') return 'bg-green-100 text-green-800';
  return 'bg-gray-100 text-gray-800';
};

// Get badge color for order status
export const getStatusColor = (status) => {
  if (status === 'PENDING') return 'bg-yellow-100 text-yellow-800';
  if (status === 'CONFIRMED') return 'bg-blue-100 text-blue-800';
  if (status === 'DELIVERED') return 'bg-green-100 text-green-800';
  if (status === 'CANCELLED') return 'bg-red-100 text-red-800';
  return 'bg-gray-100 text-gray-800';
};