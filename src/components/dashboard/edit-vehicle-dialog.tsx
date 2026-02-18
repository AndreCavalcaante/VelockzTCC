"use client";

import { useFormStatus } from "react-dom";
import { useActionState, useEffect, useState } from "react";
import { updateVehicle } from "@/lib/actions/vehicle"; // Assuming you have this action
import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";
import { Vehicle } from "@prisma/client";

function SubmitButton() {
    const { pending } = useFormStatus();

    return (
        <Button type="submit" disabled={pending}>
            {pending ? "Saving..." : "Save Changes"}
        </Button>
    );
}

interface EditVehicleDialogProps {
    vehicle: Vehicle;
    open: boolean;
    onOpenChange: (open: boolean) => void;
}

const initialState = {
    message: "",
    errors: {},
};

export function EditVehicleDialog({ vehicle, open, onOpenChange }: EditVehicleDialogProps) {
    const updateVehicleWithId = updateVehicle.bind(null, vehicle.id);
    const [state, formAction] = useActionState(updateVehicleWithId, initialState);

    useEffect(() => {
        if (state.message === "Vehicle updated successfully.") {
            toast.success(state.message);
            onOpenChange(false);
        } else if (state.message) {
            toast.error(state.message);
        }
    }, [state, onOpenChange]);

    // Format date for inputs (YYYY-MM-DD)
    const formatDate = (date: Date | null) => {
        if (!date) return "";
        return new Date(date).toISOString().split('T')[0];
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[500px]">
                <DialogHeader>
                    <DialogTitle>Edit Vehicle</DialogTitle>
                    <DialogDescription>
                        Update the vehicle details below.
                    </DialogDescription>
                </DialogHeader>
                <form action={formAction}>
                    <div className="grid gap-4 py-4">
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="name" className="text-right">
                                Name
                            </Label>
                            <div className="col-span-3">
                                <Input
                                    id="name"
                                    name="name"
                                    defaultValue={vehicle.name}
                                    className="col-span-3"
                                    required
                                />
                                {state.errors?.name && (
                                    <p className="text-sm text-red-500 mt-1">{state.errors.name[0]}</p>
                                )}
                            </div>
                        </div>
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="licensePlate" className="text-right">
                                Plate
                            </Label>
                            <div className="col-span-3">
                                <Input
                                    id="licensePlate"
                                    name="licensePlate"
                                    defaultValue={vehicle.licensePlate}
                                    className="col-span-3"
                                    required
                                />
                                {state.errors?.licensePlate && (
                                    <p className="text-sm text-red-500 mt-1">{state.errors.licensePlate[0]}</p>
                                )}
                            </div>
                        </div>

                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="make" className="text-right">
                                Make
                            </Label>
                            <div className="col-span-3">
                                <Input
                                    id="make"
                                    name="make"
                                    defaultValue={vehicle.make}
                                    className="col-span-3"
                                    required
                                />
                                {state.errors?.make && (
                                    <p className="text-sm text-red-500 mt-1">{state.errors.make[0]}</p>
                                )}
                            </div>
                        </div>

                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="model" className="text-right">
                                Model
                            </Label>
                            <div className="col-span-3">
                                <Input
                                    id="model"
                                    name="model"
                                    defaultValue={vehicle.model}
                                    className="col-span-3"
                                    required
                                />
                                {state.errors?.model && (
                                    <p className="text-sm text-red-500 mt-1">{state.errors.model[0]}</p>
                                )}
                            </div>
                        </div>

                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="year" className="text-right">
                                Year
                            </Label>
                            <div className="col-span-3">
                                <Input
                                    id="year"
                                    name="year"
                                    type="number"
                                    defaultValue={vehicle.year}
                                    className="col-span-3"
                                    required
                                />
                                {state.errors?.year && (
                                    <p className="text-sm text-red-500 mt-1">{state.errors.year[0]}</p>
                                )}
                            </div>
                        </div>

                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="fuelType" className="text-right">
                                Fuel
                            </Label>
                            <div className="col-span-3">
                                <Select name="fuelType" required defaultValue={vehicle.fuelType}>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select fuel type" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="GASOLINE">Gasoline</SelectItem>
                                        <SelectItem value="DIESEL">Diesel</SelectItem>
                                        <SelectItem value="ETHANOL">Ethanol</SelectItem>
                                        <SelectItem value="ELECTRIC">Electric</SelectItem>
                                        <SelectItem value="HYBRID">Hybrid</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>

                        <div className="grid grid-cols-4 items-center gap-4 border-t pt-4 mt-2">
                            <Label className="col-span-4 font-semibold">Rental Information (Optional)</Label>
                        </div>

                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="rentalCost" className="text-right">
                                Cost ($)
                            </Label>
                            <Input
                                id="rentalCost"
                                name="rentalCost"
                                type="number"
                                placeholder="0.00"
                                defaultValue={vehicle.rentalCost || 0}
                                className="col-span-3"
                            />
                        </div>

                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="rentalStartDate" className="text-right">
                                Start Date
                            </Label>
                            <Input
                                id="rentalStartDate"
                                name="rentalStartDate"
                                type="date"
                                defaultValue={formatDate(vehicle.rentalStartDate)}
                                className="col-span-3"
                            />
                        </div>

                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="rentalEndDate" className="text-right">
                                End Date
                            </Label>
                            <Input
                                id="rentalEndDate"
                                name="rentalEndDate"
                                type="date"
                                defaultValue={formatDate(vehicle.rentalEndDate)}
                                className="col-span-3"
                            />
                        </div>

                    </div>
                    <DialogFooter>
                        <SubmitButton />
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
