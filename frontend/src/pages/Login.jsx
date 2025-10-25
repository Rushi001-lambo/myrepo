import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { toast } from '../hooks/use-toast';
import { Eye, EyeOff } from 'lucide-react';

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [isLoading, setIsLoading] = useState(false);

  const from = location.state?.from?.pathname || '/';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    const result = await login(formData.email, formData.password);
    
    setIsLoading(false);

    if (result.success) {
      toast({
        title: 'Login Successful',
        description: 'Welcome back to Flipkart!',
      });
      navigate(from, { replace: true });
    } else {
      toast({
        title: 'Login Failed',
        description: result.message,
        variant: 'destructive',
      });
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4">
      <div className="max-w-5xl w-full grid grid-cols-1 lg:grid-cols-2 bg-white rounded-lg shadow-lg overflow-hidden">
        {/* Left Side - Branding */}
        <div className="bg-[#2874F0] p-12 text-white flex flex-col justify-between">
          <div>
            <Link to="/" className="inline-block mb-8">
              <h1 className="text-4xl font-bold italic">Flipkart</h1>
              <p className="text-[#FFE600] text-sm italic">Explore <span className="text-white">Plus</span></p>
            </Link>
            <h2 className="text-3xl font-bold mb-4">Login</h2>
            <p className="text-lg opacity-90">Get access to your Orders, Wishlist and Recommendations</p>
          </div>
          <div className="mt-8">
            <img 
              src="https://static-assets-web.flixcart.com/fk-p-linchpin-web/fk-cp-zion/img/login-img-c4a81e.png" 
              alt="Login" 
              className="w-48"
            />
          </div>
        </div>

        {/* Right Side - Form */}
        <div className="p-12">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <Label htmlFor="email" className="text-sm font-medium text-gray-700 mb-2">
                Email Address
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="Enter Email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
                className="mt-1"
              />
            </div>

            <div>
              <Label htmlFor="password" className="text-sm font-medium text-gray-700 mb-2">
                Password
              </Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter Password"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  required
                  className="mt-1 pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <p className="text-xs text-gray-500">
              By continuing, you agree to Flipkart's{' '}
              <Link to="/" className="text-[#2874F0] hover:underline">Terms of Use</Link> and{' '}
              <Link to="/" className="text-[#2874F0] hover:underline">Privacy Policy</Link>.
            </p>

            <Button
              type="submit"
              disabled={isLoading}
              className="w-full bg-[#FB641B] hover:bg-[#e05a17] text-white font-bold py-6"
            >
              {isLoading ? 'Logging in...' : 'Login'}
            </Button>

            <div className="text-center">
              <Link to="/" className="text-[#2874F0] text-sm font-medium hover:underline">
                Forgot Password?
              </Link>
            </div>

            <div className="text-center pt-4 border-t">
              <p className="text-gray-600">
                New to Flipkart?{' '}
                <Link to="/register" className="text-[#2874F0] font-medium hover:underline">
                  Create an account
                </Link>
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;