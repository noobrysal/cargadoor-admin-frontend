import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import {
  Settings as SettingsIcon,
  Save,
  User,
  Bell,
  Shield,
  Database,
  Globe,
  Palette,
  Key,
  Mail,
} from "lucide-react";

export default function Settings() {
  const settingsCategories = [
    {
      id: "profile",
      title: "Profile Settings",
      icon: User,
      color: "bg-gradient-to-br from-blue-500 to-blue-600",
      description: "Manage your account information and preferences",
    },
    {
      id: "notifications",
      title: "Notifications",
      icon: Bell,
      color: "bg-gradient-to-br from-brand-orange to-orange-600",
      description: "Configure notification preferences and alerts",
    },
    {
      id: "security",
      title: "Security",
      icon: Shield,
      color: "bg-gradient-to-br from-red-500 to-red-600",
      description: "Manage security settings and access controls",
    },
    {
      id: "system",
      title: "System",
      icon: Database,
      color: "bg-gradient-to-br from-purple-500 to-purple-600",
      description: "System configuration and maintenance",
    },
    {
      id: "appearance",
      title: "Appearance",
      icon: Palette,
      color: "bg-gradient-to-br from-brand-green to-green-600",
      description: "Customize the look and feel of the dashboard",
    },
    {
      id: "integrations",
      title: "Integrations",
      icon: Globe,
      color: "bg-gradient-to-br from-indigo-500 to-indigo-600",
      description: "Connect with third-party services and APIs",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header Row - Split Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Left: Title & Breadcrumb */}
        <div className="lg:col-span-3 space-y-2">
          <Breadcrumb />
          <h1 className="text-4xl font-bold text-gray-800">Settings</h1>
          <p className="text-lg text-gray-600">
            Configure your account, system preferences, and application settings.
          </p>
        </div>
        
        {/* Right: Action Buttons Stacked */}
        <div className="flex flex-col gap-3">
          <Button size="sm" className="w-full">
            <Save className="h-4 w-4 mr-2" />
            Save All
          </Button>
          <Button variant="outline" size="sm" className="w-full">
            Reset to Defaults
          </Button>
        </div>
      </div>

      {/* Settings Categories - 3 Column Grid */}
      <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {settingsCategories.map((category) => (
          <Card
            key={category.id}
            className="card-gradient border-0 shadow-card hover:shadow-card-hover transition-all duration-300 group cursor-pointer"
          >
            <CardContent className="pt-6">
              <div className="flex items-center gap-3 mb-3">
                <div
                  className={`p-3 rounded-xl ${category.color} shadow-soft group-hover:scale-110 transition-transform duration-300`}
                >
                  <category.icon className="h-5 w-5 text-white" />
                </div>
                <h3 className="font-semibold text-gray-800 group-hover:text-brand-green transition-colors">
                  {category.title}
                </h3>
              </div>
              <p className="text-xs text-gray-600 leading-relaxed mb-3">
                {category.description}
              </p>
              <Button variant="outline" size="sm" className="w-full">
                Configure
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Main Settings - 2 Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Quick Settings */}
        <Card className="card-gradient border-0 shadow-card">
        <CardHeader>
          <CardTitle className="text-xl font-semibold text-gray-800 flex items-center gap-3">
            <SettingsIcon className="h-5 w-5 text-brand-green" />
            Quick Settings
          </CardTitle>
        </CardHeader>
        <CardContent>
            <div className="grid gap-6 md:grid-cols-2">
              {/* Profile Section */}
              <div className="space-y-4">
                <h3 className="font-semibold text-gray-800 flex items-center gap-2">
                  <User className="h-4 w-4" />
                  Profile Information
                </h3>
                <div className="space-y-3">
                  <div>
                    <Label
                      htmlFor="name"
                      className="text-sm font-medium text-gray-700"
                    >
                      Full Name
                    </Label>
                    <Input
                      id="name"
                      placeholder="John Doe"
                      className="mt-1 bg-white/70 border-white/30 focus:bg-white"
                    />
                  </div>
                  <div>
                    <Label
                      htmlFor="email"
                      className="text-sm font-medium text-gray-700"
                    >
                      Email
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="john@example.com"
                      className="mt-1 bg-white/70 border-white/30 focus:bg-white"
                    />
                  </div>
                  <div>
                    <Label
                      htmlFor="role"
                      className="text-sm font-medium text-gray-700"
                    >
                      Role
                    </Label>
                    <div className="mt-1">
                      <Badge variant="default">Administrator</Badge>
                    </div>
                  </div>
                </div>
              </div>

              {/* Security Section */}
              <div className="space-y-4">
                <h3 className="font-semibold text-gray-800 flex items-center gap-2">
                  <Shield className="h-4 w-4" />
                  Security Settings
                </h3>
                <div className="space-y-3">
                  <div>
                    <Label
                      htmlFor="password"
                      className="text-sm font-medium text-gray-700"
                    >
                      Change Password
                    </Label>
                    <Input
                      id="password"
                      type="password"
                      placeholder="••••••••"
                      className="mt-1 bg-white/70 border-white/30 focus:bg-white"
                    />
                  </div>
                  <div>
                    <Label
                      htmlFor="confirm-password"
                      className="text-sm font-medium text-gray-700"
                    >
                      Confirm Password
                    </Label>
                    <Input
                      id="confirm-password"
                      type="password"
                      placeholder="••••••••"
                      className="mt-1 bg-white/70 border-white/30 focus:bg-white"
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-700">
                      Two-Factor Authentication
                    </span>
                    <Badge variant="secondary">Enabled</Badge>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-gray-200/50">
              <div className="flex justify-end gap-3">
                <Button variant="outline">Cancel</Button>
                <Button>Save Changes</Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* System Status */}
        <Card className="card-gradient border-0 shadow-card">
          <CardHeader>
            <CardTitle className="text-xl font-semibold text-gray-800 flex items-center gap-3">
              <Database className="h-5 w-5 text-brand-green" />
              System Status
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              <div className="p-4 bg-white/50 rounded-xl border border-white/30 text-center">
                <div className="text-2xl font-bold text-gray-800">99.9%</div>
                <div className="text-sm text-gray-600">Uptime</div>
                <Badge variant="default" className="mt-2">
                  Excellent
                </Badge>
              </div>
              <div className="p-4 bg-white/50 rounded-xl border border-white/30 text-center">
                <div className="text-2xl font-bold text-gray-800">1.2GB</div>
                <div className="text-sm text-gray-600">Storage Used</div>
                <Badge variant="secondary" className="mt-2">
                  Normal
                </Badge>
              </div>
              <div className="p-4 bg-white/50 rounded-xl border border-white/30 text-center">
                <div className="text-2xl font-bold text-gray-800">2.4s</div>
                <div className="text-sm text-gray-600">Avg Response</div>
                <Badge variant="default" className="mt-2">
                  Fast
                </Badge>
              </div>
              <div className="p-4 bg-white/50 rounded-xl border border-white/30 text-center">
                <div className="text-2xl font-bold text-gray-800">89</div>
                <div className="text-sm text-gray-600">Active Users</div>
                <Badge variant="default" className="mt-2">
                  Online
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Application Settings - Full Width */}
      <Card className="card-gradient border-0 shadow-card">
        <CardHeader>
            <CardTitle className="text-xl font-semibold text-gray-800 flex items-center gap-3">
              <Palette className="h-5 w-5 text-brand-green" />
              Application Preferences
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-6 md:grid-cols-2">
              {/* Appearance Settings */}
              <div className="space-y-4">
                <h3 className="font-semibold text-gray-800">Appearance</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-700">Theme</span>
                    <Badge variant="outline">Light Mode</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-700">Language</span>
                    <Badge variant="outline">English (US)</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-700">Timezone</span>
                    <Badge variant="outline">UTC-5</Badge>
                  </div>
                </div>
              </div>

              {/* Notification Settings */}
              <div className="space-y-4">
                <h3 className="font-semibold text-gray-800 flex items-center gap-2">
                  <Bell className="h-4 w-4" />
                  Notifications
                </h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-700">
                      Email Notifications
                    </span>
                    <Badge variant="default">Enabled</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-700">
                      Push Notifications
                    </span>
                    <Badge variant="default">Enabled</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-700">SMS Alerts</span>
                    <Badge variant="secondary">Disabled</Badge>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-gray-200/50">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Key className="h-5 w-5 text-gray-600" />
                  <span className="text-sm text-gray-700">API Access</span>
                </div>
                <div className="flex items-center gap-3">
                  <Badge variant="default">Active</Badge>
                  <Button variant="outline" size="sm">
                    Manage Keys
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

      {/* Contact & Support - Full Width Banner */}
      <Card className="border-0 bg-gradient-to-r from-brand-green via-brand-green to-green-500 text-white shadow-card">
        <CardHeader className="pb-4">
            <CardTitle className="text-2xl font-bold text-white flex items-center justify-center gap-3">
              <Mail className="h-6 w-6" />
              Need Help?
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-green-100 mb-6 text-center leading-relaxed">
              If you need assistance with settings or have questions about your
              account, our support team is here to help.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl mx-auto">
              <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4 border border-white/20 text-center">
                <div className="text-green-100 text-sm mb-1">Documentation</div>
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full bg-white/10 border-white/30 text-white hover:bg-white/20"
                >
                  View Docs
                </Button>
              </div>
              <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4 border border-white/20 text-center">
                <div className="text-green-100 text-sm mb-1">
                  Contact Support
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full bg-white/10 border-white/30 text-white hover:bg-white/20"
                >
                  Get Help
                </Button>
              </div>
              <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4 border border-white/20 text-center">
                <div className="text-green-100 text-sm mb-1">Community</div>
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full bg-white/10 border-white/30 text-white hover:bg-white/20"
                >
                  Join Forum
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
    </div>
  );
}
