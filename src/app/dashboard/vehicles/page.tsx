import { AddVehicleDialog } from "@/components/dashboard/add-vehicle-dialog";
import { VehicleCard } from "@/components/dashboard/vehicle-card";
import { prisma } from "@/lib/prisma";
import { Car } from "lucide-react";

export default async function VehiclesPage() {
    // TODO: Replace with real auth orgId
    const mockOrgId = "org_demo_123";

    const vehicles = await prisma.vehicle.findMany({
        where: { organizationId: mockOrgId },
        orderBy: { createdAt: 'desc' }
    });

    return (
        <div className="p-4 md:p-8">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold text-slate-900">Vehicles</h1>
                <AddVehicleDialog />
            </div>

            {vehicles.length === 0 ? (
                <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200 text-center text-slate-500 py-12">
                    <Car className="h-12 w-12 mx-auto mb-4 text-slate-300" />
                    <p className="text-lg font-medium">No vehicles found</p>
                    <p className="text-sm">Add your first vehicle to get started.</p>
                </div>
            ) : (
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {vehicles.map((vehicle) => (
                        <VehicleCard key={vehicle.id} vehicle={vehicle} />
                    ))}
                </div>
            )}
        </div>
    );
}
