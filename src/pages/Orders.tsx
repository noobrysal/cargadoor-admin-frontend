import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Breadcrumb } from "@/components/ui/breadcrumb";

export default function Orders() {
  return (
    <div className="space-y-8">
      {/* Breadcrumb Navigation */}
      <Breadcrumb />

      {/* Page Header */}
      <div className="space-y-3">
        <h1 className="text-4xl font-bold text-gray-800">Orders</h1>
        <p className="text-lg text-gray-600">
          View and manage all order requests and deliveries.
        </p>
      </div>

      <Card className="card-gradient border-0 shadow-card">
        <CardHeader>
          <CardTitle className="text-xl font-semibold text-gray-800">
            Orders Management
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            Orders management page - Coming soon
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
