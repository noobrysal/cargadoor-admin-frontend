import { useState } from "react";
import { Outlet, useNavigate, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import {
  LayoutDashboard,
  Users,
  Package,
  Settings,
  LogOut,
  Menu,
  Truck,
} from "lucide-react";

export default function MainLayout() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    { text: "Dashboard", icon: LayoutDashboard, path: "/" },
    { text: "Users", icon: Users, path: "/users" },
    { text: "Services", icon: Package, path: "/services" },
    { text: "Settings", icon: Settings, path: "/settings" },
  ];

  const handleLogout = () => {
    localStorage.removeItem("authToken");
    navigate("/login");
  };

  const isCurrentPath = (path: string) => {
    if (path === "/") {
      return location.pathname === "/";
    }
    return location.pathname.startsWith(path);
  };

  const Sidebar = () => (
    <div className="flex h-full flex-col sidebar-gradient border-r border-brand-green-200/30">
      {/* Logo Section */}
      <div className="p-6 border-b border-brand-green-200/30">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-brand-green rounded-xl shadow-soft">
            <Truck className="h-6 w-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-800">Cargadoor</h1>
            <p className="text-xs text-brand-green font-medium">Admin Panel</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-2 px-4 py-6">
        {menuItems.map((item) => (
          <Button
            key={item.text}
            variant="ghost"
            className={`w-full justify-start h-12 rounded-xl font-medium transition-all duration-200 ${
              isCurrentPath(item.path)
                ? "bg-brand-green text-white shadow-soft hover:bg-brand-green/90"
                : "text-gray-700 hover:bg-white/60 hover:text-brand-green hover:shadow-soft"
            }`}
            onClick={() => {
              navigate(item.path);
              setOpen(false);
            }}
          >
            <item.icon className="mr-3 h-5 w-5" />
            {item.text}
          </Button>
        ))}
      </nav>

      {/* User Section */}
      <div className="p-4 border-t border-brand-green-200/30">
        <div className="mb-4 p-3 bg-white/60 rounded-xl">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-brand-orange rounded-full flex items-center justify-center">
              <span className="text-white text-sm font-bold">A</span>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-800">Admin User</p>
              <p className="text-xs text-gray-600">admin@cargadoor.com</p>
            </div>
          </div>
        </div>
        <Button
          variant="ghost"
          className="w-full justify-start h-11 rounded-xl text-gray-700 hover:bg-red-50 hover:text-red-600 transition-all duration-200"
          onClick={handleLogout}
        >
          <LogOut className="mr-3 h-4 w-4" />
          Logout
        </Button>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen admin-gradient">
      {/* Desktop Sidebar */}
      <aside className="hidden w-72 md:block">
        <Sidebar />
      </aside>

      <div className="flex flex-1 flex-col">
        {/* Mobile Header */}
        <header className="flex h-16 items-center bg-white/80 backdrop-blur-sm border-b border-brand-green-200/30 px-4 md:hidden">
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="hover:bg-brand-green/10"
              >
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-72 p-0">
              <Sidebar />
            </SheetContent>
          </Sheet>
          <div className="ml-4 flex items-center space-x-3">
            <div className="p-1.5 bg-brand-green rounded-lg">
              <Truck className="h-4 w-4 text-white" />
            </div>
            <h1 className="text-lg font-bold text-gray-800">Cargadoor Admin</h1>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 overflow-auto bg-gradient-to-br from-white/50 via-brand-green-50/30 to-brand-orange-50/20">
          <div className="min-h-full">
            {/* Content Container with proper max-width */}
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 max-w-7xl">
              <Outlet />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
