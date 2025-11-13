import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Lock, Truck, Shield, Zap } from "lucide-react";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      if (email && password) {
        localStorage.setItem("authToken", "mock-token");
        navigate("/");
      } else {
        setError("Please enter email and password");
      }
    } catch {
      setError("Invalid credentials");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen admin-gradient flex">
      {/* Left Side - Branding */}
      <div className="hidden lg:flex lg:flex-1 lg:flex-col lg:justify-center lg:px-12">
        <div className="max-w-md">
          <div className="flex items-center space-x-3 mb-8">
            <div className="p-3 bg-brand-green rounded-2xl shadow-soft">
              <Truck className="h-8 w-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-800">Cargadoor</h1>
              <p className="text-brand-green font-medium">Admin Portal</p>
            </div>
          </div>

          <h2 className="text-4xl font-bold text-gray-800 mb-4">
            Manage Your Delivery Operations
          </h2>
          <p className="text-gray-600 mb-8 text-lg">
            Streamline your delivery service with our comprehensive admin
            dashboard. Monitor deliveries, manage drivers, and track performance
            in real-time.
          </p>

          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-brand-orange/20 rounded-lg">
                <Shield className="h-5 w-5 text-brand-orange" />
              </div>
              <span className="text-gray-700">Secure & Reliable Platform</span>
            </div>
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-brand-green/20 rounded-lg">
                <Zap className="h-5 w-5 text-brand-green" />
              </div>
              <span className="text-gray-700">Real-time Delivery Tracking</span>
            </div>
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-blue-100 rounded-lg">
                <Truck className="h-5 w-5 text-blue-600" />
              </div>
              <span className="text-gray-700">Driver & Fleet Management</span>
            </div>
          </div>
        </div>
      </div>

      {/* Right Side - Login Form */}
      <div className="flex flex-1 flex-col justify-center px-6 py-12 lg:px-8 lg:flex-none lg:w-96">
        <div className="mx-auto w-full max-w-sm">
          <Card className="card-gradient border-0 shadow-card-hover">
            <CardHeader className="space-y-1 text-center">
              {/* Mobile Logo */}
              <div className="lg:hidden flex justify-center mb-4">
                <div className="p-3 bg-brand-green rounded-2xl shadow-soft">
                  <Truck className="h-6 w-6 text-white" />
                </div>
              </div>

              <div className="p-3 bg-gradient-to-br from-brand-green to-green-600 rounded-2xl w-fit mx-auto mb-4 shadow-soft">
                <Lock className="h-6 w-6 text-white" />
              </div>
              <CardTitle className="text-2xl font-bold text-gray-800">
                Welcome Back
              </CardTitle>
              <CardDescription className="text-gray-600">
                Sign in to access your admin dashboard
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {error && (
                <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-sm text-red-600">
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-gray-700 font-medium">
                    Email Address
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="admin@cargadoor.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    autoFocus
                    className="h-12 border-gray-200 focus:border-brand-green focus:ring-brand-green/20"
                  />
                </div>
                <div className="space-y-2">
                  <Label
                    htmlFor="password"
                    className="text-gray-700 font-medium"
                  >
                    Password
                  </Label>
                  <Input
                    id="password"
                    type="password"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="h-12 border-gray-200 focus:border-brand-green focus:ring-brand-green/20"
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full h-12 bg-gradient-to-r from-brand-green to-green-600 hover:from-brand-green/90 hover:to-green-600/90 text-white font-medium shadow-soft transition-all duration-200 hover:shadow-card"
                  disabled={loading}
                >
                  {loading ? (
                    <div className="flex items-center space-x-2">
                      <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
                      <span>Signing in...</span>
                    </div>
                  ) : (
                    "Sign In to Dashboard"
                  )}
                </Button>
              </form>

              <div className="text-center">
                <p className="text-xs text-gray-500">
                  Protected by enterprise-grade security
                </p>
              </div>
            </CardContent>
          </Card>

          <p className="mt-6 text-center text-xs text-gray-500">
            © 2024 Cargadoor. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  );
}
