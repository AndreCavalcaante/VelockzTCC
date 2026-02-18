import { CostSummaryCard } from "@/components/dashboard/cost-summary-card";
import { prisma } from "@/lib/prisma";
import { Car, Fuel, Wrench, Calendar } from "lucide-react";
import { Vehicle } from "@prisma/client";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";

// We need a client component for Recharts to avoid SSR issues
import { DashboardCharts } from "@/components/dashboard/dashboard-charts";

export default async function DashboardPage() {
    const mockOrgId = "org_demo_123";

    // Fetch Summary Data
    const vehicles = await prisma.vehicle.findMany({
        where: { organizationId: mockOrgId },
        orderBy: { createdAt: "desc" },
    });

    const totalVehicles = vehicles.length;

    // Calculate Totals
    const totalRentalCost = vehicles.reduce((sum, v) => sum + (v.rentalCost || 0), 0);

    // Mock Fuel/Maintenance for now (until those features are live)
    const totalFuelCost = 1250.00; // Placeholder
    const totalMaintenanceCost = 350.00; // Placeholder

    const activeVehicles = vehicles.filter((v) => v.status === "ACTIVE").length;

    return (
        <div className="p-4 md:p-8 bg-slate-50 min-h-screen space-y-8">
            <div>
                <h1 className="text-3xl font-bold text-slate-900">Dashboard</h1>
                <p className="text-slate-500">Overview of your fleet's performance.</p>
            </div>

            {/* KPI Cards */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <CostSummaryCard
                    title="Total Rental Cost"
                    amount={totalRentalCost}
                    trend="up"
                    percentage={2.5}
                    icon={Calendar}
                />
                <CostSummaryCard
                    title="Total Fuel Cost"
                    amount={totalFuelCost}
                    trend="down"
                    percentage={4.5}
                    icon={Fuel}
                />
                <CostSummaryCard
                    title="Maintenance Cost"
                    amount={totalMaintenanceCost}
                    trend="up"
                    percentage={12.3}
                    icon={Wrench}
                />
                <CostSummaryCard
                    title="Active Vehicles"
                    amount={activeVehicles}
                    trend="neutral"
                    percentage={0}
                    icon={Car}
                />
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
                {/* Charts Section */}
                <Card className="col-span-4">
                    <CardHeader>
                        <CardTitle>Monthly Expenses</CardTitle>
                        <CardDescription>
                            Rental vs. Fuel costs over the last 6 months.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="pl-2">
                        <DashboardCharts />
                    </CardContent>
                </Card>

                {/* Recent Vehicles */}
                <Card className="col-span-3">
                    <CardHeader>
                        <CardTitle>Recent Vehicles</CardTitle>
                        <CardDescription>
                            Latest additions to your fleet.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-8">
                            {vehicles.slice(0, 5).map((vehicle) => (
                                <div key={vehicle.id} className="flex items-center">
                                    <div className="h-9 w-9 rounded-full bg-slate-100 flex items-center justify-center">
                                        <Car className="h-4 w-4 text-indigo-600" />
                                    </div>
                                    <div className="ml-4 space-y-1">
                                        <p className="text-sm font-medium leading-none">{vehicle.name}</p>
                                        <p className="text-sm text-muted-foreground">
                                            {vehicle.make} {vehicle.model}
                                        </p>
                                    </div>
                                    <div className="ml-auto font-medium">
                                        {vehicle.rentalCost ? `+$${vehicle.rentalCost}` : "$0.00"}
                                    </div>
                                </div>
                            ))}
                            {vehicles.length === 0 && (
                                <p className="text-sm text-slate-500 text-center py-4">
                                    No vehicles found.
                                </p>
                            )}
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
