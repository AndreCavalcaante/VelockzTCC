"use client";

import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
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
import { createVehicle } from "@/lib/actions/vehicle";
import { useState } from "react";
import { useFormStatus } from "react-dom";
import { toast } from "sonner"; // If you installed sonner
// If using older toast, import useToast etc.

function SubmitButton() {
    const { pending } = useFormStatus();

    return (
        <Button type="submit" disabled={pending}>
            {pending ? "Creating..." : "Create Vehicle"}
        </Button>
    );
}

export function AddVehicleDialog() {
    const [open, setOpen] = useState(false);

    async function clientAction(formData: FormData) {
        const result = await createVehicle(null, formData);

        if (result?.errors) {
            // Ideally handle specific field errors here
            toast.error(result.message);
        } else if (result?.message) {
            toast.success(result.message);
            setOpen(false);
        }
    }

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button className="bg-indigo-600 hover:bg-indigo-700 text-white">
                    Add Vehicle
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>Add New Vehicle</DialogTitle>
                    <DialogDescription>
                        Enter the details of the vehicle to add to your fleet.
                    </DialogDescription>
                </DialogHeader>
                <form action={clientAction}>
                    <div className="grid gap-4 py-4">
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="name" className="text-right">
                                Name
                            </Label>
                            <Input
                                id="name"
                                name="name"
                                placeholder="Truck #01"
                                className="col-span-3"
                                required
                            />
                        </div>
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="licensePlate" className="text-right">
                                Plate
                            </Label>
                            <Input
                                id="licensePlate"
                                name="licensePlate"
                                placeholder="ABC-1234"
                                className="col-span-3"
                                required
                            />
                        </div>
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="make" className="text-right">
                                Make
                            </Label>
                            <Input
                                id="make"
                                name="make"
                                placeholder="Ford"
                                className="col-span-3"
                                required
                            />
                        </div>
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="model" className="text-right">
                                Model
                            </Label>
                            <Input
                                id="model"
                                name="model"
                                placeholder="F-150"
                                className="col-span-3"
                                required
                            />
                        </div>
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="year" className="text-right">
                                Year
                            </Label>
                            <Input
                                id="year"
                                name="year"
                                type="number"
                                placeholder="2024"
                                className="col-span-3"
                                required
                            />
                        </div>
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="fuelType" className="text-right">
                                Fuel
                            </Label>
                            <div className="col-span-3">
                                <Select name="fuelType" required defaultValue="GASOLINE">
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
