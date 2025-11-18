import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { LogOut, Package, FileText, MessageSquare, Calendar, Image } from 'lucide-react';
import axios from 'axios';
import { toast } from 'sonner';

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('products');
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('admin_token');
    if (!token) {
      navigate('/admin/login');
    }
    fetchData();
  }, [activeTab]);

  const fetchData = async () => {
    setLoading(true);
    try {
      let endpoint = '';
      switch (activeTab) {
        case 'products':
          endpoint = '/products';
          break;
        case 'blogs':
          endpoint = '/blogs';
          break;
        case 'testimonials':
          endpoint = '/testimonials';
          break;
        case 'appointments':
          endpoint = '/appointments';
          break;
        case 'gallery':
          endpoint = '/gallery';
          break;
        default:
          endpoint = '/products';
      }
      const response = await axios.get(`${API}${endpoint}`);
      setData(response.data);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('admin_token');
    localStorage.removeItem('admin_user');
    toast.success('Logged out successfully');
    navigate('/admin/login');
  };

  const tabs = [
    { id: 'products', label: 'Products', icon: Package },
    { id: 'blogs', label: 'Blogs', icon: FileText },
    { id: 'testimonials', label: 'Testimonials', icon: MessageSquare },
    { id: 'appointments', label: 'Appointments', icon: Calendar },
    { id: 'gallery', label: 'Gallery', icon: Image },
  ];

  return (
    <div data-testid="admin-dashboard" className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-md">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-[#3F5566]" style={{ fontFamily: 'Playfair Display, serif' }}>
            Admin Dashboard
          </h1>
          <button
            onClick={handleLogout}
            data-testid="admin-logout-btn"
            className="flex items-center space-x-2 bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-colors"
          >
            <LogOut size={18} />
            <span>Logout</span>
          </button>
        </div>
      </header>

      {/* Tabs */}
      <div className="container mx-auto px-4 py-6">
        <div className="bg-white rounded-lg shadow-md p-4 mb-6">
          <div className="flex space-x-2 overflow-x-auto">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                data-testid={`admin-tab-${tab.id}`}
                className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-semibold transition-all whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'bg-[#7FA650] text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <tab.icon size={20} />
                <span>{tab.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="bg-white rounded-lg shadow-md p-6">
          {loading ? (
            <div className="text-center py-12">
              <div className="w-12 h-12 border-4 border-[#7FA650] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
              <p className="text-gray-600">Loading...</p>
            </div>
          ) : (
            <>
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-[#3F5566]">
                  {tabs.find((t) => t.id === activeTab)?.label}
                </h2>
                <p className="text-gray-600">Total: {data.length} items</p>
              </div>

              {data.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="min-w-full">
                    <thead>
                      <tr className="border-b">
                        {activeTab === 'products' && (
                          <>
                            <th className="text-left py-3 px-4">Name</th>
                            <th className="text-left py-3 px-4">Category</th>
                            <th className="text-left py-3 px-4">Price</th>
                            <th className="text-left py-3 px-4">Status</th>
                          </>
                        )}
                        {activeTab === 'blogs' && (
                          <>
                            <th className="text-left py-3 px-4">Title</th>
                            <th className="text-left py-3 px-4">Category</th>
                            <th className="text-left py-3 px-4">Author</th>
                            <th className="text-left py-3 px-4">Status</th>
                          </>
                        )}
                        {activeTab === 'testimonials' && (
                          <>
                            <th className="text-left py-3 px-4">Name</th>
                            <th className="text-left py-3 px-4">Condition</th>
                            <th className="text-left py-3 px-4">Rating</th>
                            <th className="text-left py-3 px-4">Location</th>
                          </>
                        )}
                        {activeTab === 'appointments' && (
                          <>
                            <th className="text-left py-3 px-4">Name</th>
                            <th className="text-left py-3 px-4">Type</th>
                            <th className="text-left py-3 px-4">Date</th>
                            <th className="text-left py-3 px-4">Status</th>
                          </>
                        )}
                        {activeTab === 'gallery' && (
                          <>
                            <th className="text-left py-3 px-4">Title</th>
                            <th className="text-left py-3 px-4">Category</th>
                            <th className="text-left py-3 px-4">Image</th>
                          </>
                        )}
                      </tr>
                    </thead>
                    <tbody>
                      {data.map((item, index) => (
                        <tr key={item.id} data-testid={`admin-item-${index}`} className="border-b hover:bg-gray-50">
                          {activeTab === 'products' && (
                            <>
                              <td className="py-3 px-4">{item.name}</td>
                              <td className="py-3 px-4">{item.category}</td>
                              <td className="py-3 px-4">₹{item.price}</td>
                              <td className="py-3 px-4">
                                <span
                                  className={`px-3 py-1 rounded-full text-xs font-semibold ${
                                    item.in_stock ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                                  }`}
                                >
                                  {item.in_stock ? 'In Stock' : 'Out of Stock'}
                                </span>
                              </td>
                            </>
                          )}
                          {activeTab === 'blogs' && (
                            <>
                              <td className="py-3 px-4">{item.title}</td>
                              <td className="py-3 px-4">{item.category}</td>
                              <td className="py-3 px-4">{item.author}</td>
                              <td className="py-3 px-4">
                                <span
                                  className={`px-3 py-1 rounded-full text-xs font-semibold ${
                                    item.published ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'
                                  }`}
                                >
                                  {item.published ? 'Published' : 'Draft'}
                                </span>
                              </td>
                            </>
                          )}
                          {activeTab === 'testimonials' && (
                            <>
                              <td className="py-3 px-4">{item.name}</td>
                              <td className="py-3 px-4">{item.condition}</td>
                              <td className="py-3 px-4">{item.rating}★</td>
                              <td className="py-3 px-4">{item.location}</td>
                            </>
                          )}
                          {activeTab === 'appointments' && (
                            <>
                              <td className="py-3 px-4">{item.name}</td>
                              <td className="py-3 px-4">{item.appointment_type}</td>
                              <td className="py-3 px-4">{item.preferred_date}</td>
                              <td className="py-3 px-4">
                                <span
                                  className={`px-3 py-1 rounded-full text-xs font-semibold ${
                                    item.status === 'confirmed'
                                      ? 'bg-green-100 text-green-700'
                                      : item.status === 'pending'
                                      ? 'bg-yellow-100 text-yellow-700'
                                      : 'bg-gray-100 text-gray-700'
                                  }`}
                                >
                                  {item.status}
                                </span>
                              </td>
                            </>
                          )}
                          {activeTab === 'gallery' && (
                            <>
                              <td className="py-3 px-4">{item.title}</td>
                              <td className="py-3 px-4">{item.category}</td>
                              <td className="py-3 px-4">
                                <img src={item.image} alt={item.title} className="w-16 h-16 object-cover rounded" />
                              </td>
                            </>
                          )}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="text-center py-12">
                  <p className="text-gray-500">No {activeTab} available.</p>
                </div>
              )}
            </>
          )}
        </div>

        <div className="mt-6 bg-yellow-50 border border-yellow-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-yellow-800 mb-2">Admin Panel Features</h3>
          <p className="text-sm text-yellow-700 mb-4">
            This is a view-only dashboard. To enable full CRUD operations (Create, Update, Delete), additional forms and
            modals would need to be implemented. The backend APIs support all operations.
          </p>
          <p className="text-sm text-yellow-700">
            <strong>Available API endpoints:</strong> POST, PUT, DELETE for products, blogs, testimonials, gallery, and
            appointment status updates.
          </p>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
