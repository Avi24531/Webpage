import React, { useState, useEffect, useCallback } from 'react';
import { BrowserRouter, Routes, Route, Link, useLocation, useNavigate } from 'react-router-dom';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  BarElement,
} from 'chart.js';
import { Line } from 'react-chartjs-2';
import {
  FaLeaf,
  FaWater,
  FaTemperatureHigh,
  FaSeedling,
  FaHome,
  FaRobot,
  FaChartLine,
  FaFlask,
  FaCloudSun,
  FaHandHoldingUsd,
  FaUser,
  FaSignOutAlt,
  FaBars,
  FaTimes,
  FaUpload,
  FaCheck,
  FaExclamationTriangle,
  FaSpinner,
  FaMapMarkerAlt,
  FaCalendarAlt,
  FaCoins,
  FaTint,
  FaSun,
  FaWind,
} from 'react-icons/fa';

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  BarElement
);

// ============================================
// UI COMPONENT LIBRARY
// ============================================

interface CardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

const Card: React.FC<CardProps> = ({ children, className = '', onClick }) => (
  <div
    onClick={onClick}
    className={`bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 ${
      onClick ? 'cursor-pointer hover:-translate-y-1' : ''
    } ${className}`}
  >
    {children}
  </div>
);

interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outline' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  className?: string;
  isLoading?: boolean;
}

const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  onClick,
  type = 'button',
  disabled = false,
  className = '',
  isLoading = false,
}) => {
  const baseClasses =
    'font-medium rounded-xl transition-all duration-300 flex items-center justify-center gap-2';
  const sizeClasses = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  };
  const variantClasses = {
    primary: 'bg-gradient-to-r from-green-600 to-green-700 text-white hover:from-green-700 hover:to-green-800 shadow-lg shadow-green-200',
    secondary: 'bg-gradient-to-r from-emerald-500 to-teal-600 text-white hover:from-emerald-600 hover:to-teal-700',
    outline: 'border-2 border-green-600 text-green-700 hover:bg-green-50',
    danger: 'bg-gradient-to-r from-red-500 to-red-600 text-white hover:from-red-600 hover:to-red-700',
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || isLoading}
      className={`${baseClasses} ${sizeClasses[size]} ${variantClasses[variant]} ${
        disabled ? 'opacity-50 cursor-not-allowed' : ''
      } ${className}`}
    >
      {isLoading && <FaSpinner className="animate-spin" />}
      {children}
    </button>
  );
};

interface ProgressBarProps {
  value: number;
  max?: number;
  color?: 'green' | 'blue' | 'yellow' | 'red';
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
}

const ProgressBar: React.FC<ProgressBarProps> = ({
  value,
  max = 100,
  color = 'green',
  size = 'md',
  showLabel = true,
}) => {
  const percentage = Math.min((value / max) * 100, 100);
  const colorClasses = {
    green: 'bg-gradient-to-r from-green-500 to-green-600',
    blue: 'bg-gradient-to-r from-blue-500 to-blue-600',
    yellow: 'bg-gradient-to-r from-yellow-400 to-yellow-500',
    red: 'bg-gradient-to-r from-red-500 to-red-600',
  };
  const sizeClasses = {
    sm: 'h-2',
    md: 'h-3',
    lg: 'h-5',
  };

  return (
    <div className="w-full">
      {showLabel && (
        <div className="flex justify-between mb-1 text-sm font-medium text-gray-600">
          <span>Progress</span>
          <span>{Math.round(percentage)}%</span>
        </div>
      )}
      <div className={`w-full bg-gray-200 rounded-full ${sizeClasses[size]}`}>
        <div
          className={`${colorClasses[color]} ${sizeClasses[size]} rounded-full transition-all duration-500 ease-out`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
};

const Spinner: React.FC<{ size?: 'sm' | 'md' | 'lg' }> = ({ size = 'md' }) => {
  const sizeClasses = {
    sm: 'w-6 h-6',
    md: 'w-10 h-10',
    lg: 'w-16 h-16',
  };
  return (
    <div className="flex items-center justify-center">
      <FaSpinner className={`animate-spin text-green-600 ${sizeClasses[size]}`} />
    </div>
  );
};

// ============================================
// AUTHENTICATION PAGES
// ============================================

const LoginPage: React.FC<{ onLogin: () => void }> = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const validateForm = () => {
    const newErrors: { email?: string; password?: string } = {};
    if (!email) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(email)) newErrors.email = 'Invalid email format';
    if (!password) newErrors.password = 'Password is required';
    else if (password.length < 6) newErrors.password = 'Password must be at least 6 characters';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsLoading(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsLoading(false);
    onLogin();
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl shadow-xl mb-4">
            <FaLeaf className="text-4xl text-white" />
          </div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">AgroVision Nepal</h1>
          <p className="text-gray-600">AI-Powered Agriculture Platform</p>
        </div>

        <Card className="p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">Welcome Back</h2>
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none transition-all"
                placeholder="farmer@example.com"
              />
              {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none transition-all"
                placeholder="••••••••"
              />
              {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password}</p>}
            </div>
            <Button type="submit" size="lg" className="w-full" isLoading={isLoading}>
              Sign In
            </Button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-gray-600">
              Don't have an account?{' '}
              <Link to="/signup" className="text-green-600 font-semibold hover:underline">
                Sign up
              </Link>
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
};

const SignupPage: React.FC<{ onLogin: () => void }> = ({ onLogin }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    district: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name) newErrors.name = 'Name is required';
    if (!formData.email) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Invalid email format';
    if (!formData.password) newErrors.password = 'Password is required';
    else if (formData.password.length < 6) newErrors.password = 'Password must be at least 6 characters';
    if (formData.password !== formData.confirmPassword) newErrors.confirmPassword = 'Passwords do not match';
    if (!formData.district) newErrors.district = 'District is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsLoading(false);
    onLogin();
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl shadow-xl mb-4">
            <FaSeedling className="text-4xl text-white" />
          </div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Join AgroVision</h1>
          <p className="text-gray-600">Start your smart farming journey</p>
        </div>

        <Card className="p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">Create Account</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none transition-all"
                placeholder="Ram Bahadur"
              />
              {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none transition-all"
                placeholder="farmer@example.com"
              />
              {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">District</label>
              <select
                value={formData.district}
                onChange={(e) => setFormData({ ...formData, district: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none transition-all"
              >
                <option value="">Select your district</option>
                <option value="kathmandu">Kathmandu</option>
                <option value="lalitpur">Lalitpur</option>
                <option value="bhaktapur">Bhaktapur</option>
                <option value="pokhara">Pokhara</option>
                <option value="chitwan">Chitwan</option>
                <option value="jhapa">Jhapa</option>
                <option value="rupandehi">Rupandehi</option>
              </select>
              {errors.district && <p className="text-red-500 text-sm mt-1">{errors.district}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
              <input
                type="password"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none transition-all"
                placeholder="••••••••"
              />
              {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Confirm Password</label>
              <input
                type="password"
                value={formData.confirmPassword}
                onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none transition-all"
                placeholder="••••••••"
              />
              {errors.confirmPassword && <p className="text-red-500 text-sm mt-1">{errors.confirmPassword}</p>}
            </div>
            <Button type="submit" size="lg" className="w-full" isLoading={isLoading}>
              Create Account
            </Button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-gray-600">
              Already have an account?{' '}
              <Link to="/" className="text-green-600 font-semibold hover:underline">
                Sign in
              </Link>
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
};

// ============================================
// NAVIGATION COMPONENTS
// ============================================

const Sidebar: React.FC<{ isOpen: boolean; onClose: () => void; onLogout: () => void }> = ({
  isOpen,
  onClose,
  onLogout,
}) => {
  const location = useLocation();

  const navItems = [
    { path: '/dashboard', icon: FaHome, label: 'Dashboard' },
    { path: '/crop-identification', icon: FaRobot, label: 'AI Crop ID' },
    { path: '/growth-simulator', icon: FaChartLine, label: 'Growth Simulator' },
    { path: '/soil-intelligence', icon: FaFlask, label: 'Soil & Nutrients' },
    { path: '/weather', icon: FaCloudSun, label: 'Weather' },
    { path: '/fund-system', icon: FaHandHoldingUsd, label: 'Fund System' },
  ];

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-0 h-full bg-gradient-to-b from-green-900 to-green-800 text-white z-50 w-64 transform transition-transform duration-300 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        } lg:translate-x-0`}
      >
        <div className="p-6">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center shadow-lg">
              <FaLeaf className="text-2xl text-white" />
            </div>
            <div>
              <h1 className="font-bold text-lg">AgroVision</h1>
              <p className="text-xs text-green-300">Nepal</p>
            </div>
          </div>

          <nav className="space-y-2">
            {navItems.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={onClose}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                    isActive
                      ? 'bg-green-600 shadow-lg shadow-green-900/50'
                      : 'hover:bg-green-700/50'
                  }`}
                >
                  <item.icon className={isActive ? 'text-green-300' : 'text-green-400'} />
                  <span className="font-medium">{item.label}</span>
                </Link>
              );
            })}
          </nav>

          <div className="absolute bottom-6 left-6 right-6">
            <button
              onClick={onLogout}
              className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-red-600/20 text-red-300 hover:text-red-200 transition-all w-full"
            >
              <FaSignOutAlt />
              <span className="font-medium">Logout</span>
            </button>
          </div>
        </div>
      </aside>
    </>
  );
};

const TopNavbar: React.FC<{ onMenuClick: () => void }> = ({ onMenuClick }) => (
  <header className="bg-white shadow-sm border-b border-gray-100 sticky top-0 z-30">
    <div className="flex items-center justify-between px-4 py-4 lg:px-8">
      <button
        onClick={onMenuClick}
        className="lg:hidden p-2 rounded-lg hover:bg-gray-100"
      >
        <FaBars className="text-xl text-gray-600" />
      </button>

      <h2 className="text-xl font-bold text-gray-800 hidden sm:block">
        Smart Agriculture Platform
      </h2>

      <div className="flex items-center gap-4">
        <div className="hidden sm:flex items-center gap-2 px-4 py-2 bg-green-50 rounded-full">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
          <span className="text-sm font-medium text-green-700">AI System Online</span>
        </div>
        <div className="flex items-center gap-3">
          <div className="text-right hidden sm:block">
            <p className="font-semibold text-gray-800">Ram Bahadur</p>
            <p className="text-xs text-gray-500">Premium Farmer</p>
          </div>
          <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full flex items-center justify-center shadow-lg">
            <FaUser className="text-white" />
          </div>
        </div>
      </div>
    </div>
  </header>
);

// ============================================
// MAIN DASHBOARD PAGE
// ============================================

const DashboardPage: React.FC = () => {
  const stats = [
    { label: 'Active Crops', value: '4', icon: FaLeaf, color: 'from-green-500 to-green-600', trend: '+12%' },
    { label: 'Suitability Score', value: '87%', icon: FaCheck, color: 'from-emerald-500 to-emerald-600', trend: '+5%' },
    { label: 'Weather Status', value: 'Good', icon: FaCloudSun, color: 'from-blue-500 to-blue-600', trend: 'Stable' },
    { label: 'AI Predictions', value: '24', icon: FaRobot, color: 'from-purple-500 to-purple-600', trend: '+8' },
  ];

  const recentActivity = [
    { action: 'Crop analysis completed', crop: 'Tomato', time: '2 hours ago', status: 'success' },
    { action: 'Weather alert', crop: 'Rice', time: '5 hours ago', status: 'warning' },
    { action: 'Soil test results', crop: 'Maize', time: '1 day ago', status: 'success' },
    { action: 'Growth milestone', crop: 'Wheat', time: '2 days ago', status: 'info' },
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-green-600 to-emerald-700 rounded-2xl p-6 sm:p-8 text-white shadow-xl">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold mb-2">Namaste, Ram Bahadur! 🙏</h1>
            <p className="text-green-100 text-sm sm:text-base">
              Your crops are thriving. AI analysis shows optimal growth conditions for this week.
            </p>
          </div>
          <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
            <FaMapMarkerAlt />
            <span className="font-medium">Kathmandu, Nepal</span>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <Card key={index} className="p-6 hover:scale-105 transition-transform">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-gray-500 text-sm mb-1">{stat.label}</p>
                <h3 className="text-3xl font-bold text-gray-800">{stat.value}</h3>
                <p className="text-green-600 text-sm font-medium mt-2">{stat.trend}</p>
              </div>
              <div className={`w-12 h-12 bg-gradient-to-br ${stat.color} rounded-xl flex items-center justify-center shadow-lg`}>
                <stat.icon className="text-white text-xl" />
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Quick Actions & Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Quick Actions */}
        <div className="lg:col-span-2 space-y-4">
          <h3 className="text-xl font-bold text-gray-800">Quick Actions</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Link to="/crop-identification">
              <Card className="p-6 h-full hover:scale-[1.02] transition-transform">
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg shadow-purple-200">
                    <FaRobot className="text-white text-2xl" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-800 mb-1">AI Crop ID</h4>
                    <p className="text-sm text-gray-500">Identify crops using AI image analysis</p>
                  </div>
                </div>
              </Card>
            </Link>
            <Link to="/growth-simulator">
              <Card className="p-6 h-full hover:scale-[1.02] transition-transform">
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-200">
                    <FaChartLine className="text-white text-2xl" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-800 mb-1">Growth Simulator</h4>
                    <p className="text-sm text-gray-500">Simulate and predict crop growth</p>
                  </div>
                </div>
              </Card>
            </Link>
            <Link to="/soil-intelligence">
              <Card className="p-6 h-full hover:scale-[1.02] transition-transform">
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 bg-gradient-to-br from-amber-500 to-amber-600 rounded-xl flex items-center justify-center shadow-lg shadow-amber-200">
                    <FaFlask className="text-white text-2xl" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-800 mb-1">Soil Analysis</h4>
                    <p className="text-sm text-gray-500">Check soil nutrients & pH levels</p>
                  </div>
                </div>
              </Card>
            </Link>
            <Link to="/weather">
              <Card className="p-6 h-full hover:scale-[1.02] transition-transform">
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 bg-gradient-to-br from-cyan-500 to-cyan-600 rounded-xl flex items-center justify-center shadow-lg shadow-cyan-200">
                    <FaCloudSun className="text-white text-2xl" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-800 mb-1">Weather Check</h4>
                    <p className="text-sm text-gray-500">Get AI-powered weather insights</p>
                  </div>
                </div>
              </Card>
            </Link>
          </div>
        </div>

        {/* Recent Activity */}
        <div>
          <h3 className="text-xl font-bold text-gray-800 mb-4">Recent Activity</h3>
          <Card className="p-6">
            <div className="space-y-4">
              {recentActivity.map((activity, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3 pb-4 border-b border-gray-100 last:border-0 last:pb-0"
                >
                  <div
                    className={`w-3 h-3 rounded-full mt-1.5 flex-shrink-0 ${
                      activity.status === 'success'
                        ? 'bg-green-500'
                        : activity.status === 'warning'
                        ? 'bg-yellow-500'
                        : 'bg-blue-500'
                    }`}
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-800">{activity.action}</p>
                    <p className="text-xs text-gray-500">
                      {activity.crop} • {activity.time}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

// ============================================
// AI CROP IDENTIFICATION PAGE
// ============================================

const CropIdentificationPage: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<{
    cropName: string;
    scientificName: string;
    confidence: number;
    closestMatch?: string;
  } | null>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result as string);
        setResult(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const analyzeCrop = async () => {
    setIsAnalyzing(true);
    await new Promise((resolve) => setTimeout(resolve, 3000));
    setIsAnalyzing(false);

    // Mock AI result
    const mockResults = [
      { cropName: 'Rice (Dhan)', scientificName: 'Oryza sativa', confidence: 94 },
      { cropName: 'Tomato (Golbheda)', scientificName: 'Solanum lycopersicum', confidence: 89 },
      { cropName: 'Wheat (Gahun)', scientificName: 'Triticum aestivum', confidence: 91 },
      { cropName: 'Maize (Makai)', scientificName: 'Zea mays', confidence: 87 },
    ];
    setResult(mockResults[Math.floor(Math.random() * mockResults.length)]);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">AI Crop Identification</h1>
        <p className="text-gray-600">Upload a photo of your crop and let our AI identify it instantly</p>
      </div>

      <Card className="p-8">
        {/* Upload Area */}
        <div className="border-2 border-dashed border-green-300 rounded-2xl p-8 text-center bg-green-50/50 hover:bg-green-50 transition-colors">
          <input
            type="file"
            accept="image/*"
            onChange={handleImageUpload}
            className="hidden"
            id="crop-image"
          />
          <label htmlFor="crop-image" className="cursor-pointer block">
            {selectedImage ? (
              <div className="relative inline-block">
                <img
                  src={selectedImage}
                  alt="Selected crop"
                  className="max-h-64 rounded-xl shadow-lg"
                />
                <button
                  onClick={(e) => {
                    e.preventDefault();
                    setSelectedImage(null);
                    setResult(null);
                  }}
                  className="absolute -top-2 -right-2 w-8 h-8 bg-red-500 text-white rounded-full flex items-center justify-center hover:bg-red-600"
                >
                  <FaTimes />
                </button>
              </div>
            ) : (
              <>
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FaUpload className="text-3xl text-green-600" />
                </div>
                <p className="text-lg font-medium text-gray-700 mb-2">Drop your image here or click to browse</p>
                <p className="text-sm text-gray-500">Supports JPG, PNG up to 10MB</p>
              </>
            )}
          </label>
        </div>

        {/* Analyze Button */}
        {selectedImage && !result && (
          <div className="mt-6 text-center">
            <Button
              onClick={analyzeCrop}
              isLoading={isAnalyzing}
              size="lg"
              className="px-12"
            >
              {isAnalyzing ? 'Analyzing...' : 'Analyze with AI'}
            </Button>
          </div>
        )}

        {/* Loading Animation */}
        {isAnalyzing && (
          <div className="mt-8 text-center">
            <div className="relative inline-block">
              <div className="w-24 h-24 border-4 border-green-200 border-t-green-600 rounded-full animate-spin" />
              <FaRobot className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-3xl text-green-600" />
            </div>
            <p className="mt-4 text-lg font-medium text-gray-700 animate-pulse">AI Analyzing...</p>
            <p className="text-sm text-gray-500">Processing image features and matching with database</p>
          </div>
        )}

        {/* Result Card */}
        {result && (
          <div className="mt-8 animate-fade-in">
            <Card className="p-6 bg-gradient-to-br from-green-50 to-emerald-50 border-2 border-green-200">
              <div className="flex items-start gap-6">
                <div className="w-20 h-20 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl flex items-center justify-center shadow-lg">
                  <FaCheck className="text-3xl text-white" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-2xl font-bold text-gray-800">{result.cropName}</h3>
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-semibold ${
                        result.confidence >= 90
                          ? 'bg-green-100 text-green-700'
                          : result.confidence >= 70
                          ? 'bg-yellow-100 text-yellow-700'
                          : 'bg-red-100 text-red-700'
                      }`}
                    >
                      {result.confidence}% Match
                    </span>
                  </div>
                  <p className="text-gray-600 italic mb-4">{result.scientificName}</p>

                  {result.confidence < 90 && (
                    <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 mb-4">
                      <div className="flex items-start gap-2">
                        <FaExclamationTriangle className="text-yellow-500 mt-0.5" />
                        <div>
                          <p className="font-medium text-yellow-800">Lower Confidence Detected</p>
                          <p className="text-sm text-yellow-700">
                            Try uploading a clearer image with better lighting for more accurate results.
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-4">
                    <div className="bg-white rounded-xl p-3 text-center shadow-sm">
                      <FaTemperatureHigh className="text-red-500 mx-auto mb-1" />
                      <p className="text-xs text-gray-500">Temp</p>
                      <p className="font-bold text-gray-800">20-30°C</p>
                    </div>
                    <div className="bg-white rounded-xl p-3 text-center shadow-sm">
                      <FaWater className="text-blue-500 mx-auto mb-1" />
                      <p className="text-xs text-gray-500">Water</p>
                      <p className="font-bold text-gray-800">High</p>
                    </div>
                    <div className="bg-white rounded-xl p-3 text-center shadow-sm">
                      <FaSun className="text-yellow-500 mx-auto mb-1" />
                      <p className="text-xs text-gray-500">Sun</p>
                      <p className="font-bold text-gray-800">Full</p>
                    </div>
                    <div className="bg-white rounded-xl p-3 text-center shadow-sm">
                      <FaCalendarAlt className="text-purple-500 mx-auto mb-1" />
                      <p className="text-xs text-gray-500">Days</p>
                      <p className="font-bold text-gray-800">90-120</p>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        )}
      </Card>
    </div>
  );
};

// ============================================
// GROWTH SIMULATION PAGE
// ============================================

const GrowthSimulatorPage: React.FC = () => {
  const [selectedCrop, setSelectedCrop] = useState('rice');
  const [growthProgress, setGrowthProgress] = useState(45);

  const crops = {
    rice: {
      name: 'Rice (Dhan)',
      duration: '90-120 days',
      temp: '20-35°C',
      rainfall: '1250-2000mm',
      stages: ['Germination', 'Tillering', 'Panicle Initiation', 'Flowering', 'Maturity'],
    },
    wheat: {
      name: 'Wheat (Gahun)',
      duration: '100-130 days',
      temp: '15-25°C',
      rainfall: '450-650mm',
      stages: ['Germination', 'Crown Root', 'Tillering', 'Jointing', 'Maturity'],
    },
    maize: {
      name: 'Maize (Makai)',
      duration: '85-110 days',
      temp: '18-32°C',
      rainfall: '500-750mm',
      stages: ['Germination', 'Seedling', 'Vegetative', 'Tasseling', 'Maturity'],
    },
    potato: {
      name: 'Potato (Aalu)',
      duration: '70-120 days',
      temp: '15-25°C',
      rainfall: '500-700mm',
      stages: ['Sprouting', 'Vegetative', 'Tuber Initiation', 'Tuber Bulking', 'Maturity'],
    },
    tomato: {
      name: 'Tomato (Golbheda)',
      duration: '60-90 days',
      temp: '20-30°C',
      rainfall: '400-600mm',
      stages: ['Seedling', 'Vegetative', 'Flowering', 'Fruiting', 'Harvest'],
    },
  };

  const currentCrop = crops[selectedCrop as keyof typeof crops];

  const growthData = {
    labels: ['Week 1', 'Week 3', 'Week 5', 'Week 7', 'Week 9', 'Week 11', 'Week 13'],
    datasets: [
      {
        label: 'Growth Progress (%)',
        data: [5, 15, 30, 50, 70, 85, 100],
        borderColor: '#10b981',
        backgroundColor: 'rgba(16, 185, 129, 0.1)',
        tension: 0.4,
        fill: true,
      },
      {
        label: 'Optimal Curve',
        data: [10, 25, 40, 55, 72, 88, 100],
        borderColor: '#3b82f6',
        borderDash: [5, 5],
        tension: 0.4,
        pointRadius: 0,
      },
    ],
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Crop Growth Simulator</h1>
          <p className="text-gray-600">Simulate and predict your crop's growth journey</p>
        </div>
        <select
          value={selectedCrop}
          onChange={(e) => setSelectedCrop(e.target.value)}
          className="px-4 py-3 rounded-xl border border-gray-300 focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none bg-white"
        >
          <option value="rice">Rice (Dhan)</option>
          <option value="wheat">Wheat (Gahun)</option>
          <option value="maize">Maize (Makai)</option>
          <option value="potato">Potato (Aalu)</option>
          <option value="tomato">Tomato (Golbheda)</option>
        </select>
      </div>

      {/* Crop Info Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card className="p-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
              <FaCalendarAlt className="text-green-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Duration</p>
              <p className="font-bold text-gray-800">{currentCrop.duration}</p>
            </div>
          </div>
        </Card>
        <Card className="p-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
              <FaTemperatureHigh className="text-orange-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Optimal Temp</p>
              <p className="font-bold text-gray-800">{currentCrop.temp}</p>
            </div>
          </div>
        </Card>
        <Card className="p-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <FaWater className="text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Rainfall Needs</p>
              <p className="font-bold text-gray-800">{currentCrop.rainfall}</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Growth Timeline */}
      <Card className="p-6">
        <h3 className="text-lg font-bold text-gray-800 mb-4">Growth Timeline</h3>
        <div className="mb-6">
          <div className="flex justify-between mb-2">
            <span className="text-sm font-medium text-gray-600">Current Progress</span>
            <span className="text-sm font-bold text-green-600">{growthProgress}%</span>
          </div>
          <input
            type="range"
            min="0"
            max="100"
            value={growthProgress}
            onChange={(e) => setGrowthProgress(Number(e.target.value))}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-green-600"
          />
        </div>
        <ProgressBar value={growthProgress} color="green" size="lg" />

        <div className="mt-6 grid grid-cols-5 gap-2">
          {currentCrop.stages.map((stage, index) => {
            const stageThreshold = ((index + 1) / currentCrop.stages.length) * 100;
            const isActive = growthProgress >= stageThreshold - 10;
            return (
              <div key={index} className="text-center">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center mx-auto mb-2 ${
                    isActive ? 'bg-green-500 text-white' : 'bg-gray-200 text-gray-400'
                  }`}
                >
                  {isActive ? <FaCheck /> : index + 1}
                </div>
                <p className={`text-xs ${isActive ? 'text-gray-800 font-medium' : 'text-gray-400'}`}>
                  {stage}
                </p>
              </div>
            );
          })}
        </div>
      </Card>

      {/* Growth Chart */}
      <Card className="p-6">
        <h3 className="text-lg font-bold text-gray-800 mb-4">Growth Curve Visualization</h3>
        <div className="h-80">
          <Line
            data={growthData}
            options={{
              responsive: true,
              maintainAspectRatio: false,
              plugins: {
                legend: { position: 'top' },
              },
              scales: {
                y: {
                  beginAtZero: true,
                  max: 100,
                  title: { display: true, text: 'Growth %' },
                },
              },
            }}
          />
        </div>
      </Card>
    </div>
  );
};

// ============================================
// SOIL & NUTRIENT INTELLIGENCE PAGE
// ============================================

const SoilIntelligencePage: React.FC = () => {
  const [soilType, setSoilType] = useState('loamy');
  const [nitrogen, setNitrogen] = useState('medium');
  const [phosphorus, setPhosphorus] = useState('medium');
  const [potassium, setPotassium] = useState('medium');
  const [ph, setPh] = useState(6.5);

  const getStatusColor = (level: string) => {
    switch (level) {
      case 'low':
        return 'text-red-600 bg-red-50 border-red-200';
      case 'medium':
        return 'text-yellow-600 bg-yellow-50 border-yellow-200';
      case 'high':
        return 'text-green-600 bg-green-50 border-green-200';
      default:
        return 'text-gray-600 bg-gray-50';
    }
  };

  const getRecommendation = () => {
    const recs = [];
    if (nitrogen === 'low') recs.push('Add organic compost or urea fertilizer to increase nitrogen levels.');
    if (phosphorus === 'low') recs.push('Apply DAP (Diammonium Phosphate) or bone meal for phosphorus.');
    if (potassium === 'low') recs.push('Use potash or wood ash to boost potassium content.');
    if (ph < 6) recs.push('Soil is acidic. Add lime to raise pH levels.');
    if (ph > 7.5) recs.push('Soil is alkaline. Add sulfur or organic matter to lower pH.');
    if (recs.length === 0) return ['Soil nutrients are balanced. Maintain current practices.'];
    return recs;
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-800">Soil & Nutrient Intelligence</h1>
        <p className="text-gray-600">Analyze soil conditions and get AI-powered recommendations</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Input Section */}
        <Card className="p-6">
          <h3 className="text-lg font-bold text-gray-800 mb-4">Soil Parameters</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Soil Type</label>
              <div className="grid grid-cols-3 gap-2">
                {['sandy', 'loamy', 'clay'].map((type) => (
                  <button
                    key={type}
                    onClick={() => setSoilType(type)}
                    className={`px-4 py-3 rounded-xl capitalize font-medium transition-all ${
                      soilType === type
                        ? 'bg-green-600 text-white shadow-lg'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Nitrogen (N) Level</label>
              <div className="flex gap-2">
                {['low', 'medium', 'high'].map((level) => (
                  <button
                    key={level}
                    onClick={() => setNitrogen(level)}
                    className={`flex-1 px-4 py-3 rounded-xl capitalize font-medium transition-all ${
                      nitrogen === level
                        ? 'bg-green-600 text-white shadow-lg'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {level}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Phosphorus (P) Level</label>
              <div className="flex gap-2">
                {['low', 'medium', 'high'].map((level) => (
                  <button
                    key={level}
                    onClick={() => setPhosphorus(level)}
                    className={`flex-1 px-4 py-3 rounded-xl capitalize font-medium transition-all ${
                      phosphorus === level
                        ? 'bg-green-600 text-white shadow-lg'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {level}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Potassium (K) Level</label>
              <div className="flex gap-2">
                {['low', 'medium', 'high'].map((level) => (
                  <button
                    key={level}
                    onClick={() => setPotassium(level)}
                    className={`flex-1 px-4 py-3 rounded-xl capitalize font-medium transition-all ${
                      potassium === level
                        ? 'bg-green-600 text-white shadow-lg'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {level}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Soil pH: {ph}
              </label>
              <input
                type="range"
                min="4"
                max="9"
                step="0.1"
                value={ph}
                onChange={(e) => setPh(Number(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-green-600"
              />
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>Acidic (4)</span>
                <span>Neutral (7)</span>
                <span>Alkaline (9)</span>
              </div>
            </div>
          </div>
        </Card>

        {/* Results Section */}
        <Card className="p-6">
          <h3 className="text-lg font-bold text-gray-800 mb-4">Soil Analysis Results</h3>

          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className={`p-4 rounded-xl border ${getStatusColor(nitrogen)}`}>
              <p className="text-sm opacity-80">Nitrogen (N)</p>
              <p className="text-lg font-bold capitalize">{nitrogen}</p>
            </div>
            <div className={`p-4 rounded-xl border ${getStatusColor(phosphorus)}`}>
              <p className="text-sm opacity-80">Phosphorus (P)</p>
              <p className="text-lg font-bold capitalize">{phosphorus}</p>
            </div>
            <div className={`p-4 rounded-xl border ${getStatusColor(potassium)}`}>
              <p className="text-sm opacity-80">Potassium (K)</p>
              <p className="text-lg font-bold capitalize">{potassium}</p>
            </div>
            <div
              className={`p-4 rounded-xl border ${
                ph < 6
                  ? 'text-red-600 bg-red-50 border-red-200'
                  : ph > 7.5
                  ? 'text-orange-600 bg-orange-50 border-orange-200'
                  : 'text-green-600 bg-green-50 border-green-200'
              }`}
            >
              <p className="text-sm opacity-80">pH Level</p>
              <p className="text-lg font-bold">{ph}</p>
            </div>
          </div>

          <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-4 border border-green-200">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center flex-shrink-0">
                <FaSeedling className="text-white" />
              </div>
              <div>
                <h4 className="font-bold text-gray-800 mb-2">AI Recommendations</h4>
                <ul className="space-y-2">
                  {getRecommendation().map((rec, index) => (
                    <li key={index} className="text-sm text-gray-700 flex items-start gap-2">
                      <span className="text-green-500 mt-0.5">•</span>
                      {rec}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

// ============================================
// WEATHER SUITABILITY PAGE
// ============================================

const WeatherPage: React.FC = () => {
  const [location, setLocation] = useState('kathmandu');
  const [loading, setLoading] = useState(false);
  const [weatherData, setWeatherData] = useState<any>(null);

  const locations = [
    { value: 'kathmandu', label: 'Kathmandu (Valley)' },
    { value: 'pokhara', label: 'Pokhara (Hill)' },
    { value: 'chitwan', label: 'Chitwan (Terai)' },
    { value: 'jhapa', label: 'Jhapa (Terai)' },
    { value: 'solu', label: 'Solu (Mountain)' },
  ];

  const fetchWeather = async () => {
    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));

    const mockWeather: Record<string, any> = {
      kathmandu: {
        temp: 24,
        humidity: 65,
        rainfall: 2.5,
        wind: 8,
        condition: 'Partly Cloudy',
        score: 85,
        risk: 'low',
      },
      pokhara: {
        temp: 22,
        humidity: 78,
        rainfall: 5.2,
        wind: 6,
        condition: 'Light Rain',
        score: 75,
        risk: 'medium',
      },
      chitwan: {
        temp: 32,
        humidity: 70,
        rainfall: 0,
        wind: 10,
        condition: 'Sunny',
        score: 70,
        risk: 'medium',
      },
      jhapa: {
        temp: 30,
        humidity: 82,
        rainfall: 8.5,
        wind: 12,
        condition: 'Heavy Rain',
        score: 60,
        risk: 'high',
      },
      solu: {
        temp: 12,
        humidity: 55,
        rainfall: 1.0,
        wind: 15,
        condition: 'Cold & Windy',
        score: 45,
        risk: 'high',
      },
    };

    setWeatherData(mockWeather[location]);
    setLoading(false);
  };

  useEffect(() => {
    fetchWeather();
  }, [location]);

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'low':
        return 'bg-green-100 text-green-700 border-green-200';
      case 'medium':
        return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      case 'high':
        return 'bg-red-100 text-red-700 border-red-200';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-800">Weather Suitability</h1>
        <p className="text-gray-600">Check weather conditions and crop suitability for your region</p>
      </div>

      {/* Location Selector */}
      <Card className="p-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <div className="flex items-center gap-2">
            <FaMapMarkerAlt className="text-green-600 text-xl" />
            <span className="font-medium text-gray-700">Select Location:</span>
          </div>
          <select
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="flex-1 max-w-md px-4 py-3 rounded-xl border border-gray-300 focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none"
          >
            {locations.map((loc) => (
              <option key={loc.value} value={loc.value}>
                {loc.label}
              </option>
            ))}
          </select>
          <Button onClick={fetchWeather} isLoading={loading} variant="secondary" size="sm">
            Refresh
          </Button>
        </div>
      </Card>

      {loading ? (
        <div className="flex items-center justify-center py-16">
          <div className="text-center">
            <Spinner size="lg" />
            <p className="mt-4 text-gray-600">Fetching weather data...</p>
          </div>
        </div>
      ) : weatherData ? (
        <>
          {/* Weather Metrics */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <Card className="p-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center">
                  <FaTemperatureHigh className="text-orange-600 text-xl" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Temperature</p>
                  <p className="text-2xl font-bold text-gray-800">{weatherData.temp}°C</p>
                </div>
              </div>
            </Card>
            <Card className="p-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                  <FaTint className="text-blue-600 text-xl" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Humidity</p>
                  <p className="text-2xl font-bold text-gray-800">{weatherData.humidity}%</p>
                </div>
              </div>
            </Card>
            <Card className="p-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-cyan-100 rounded-xl flex items-center justify-center">
                  <FaCloudRain className="text-cyan-600 text-xl" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Rainfall</p>
                  <p className="text-2xl font-bold text-gray-800">{weatherData.rainfall}mm</p>
                </div>
              </div>
            </Card>
            <Card className="p-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center">
                  <FaWind className="text-gray-600 text-xl" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Wind</p>
                  <p className="text-2xl font-bold text-gray-800">{weatherData.wind} km/h</p>
                </div>
              </div>
            </Card>
          </div>

          {/* Suitability Score */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="p-6">
              <h3 className="text-lg font-bold text-gray-800 mb-4">Crop Suitability Score</h3>
              <div className="flex items-center justify-center">
                <div className="relative w-48 h-48">
                  <svg className="w-full h-full transform -rotate-90">
                    <circle
                      cx="96"
                      cy="96"
                      r="88"
                      stroke="#e5e7eb"
                      strokeWidth="12"
                      fill="none"
                    />
                    <circle
                      cx="96"
                      cy="96"
                      r="88"
                      stroke={weatherData.score >= 70 ? '#10b981' : weatherData.score >= 50 ? '#f59e0b' : '#ef4444'}
                      strokeWidth="12"
                      fill="none"
                      strokeLinecap="round"
                      strokeDasharray={`${(weatherData.score / 100) * 552} 552`}
                      className="transition-all duration-1000"
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-4xl font-bold text-gray-800">{weatherData.score}%</span>
                    <span className="text-sm text-gray-500">Suitable</span>
                  </div>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <h3 className="text-lg font-bold text-gray-800 mb-4">Risk Assessment</h3>
              <div className={`p-4 rounded-xl border ${getRiskColor(weatherData.risk)} mb-4`}>
                <div className="flex items-center gap-3">
                  <FaExclamationTriangle className="text-2xl" />
                  <div>
                    <p className="font-bold capitalize">{weatherData.risk} Risk</p>
                    <p className="text-sm opacity-80">
                      Current conditions pose {weatherData.risk} risk to crop health
                    </p>
                  </div>
                </div>
              </div>
              <div className="space-y-3">
                <h4 className="font-semibold text-gray-700">Recommendations:</h4>
                {weatherData.risk === 'low' && (
                  <ul className="space-y-2 text-sm text-gray-600">
                    <li className="flex items-start gap-2">
                      <FaCheck className="text-green-500 mt-0.5" />
                      Conditions are optimal for most crops
                    </li>
                    <li className="flex items-start gap-2">
                      <FaCheck className="text-green-500 mt-0.5" />
                      Good time for planting new crops
                    </li>
                  </ul>
                )}
                {weatherData.risk === 'medium' && (
                  <ul className="space-y-2 text-sm text-gray-600">
                    <li className="flex items-start gap-2">
                      <FaExclamationTriangle className="text-yellow-500 mt-0.5" />
                      Monitor crops closely for stress signs
                    </li>
                    <li className="flex items-start gap-2">
                      <FaExclamationTriangle className="text-yellow-500 mt-0.5" />
                      Consider protective measures if conditions worsen
                    </li>
                  </ul>
                )}
                {weatherData.risk === 'high' && (
                  <ul className="space-y-2 text-sm text-gray-600">
                    <li className="flex items-start gap-2">
                      <FaExclamationTriangle className="text-red-500 mt-0.5" />
                      Delay planting until conditions improve
                    </li>
                    <li className="flex items-start gap-2">
                      <FaExclamationTriangle className="text-red-500 mt-0.5" />
                      Protect existing crops with covers/shelter
                    </li>
                  </ul>
                )}
              </div>
            </Card>
          </div>
        </>
      ) : null}
    </div>
  );
};

// Missing import for cloud rain
const FaCloudRain = ({ className }: { className?: string }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M4 15a4 4 0 01-1-7.87V7a5 5 0 019.874-1.488A5.5 5.5 0 0117.5 7a5.5 5.5 0 01-1.5 10.74V17a4 4 0 01-4-4h-4zm7-4.5a1.5 1.5 0 013 0v5a1.5 1.5 0 01-3 0v-5z" />
  </svg>
);

// ============================================
// FUND SYSTEM PAGE
// ============================================

const FundSystemPage: React.FC = () => {
  const [campaigns, setCampaigns] = useState([
    {
      id: 1,
      title: 'Organic Tomato Farm Expansion',
      description: 'Expanding our organic tomato farm to 5 hectares using sustainable farming practices.',
      target: 500000,
      raised: 325000,
      duration: '30 days left',
      riskScore: 25,
      image: '🍅',
    },
    {
      id: 2,
      title: 'Irrigation System for Rice Fields',
      description: 'Installing modern drip irrigation system to improve water efficiency in rice cultivation.',
      target: 750000,
      raised: 580000,
      duration: '15 days left',
      riskScore: 15,
      image: '🌾',
    },
    {
      id: 3,
      title: 'High-Quality Potato Seeds',
      description: 'Purchase certified disease-free potato seeds for improved yield and quality.',
      target: 200000,
      raised: 85000,
      duration: '45 days left',
      riskScore: 45,
      image: '🥔',
    },
  ]);

  const [showForm, setShowForm] = useState(false);
  const [newCampaign, setNewCampaign] = useState({
    title: '',
    description: '',
    target: '',
    duration: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const campaign = {
      id: campaigns.length + 1,
      title: newCampaign.title,
      description: newCampaign.description,
      target: Number(newCampaign.target),
      raised: 0,
      duration: `${newCampaign.duration} days left`,
      riskScore: Math.floor(Math.random() * 50),
      image: '🌱',
    };
    setCampaigns([campaign, ...campaigns]);
    setNewCampaign({ title: '', description: '', target: '', duration: '' });
    setShowForm(false);
  };

  const getRiskColor = (score: number) => {
    if (score <= 25) return 'text-green-600 bg-green-100';
    if (score <= 50) return 'text-yellow-600 bg-yellow-100';
    return 'text-red-600 bg-red-100';
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Farm Fund System</h1>
          <p className="text-gray-600">Crowdfunding platform for agricultural projects</p>
        </div>
        <Button onClick={() => setShowForm(!showForm)}>
          {showForm ? 'Cancel' : 'Create Campaign'}
        </Button>
      </div>

      {/* Create Campaign Form */}
      {showForm && (
        <Card className="p-6 animate-fade-in">
          <h3 className="text-lg font-bold text-gray-800 mb-4">Create New Campaign</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Campaign Title</label>
              <input
                type="text"
                required
                value={newCampaign.title}
                onChange={(e) => setNewCampaign({ ...newCampaign, title: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none"
                placeholder="e.g., Organic Vegetable Farm"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
              <textarea
                required
                value={newCampaign.description}
                onChange={(e) => setNewCampaign({ ...newCampaign, description: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none h-24 resize-none"
                placeholder="Describe your farming project..."
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Target Amount (NPR)</label>
                <input
                  type="number"
                  required
                  value={newCampaign.target}
                  onChange={(e) => setNewCampaign({ ...newCampaign, target: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none"
                  placeholder="500000"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Duration (Days)</label>
                <input
                  type="number"
                  required
                  value={newCampaign.duration}
                  onChange={(e) => setNewCampaign({ ...newCampaign, duration: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none"
                  placeholder="30"
                />
              </div>
            </div>
            <Button type="submit" className="w-full">
              Create Campaign
            </Button>
          </form>
        </Card>
      )}

      {/* Campaigns Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {campaigns.map((campaign) => (
          <Card key={campaign.id} className="p-6 hover:shadow-xl transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="text-4xl">{campaign.image}</div>
              <div className={`px-3 py-1 rounded-full text-xs font-semibold ${getRiskColor(campaign.riskScore)}`}>
                Risk: {campaign.riskScore}%
              </div>
            </div>
            <h3 className="font-bold text-lg text-gray-800 mb-2">{campaign.title}</h3>
            <p className="text-sm text-gray-500 mb-4 line-clamp-2">{campaign.description}</p>

            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-500">Raised</span>
                  <span className="font-bold text-gray-800">
                    NPR {(campaign.raised / 100000).toFixed(1)}L / {(campaign.target / 100000).toFixed(1)}L
                  </span>
                </div>
                <ProgressBar value={campaign.raised} max={campaign.target} color="green" size="sm" />
              </div>

              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-1 text-gray-500">
                  <FaCalendarAlt />
                  <span>{campaign.duration}</span>
                </div>
                <div className="flex items-center gap-1 text-green-600">
                  <FaCoins />
                  <span>{Math.round((campaign.raised / campaign.target) * 100)}% funded</span>
                </div>
              </div>

              <Button variant="outline" size="sm" className="w-full">
                View Details
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

// ============================================
// MAIN APP COMPONENT
// ============================================

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogin = useCallback(() => {
    setIsAuthenticated(true);
  }, []);

  const handleLogout = useCallback(() => {
    setIsAuthenticated(false);
  }, []);

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-50">
        <Routes>
          <Route path="/" element={<LoginPage onLogin={handleLogin} />} />
          <Route path="/signup" element={<SignupPage onLogin={handleLogin} />} />
          <Route
            path="/*"
            element={
              isAuthenticated ? (
                <div className="flex min-h-screen">
                  <Sidebar
                    isOpen={sidebarOpen}
                    onClose={() => setSidebarOpen(false)}
                    onLogout={handleLogout}
                  />
                  <div className="flex-1 lg:ml-64">
                    <TopNavbar onMenuClick={() => setSidebarOpen(true)} />
                    <main className="p-4 lg:p-8">
                      <Routes>
                        <Route path="/dashboard" element={<DashboardPage />} />
                        <Route path="/crop-identification" element={<CropIdentificationPage />} />
                        <Route path="/growth-simulator" element={<GrowthSimulatorPage />} />
                        <Route path="/soil-intelligence" element={<SoilIntelligencePage />} />
                        <Route path="/weather" element={<WeatherPage />} />
                        <Route path="/fund-system" element={<FundSystemPage />} />
                        <Route path="*" element={<DashboardPage />} />
                      </Routes>
                    </main>
                  </div>
                </div>
              ) : (
                <LoginPage onLogin={handleLogin} />
              )
            }
          />
        </Routes>
      </div>
    </BrowserRouter>
  );
};

// Add CSS animation
const style = document.createElement('style');
style.textContent = `
  @keyframes fade-in {
    from { opacity: 0; transform: translateY(10px); }
    to { opacity: 1; transform: translateY(0); }
  }
  .animate-fade-in {
    animation: fade-in 0.5s ease-out;
  }
`;
document.head.appendChild(style);

export default App;
