"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Car, Fuel, Calendar, Edit, Edit2 } from "lucide-react";
import { Vehicle } from "@prisma/client";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { EditVehicleDialog } from "./edit-vehicle-dialog";

interface VehicleCardProps {
    vehicle: Vehicle;
}

export function VehicleCard({ vehicle }: VehicleCardProps) {
    const [isEditOpen, setIsEditOpen] = useState(false);

    return (
        <>
            <Card className="hover:shadow-md transition-shadow relative group">
                <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 text-slate-500 hover:text-indigo-600"
                        onClick={() => setIsEditOpen(true)}
                    >
                        <Edit2 className="h-4 w-4" />
                        <span className="sr-only">Edit</span>
                    </Button>
                </div>

                <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle className="text-lg font-semibold text-slate-900 grid gap-1">
                        <span>{vehicle.name}</span>
                        <span className="text-xs font-normal text-slate-500 bg-slate-100 px-2 py-1 rounded inline-block w-fit">
                            {vehicle.licensePlate}
                        </span>
                    </CardTitle>
                    <div className="h-8 w-8 rounded-full bg-indigo-100 flex items-center justify-center">
                        <Car className="h-4 w-4 text-indigo-600" />
                    </div>
                </CardHeader>
                <CardContent>
                    <div className="grid gap-2 text-sm text-slate-600">
                        <div className="flex items-center gap-2">
                            <span className="font-medium text-slate-900">{vehicle.make}</span>
                            <span>{vehicle.model} ({vehicle.year})</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Fuel className="h-3 w-3" />
                            <span className="capitalize">{vehicle.fuelType.toLowerCase()}</span>
                        </div>
                        {vehicle.rentalCost && vehicle.rentalCost > 0 ? (
                            <div className="flex items-center gap-2 text-indigo-600 font-medium mt-1">
                                <Calendar className="h-3 w-3" />
                                <span>Rental: ${vehicle.rentalCost}/mo</span>
                            </div>
                        ) : (
                            <div className="h-6"></div> // Spacer
                        )}
                    </div>
                </CardContent>
            </Card>

            <EditVehicleDialog
                vehicle={vehicle}
                open={isEditOpen}
                onOpenChange={setIsEditOpen}
            />
        </>
    );
}
