import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { Input } from "@/components/ui/input";
import {
  Search,
  UserPlus,
  Filter,
  Download,
  MoreHorizontal,
  Phone,
  Mail,
  MapPin,
  Star,
} from "lucide-react";

interface UserData {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: "driver" | "customer" | "admin";
  status: "active" | "inactive" | "pending";
  deliveries: number;
  rating: number;
  joinDate: string;
  location: string;
}

const sampleUsers: UserData[] = [
  {
    id: "USR-001",
    name: "John Smith",
    email: "john.smith@email.com",
    phone: "+1 234-567-8901",
    role: "driver",
    status: "active",
    deliveries: 127,
    rating: 4.8,
    joinDate: "2023-01-15",
    location: "Downtown",
  },
  {
    id: "USR-002",
    name: "Sarah Johnson",
    email: "sarah.j@email.com",
    phone: "+1 234-567-8902",
    role: "customer",
    status: "active",
    deliveries: 23,
    rating: 4.6,
    joinDate: "2023-03-22",
    location: "Uptown",
  },
  {
    id: "USR-003",
    name: "Mike Rodriguez",
    email: "mike.r@email.com",
    phone: "+1 234-567-8903",
    role: "driver",
    status: "pending",
    deliveries: 0,
    rating: 0,
    joinDate: "2024-01-08",
    location: "Suburbs",
  },
  {
    id: "USR-004",
    name: "Emily Chen",
    email: "emily.chen@email.com",
    phone: "+1 234-567-8904",
    role: "admin",
    status: "active",
    deliveries: 0,
    rating: 0,
    joinDate: "2022-11-30",
    location: "Central",
  },
  {
    id: "USR-005",
    name: "David Wilson",
    email: "david.w@email.com",
    phone: "+1 234-567-8905",
    role: "customer",
    status: "inactive",
    deliveries: 8,
    rating: 3.9,
    joinDate: "2023-07-14",
    location: "East Side",
  },
];

function getRoleVariant(role: string) {
  switch (role) {
    case "driver":
      return "default";
    case "customer":
      return "secondary";
    case "admin":
      return "destructive";
    default:
      return "outline";
  }
}

function getStatusVariant(status: string) {
  switch (status) {
    case "active":
      return "default";
    case "pending":
      return "secondary";
    case "inactive":
      return "outline";
    default:
      return "outline";
  }
}
export default function Users() {
  const stats = [
    { label: "Total Users", value: "1,234", icon: "👥" },
    { label: "Active Drivers", value: "89", icon: "🚗" },
    { label: "Total Customers", value: "1,098", icon: "👤" },
    { label: "Pending Reviews", value: "23", icon: "⏳" },
  ];

  return (
    <div className="space-y-6">
      {/* Compact Header */}
      <div className="flex items-center justify-between">
        <div>
          <Breadcrumb />
          <h1 className="text-3xl font-bold text-gray-800 mt-2">User Management</h1>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
          <Button size="sm">
            <UserPlus className="h-4 w-4 mr-2" />
            Add User
          </Button>
        </div>
      </div>

      {/* Asymmetric Grid - 12 Column System */}
      <div className="grid grid-cols-12 gap-4">
        {/* Stats - 3 columns each */}
        {stats.map((stat, index) => (
          <div key={index} className="col-span-12 sm:col-span-6 lg:col-span-3">
            <Card className="card-gradient border-0 shadow-card hover:shadow-card-hover transition-all h-full">
              <CardContent className="pt-5 pb-4">
                <div className="flex items-center justify-between mb-2">
                  <div className="text-3xl">{stat.icon}</div>
                  <div className="text-2xl font-bold text-gray-800">{stat.value}</div>
                </div>
                <div className="text-xs text-gray-600">{stat.label}</div>
              </CardContent>
            </Card>
          </div>
        ))}

        {/* Search & Filters - 12 columns (full width) */}
        <div className="col-span-12">
          <Card className="card-gradient border-0 shadow-card">
            <CardContent className="pt-5 pb-4">
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="Search users by name, email, or phone..."
                    className="pl-10 bg-white/70 border-white/30 focus:bg-white"
                  />
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm">
                    <Filter className="h-4 w-4 mr-2" />
                    Filter
                  </Button>
                  <Button variant="outline" size="sm">Role</Button>
                  <Button variant="outline" size="sm">Status</Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Users List - 12 columns (full width) */}
        <div className="col-span-12">
          <Card className="card-gradient border-0 shadow-card">
            <CardHeader>
              <CardTitle className="text-lg font-semibold text-gray-800">All Users</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {sampleUsers.map((user) => (
                  <div
                    key={user.id}
                    className="p-3 bg-white/60 rounded-lg border border-white/30 hover:bg-white/80 transition-all"
                  >
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                      {/* User Info */}
                      <div className="flex items-start gap-3 flex-1">
                        <div className="w-10 h-10 bg-gradient-to-br from-brand-green to-green-600 rounded-full flex items-center justify-center text-white font-semibold text-sm flex-shrink-0">
                          {user.name.charAt(0)}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1 flex-wrap">
                            <h3 className="font-semibold text-sm text-gray-800">{user.name}</h3>
                            <Badge variant={getRoleVariant(user.role)} className="text-xs">{user.role}</Badge>
                            <Badge variant={getStatusVariant(user.status)} className="text-xs">{user.status}</Badge>
                          </div>
                          <div className="flex flex-wrap gap-3 text-xs text-gray-600">
                            <div className="flex items-center gap-1">
                              <Mail className="h-3 w-3" />
                              {user.email}
                            </div>
                            <div className="flex items-center gap-1">
                              <Phone className="h-3 w-3" />
                              {user.phone}
                            </div>
                            <div className="flex items-center gap-1">
                              <MapPin className="h-3 w-3" />
                              {user.location}
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Stats */}
                      <div className="flex items-center gap-4 text-xs">
                        {user.role === "driver" && (
                          <>
                            <div className="text-center">
                              <div className="font-semibold text-gray-800">{user.deliveries}</div>
                              <div className="text-gray-500">Deliveries</div>
                            </div>
                            <div className="text-center">
                              <div className="font-semibold text-gray-800 flex items-center gap-1">
                                {user.rating > 0 ? user.rating : "N/A"}
                                {user.rating > 0 && <Star className="h-3 w-3 text-yellow-500 fill-current" />}
                              </div>
                              <div className="text-gray-500">Rating</div>
                            </div>
                          </>
                        )}
                        {user.role === "customer" && (
                          <div className="text-center">
                            <div className="font-semibold text-gray-800">{user.deliveries}</div>
                            <div className="text-gray-500">Orders</div>
                          </div>
                        )}
                        <div className="text-center">
                          <div className="font-medium text-gray-800">{user.joinDate}</div>
                          <div className="text-gray-500">Joined</div>
                        </div>
                        <Button variant="outline" size="sm" className="h-8 w-8 p-0">
                          <MoreHorizontal className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Pagination */}
              <div className="mt-4 flex justify-center">
                <div className="flex gap-2">
                  <Button variant="outline" size="sm">Previous</Button>
                  <Button variant="outline" size="sm">1</Button>
                  <Button size="sm">2</Button>
                  <Button variant="outline" size="sm">3</Button>
                  <Button variant="outline" size="sm">Next</Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
