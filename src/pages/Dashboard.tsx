import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import {
  Users,
  Package,
  DollarSign,
  TrendingUp,
  Clock,
  MapPin,
  Star,
  BarChart3,
  Calendar,
} from "lucide-react";
import { Link } from "react-router-dom";

interface StatCardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  iconColor: string;
  bgGradient: string;
  change?: string;
  changeType?: "positive" | "negative";
  href?: string;
}

function StatCard({
  title,
  value,
  icon,
  iconColor,
  bgGradient,
  change,
  changeType,
  href,
}: StatCardProps) {
  const content = (
    <Card className="card-gradient border-0 shadow-card hover:shadow-card-hover transition-all duration-300 group h-full">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-gray-600 group-hover:text-gray-800 transition-colors">
          {title}
        </CardTitle>
        <div
          className={`p-2 rounded-xl ${bgGradient} shadow-soft group-hover:scale-110 transition-transform duration-300`}
        >
          <div className={iconColor}>{icon}</div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="text-3xl font-bold text-gray-800 mb-1">{value}</div>
        {change && (
          <div
            className={`text-sm flex items-center ${
              changeType === "positive" ? "text-brand-green" : "text-red-500"
            }`}
          >
            <TrendingUp
              className={`h-3 w-3 mr-1 ${
                changeType === "negative" ? "rotate-180" : ""
              }`}
            />
            {change} from last month
          </div>
        )}
        {href && (
          <div className="mt-2 text-xs text-brand-green font-medium opacity-0 group-hover:opacity-100 transition-opacity">
            View details →
          </div>
        )}
      </CardContent>
    </Card>
  );

  if (href) {
    return (
      <Link to={href} className="block">
        {content}
      </Link>
    );
  }

  return content;
}

function QuickStatsCard({
  title,
  stats,
}: {
  title: string;
  stats: Array<{ label: string; value: string }>;
}) {
  return (
    <Card className="card-gradient border-0 shadow-card h-full">
      <CardHeader>
        <CardTitle className="text-lg font-semibold text-gray-800">
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {stats.map((stat, index) => (
            <div key={index} className="flex items-center justify-between">
              <span className="text-sm text-gray-600">{stat.label}</span>
              <span className="font-semibold text-gray-800">{stat.value}</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

export default function Dashboard() {
  const stats = [
    {
      title: "Total Drivers",
      value: "1,234",
      icon: <Users className="h-5 w-5" />,
      iconColor: "text-white",
      bgGradient: "bg-gradient-to-br from-blue-500 to-blue-600",
      change: "+12%",
      changeType: "positive" as const,
      href: "/users",
    },
    {
      title: "Active Deliveries",
      value: "172",
      icon: <Package className="h-5 w-5" />,
      iconColor: "text-white",
      bgGradient: "bg-gradient-to-br from-brand-green to-green-600",
      change: "+8%",
      changeType: "positive" as const,
      href: "/services",
    },
    {
      title: "Revenue Today",
      value: "$12,345",
      icon: <DollarSign className="h-5 w-5" />,
      iconColor: "text-white",
      bgGradient: "bg-gradient-to-br from-brand-orange to-orange-600",
      change: "+23%",
      changeType: "positive" as const,
    },
    {
      title: "Customer Rating",
      value: "4.8⭐",
      icon: <Star className="h-5 w-5" />,
      iconColor: "text-white",
      bgGradient: "bg-gradient-to-br from-purple-500 to-purple-600",
      change: "+0.3",
      changeType: "positive" as const,
    },
  ];

  const recentActivity = [
    { label: "New orders today", value: "47" },
    { label: "Completed deliveries", value: "156" },
    { label: "Average delivery time", value: "2.4 hrs" },
    { label: "Active drivers", value: "89" },
  ];

  const deliveryStats = [
    { label: "Document delivery", value: "64%" },
    { label: "Normal delivery", value: "36%" },
    { label: "Express delivery", value: "8%" },
    { label: "Pending pickups", value: "23" },
  ];

  return (
    <div className="space-y-6">
      {/* Compact Header */}
      <div className="flex items-center justify-between">
        <div>
          <Breadcrumb />
          <h1 className="text-3xl font-bold text-gray-800 mt-2">Dashboard</h1>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Calendar className="h-4 w-4 mr-2" />
            This Month
          </Button>
          <Button variant="outline" size="sm">
            <BarChart3 className="h-4 w-4 mr-2" />
            Reports
          </Button>
        </div>
      </div>

      {/* Asymmetric Grid Layout - 12 Column System */}
      <div className="grid grid-cols-12 gap-4">
        {/* Top Row - 4 Stats Cards */}
        {stats.map((stat) => (
          <div key={stat.title} className="col-span-12 sm:col-span-6 lg:col-span-3">
            <StatCard {...stat} />
          </div>
        ))}

        {/* Second Row - Asymmetric 8-4 split */}
        <div className="col-span-12 lg:col-span-8">
          <Card className="border-0 bg-gradient-to-r from-brand-green to-green-600 text-white shadow-card h-full">
            <CardHeader>
              <CardTitle className="text-xl font-bold text-white">
                Welcome to Cargadoor
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-3 gap-3">
                <div className="bg-white/20 backdrop-blur-sm rounded-lg p-3 border border-white/20">
                  <div className="text-green-100 text-xs mb-1">Orders</div>
                  <div className="text-2xl font-bold">2,847</div>
                </div>
                <div className="bg-white/20 backdrop-blur-sm rounded-lg p-3 border border-white/20">
                  <div className="text-green-100 text-xs mb-1">Success</div>
                  <div className="text-2xl font-bold">97.8%</div>
                </div>
                <div className="bg-white/20 backdrop-blur-sm rounded-lg p-3 border border-white/20">
                  <div className="text-green-100 text-xs mb-1">Rating</div>
                  <div className="text-2xl font-bold">4.8/5</div>
                </div>
              </div>
              <div className="flex gap-2 mt-4">
                <Button variant="outline" size="sm" className="bg-white/10 border-white/30 text-white hover:bg-white/20" asChild>
                  <Link to="/users"><Users className="h-4 w-4 mr-2" />Users</Link>
                </Button>
                <Button variant="outline" size="sm" className="bg-white/10 border-white/30 text-white hover:bg-white/20" asChild>
                  <Link to="/services"><Package className="h-4 w-4 mr-2" />Services</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="col-span-12 lg:col-span-4">
          <QuickStatsCard title="Delivery Breakdown" stats={deliveryStats} />
        </div>

        {/* Third Row - 5-7 split */}
        <div className="col-span-12 lg:col-span-5">
          <Card className="card-gradient border-0 shadow-card h-full">
            <CardHeader>
              <CardTitle className="text-lg font-semibold text-gray-800 flex items-center">
                <Clock className="h-5 w-5 mr-2 text-brand-green" />
                Recent Deliveries
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {[
                  { id: "#DEL-001", location: "Downtown", status: "Delivered", time: "2 min ago" },
                  { id: "#DEL-002", location: "Uptown", status: "In Transit", time: "15 min ago" },
                  { id: "#DEL-003", location: "Suburbs", status: "Picked Up", time: "32 min ago" },
                ].map((delivery) => (
                  <div
                    key={delivery.id}
                    className="flex items-center justify-between p-2 bg-white/50 rounded-lg border border-white/30 hover:bg-white/70 transition-colors"
                  >
                    <div>
                      <div className="font-medium text-sm text-gray-800">{delivery.id}</div>
                      <div className="text-xs text-gray-600 flex items-center">
                        <MapPin className="h-3 w-3 mr-1" />
                        {delivery.location}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className={`text-xs px-2 py-1 rounded-full font-medium ${
                        delivery.status === "Delivered" ? "bg-brand-green/20 text-brand-green" :
                        delivery.status === "In Transit" ? "bg-brand-orange/20 text-brand-orange" :
                        "bg-blue-100 text-blue-600"
                      }`}>
                        {delivery.status}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <Button variant="outline" size="sm" className="w-full mt-3" asChild>
                <Link to="/services">View All</Link>
              </Button>
            </CardContent>
          </Card>
        </div>

        <div className="col-span-12 lg:col-span-7">
          <Card className="card-gradient border-0 shadow-card h-full">
            <CardHeader>
              <CardTitle className="text-lg font-semibold text-gray-800">Today's Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                {recentActivity.map((stat, index) => (
                  <div key={index} className="text-center p-3 bg-white/50 rounded-lg border border-white/30">
                    <div className="text-xl font-bold text-gray-800">{stat.value}</div>
                    <div className="text-xs text-gray-600 mt-1">{stat.label}</div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
