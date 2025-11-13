import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { Input } from "@/components/ui/input";
import {
  Search,
  Plus,
  Filter,
  Download,
  Package,
  Truck,
  MapPin,
  Star,
  Eye,
} from "lucide-react";

interface DeliveryService {
  id: string;
  orderId: string;
  customer: string;
  driver: string;
  type: "document" | "normal" | "express";
  status: "pending" | "picked-up" | "in-transit" | "delivered" | "cancelled";
  pickup: string;
  destination: string;
  estimatedTime: string;
  actualTime?: string;
  rating?: number;
  price: number;
  createdAt: string;
}

const sampleServices: DeliveryService[] = [
  {
    id: "DEL-001",
    orderId: "ORD-2024-001",
    customer: "John Smith",
    driver: "Mike Johnson",
    type: "document",
    status: "delivered",
    pickup: "123 Main St, Downtown",
    destination: "456 Oak Ave, Uptown",
    estimatedTime: "45 min",
    actualTime: "42 min",
    rating: 4.8,
    price: 15.99,
    createdAt: "2024-01-15T10:30:00Z",
  },
  {
    id: "DEL-002",
    orderId: "ORD-2024-002",
    customer: "Sarah Wilson",
    driver: "Carlos Rodriguez",
    type: "normal",
    status: "in-transit",
    pickup: "789 Pine St, Central",
    destination: "321 Elm Dr, Suburbs",
    estimatedTime: "90 min",
    rating: undefined,
    price: 24.5,
    createdAt: "2024-01-15T14:15:00Z",
  },
  {
    id: "DEL-003",
    orderId: "ORD-2024-003",
    customer: "Emily Chen",
    driver: "David Brown",
    type: "express",
    status: "picked-up",
    pickup: "555 Broadway, West Side",
    destination: "888 Park Ave, East Side",
    estimatedTime: "30 min",
    rating: undefined,
    price: 32.0,
    createdAt: "2024-01-15T16:45:00Z",
  },
  {
    id: "DEL-004",
    orderId: "ORD-2024-004",
    customer: "Robert Taylor",
    driver: "Lisa Martinez",
    type: "document",
    status: "pending",
    pickup: "222 First Ave, North",
    destination: "777 Second St, South",
    estimatedTime: "60 min",
    rating: undefined,
    price: 18.75,
    createdAt: "2024-01-15T18:20:00Z",
  },
  {
    id: "DEL-005",
    orderId: "ORD-2024-005",
    customer: "Maria Garcia",
    driver: "Kevin Lee",
    type: "normal",
    status: "cancelled",
    pickup: "999 Third Blvd, Center",
    destination: "111 Fourth Way, Edge",
    estimatedTime: "75 min",
    rating: undefined,
    price: 21.25,
    createdAt: "2024-01-15T09:00:00Z",
  },
];

function getTypeVariant(type: string) {
  switch (type) {
    case "express":
      return "destructive";
    case "document":
      return "default";
    case "normal":
      return "secondary";
    default:
      return "outline";
  }
}

function getStatusVariant(status: string) {
  switch (status) {
    case "delivered":
      return "default";
    case "in-transit":
      return "secondary";
    case "picked-up":
      return "outline";
    case "pending":
      return "secondary";
    case "cancelled":
      return "destructive";
    default:
      return "outline";
  }
}

function getTypeIcon(type: string) {
  switch (type) {
    case "express":
      return <Truck className="h-4 w-4" />;
    case "document":
      return <Package className="h-4 w-4" />;
    case "normal":
      return <Package className="h-4 w-4" />;
    default:
      return <Package className="h-4 w-4" />;
  }
}

export default function Services() {
  const stats = [
    { label: "Total Deliveries", value: "2,847", icon: "📦" },
    { label: "Active Orders", value: "156", icon: "🚚" },
    { label: "Completed Today", value: "89", icon: "✅" },
    { label: "Average Rating", value: "4.8⭐", icon: "⭐" },
  ];

  return (
    <div className="space-y-6">
      {/* Compact Header */}
      <div className="flex items-center justify-between">
        <div>
          <Breadcrumb />
          <h1 className="text-3xl font-bold text-gray-800 mt-2">Delivery Services</h1>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
          <Button size="sm">
            <Plus className="h-4 w-4 mr-2" />
            New Order
          </Button>
        </div>
      </div>

      {/* Asymmetric Grid - 12 Column System */}
      <div className="grid grid-cols-12 gap-4">
        {/* Stats - 4 columns each */}
        {stats.map((stat, index) => (
          <div key={index} className="col-span-12 sm:col-span-6 lg:col-span-3">
            <Card className="card-gradient border-0 shadow-card text-center hover:shadow-card-hover transition-all h-full">
              <CardContent className="pt-5 pb-4">
                <div className="text-3xl mb-2">{stat.icon}</div>
                <div className="text-2xl font-bold text-gray-800">{stat.value}</div>
                <div className="text-sm text-gray-600">{stat.label}</div>
              </CardContent>
            </Card>
          </div>
        ))}

        {/* Service Types - 7 columns */}
        <div className="col-span-12 lg:col-span-7">
          <Card className="card-gradient border-0 shadow-card h-full">
            <CardHeader>
              <CardTitle className="text-lg font-semibold text-gray-800">Service Types</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-3 gap-3">
                <div className="text-center p-3 bg-white/50 rounded-lg border border-white/30">
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-2">
                    <Package className="h-5 w-5 text-white" />
                  </div>
                  <h3 className="font-semibold text-gray-800 text-sm mb-1">Document</h3>
                  <div className="text-xl font-bold text-gray-800">64%</div>
                </div>
                <div className="text-center p-3 bg-white/50 rounded-lg border border-white/30">
                  <div className="w-10 h-10 bg-gradient-to-br from-brand-green to-green-600 rounded-full flex items-center justify-center mx-auto mb-2">
                    <Package className="h-5 w-5 text-white" />
                  </div>
                  <h3 className="font-semibold text-gray-800 text-sm mb-1">Normal</h3>
                  <div className="text-xl font-bold text-gray-800">28%</div>
                </div>
                <div className="text-center p-3 bg-white/50 rounded-lg border border-white/30">
                  <div className="w-10 h-10 bg-gradient-to-br from-brand-orange to-orange-600 rounded-full flex items-center justify-center mx-auto mb-2">
                    <Truck className="h-5 w-5 text-white" />
                  </div>
                  <h3 className="font-semibold text-gray-800 text-sm mb-1">Express</h3>
                  <div className="text-xl font-bold text-gray-800">8%</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Search & Filters - 5 columns */}
        <div className="col-span-12 lg:col-span-5">
          <Card className="card-gradient border-0 shadow-card h-full">
            <CardContent className="pt-6">
              <div className="space-y-3">
                <div className="relative">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="Search orders..."
                    className="pl-10 bg-white/70 border-white/30 focus:bg-white"
                  />
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" className="flex-1">
                    <Filter className="h-4 w-4 mr-1" />
                    Filter
                  </Button>
                  <Button variant="outline" size="sm" className="flex-1">Type</Button>
                  <Button variant="outline" size="sm" className="flex-1">Status</Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Orders List - Full width */}
        <div className="col-span-12">
          <Card className="card-gradient border-0 shadow-card">
            <CardHeader>
              <CardTitle className="text-lg font-semibold text-gray-800">Recent Orders</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {sampleServices.map((service) => (
                  <div
                    key={service.id}
                    className="p-3 bg-white/60 rounded-lg border border-white/30 hover:bg-white/80 transition-all"
                  >
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                      <div className="flex items-start gap-3 flex-1">
                        <div className="w-10 h-10 bg-gradient-to-br from-brand-green to-green-600 rounded-full flex items-center justify-center text-white flex-shrink-0">
                          {getTypeIcon(service.type)}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1 flex-wrap">
                            <h3 className="font-semibold text-sm text-gray-800">{service.orderId}</h3>
                            <Badge variant={getTypeVariant(service.type)} className="text-xs">{service.type}</Badge>
                            <Badge variant={getStatusVariant(service.status)} className="text-xs">{service.status}</Badge>
                          </div>
                          <div className="text-xs text-gray-600 space-y-1">
                            <div>{service.customer} → {service.driver}</div>
                            <div className="flex items-center gap-1">
                              <MapPin className="h-3 w-3" />
                              {service.pickup}
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-4 text-xs">
                        <div className="text-center">
                          <div className="font-semibold text-gray-800">{service.actualTime || service.estimatedTime}</div>
                          <div className="text-gray-500">Time</div>
                        </div>
                        <div className="text-center">
                          <div className="font-semibold text-gray-800">${service.price}</div>
                          <div className="text-gray-500">Price</div>
                        </div>
                        {service.rating && (
                          <div className="text-center">
                            <div className="font-semibold text-gray-800 flex items-center gap-1">
                              {service.rating} <Star className="h-3 w-3 text-yellow-500 fill-current" />
                            </div>
                          </div>
                        )}
                        <Button variant="outline" size="sm" className="h-8 w-8 p-0">
                          <Eye className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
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
