"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { z } from "zod";

const vehicleSchema = z.object({
    name: z.string().min(2, "Name must be at least 2 characters."),
    licensePlate: z.string().min(2, "License plate is required."),
    make: z.string().min(2, "Make is required."),
    model: z.string().min(2, "Model is required."),
    year: z.coerce.number().min(1900).max(new Date().getFullYear() + 1),
    fuelType: z.enum(["GASOLINE", "DIESEL", "ETHANOL", "ELECTRIC", "HYBRID"]),
    rentalCost: z.coerce.number().optional().default(0),
    rentalStartDate: z.string().optional(),
    rentalEndDate: z.string().optional(),
});

export async function createVehicle(prevState: any, formData: FormData) {
    try {
        const rawData = {
            name: formData.get("name"),
            licensePlate: formData.get("licensePlate"),
            make: formData.get("make"),
            model: formData.get("model"),
            year: formData.get("year"),
            fuelType: formData.get("fuelType"),
            rentalCost: formData.get("rentalCost"),
            rentalStartDate: formData.get("rentalStartDate"), // "YYYY-MM-DD" from input type="date"
            rentalEndDate: formData.get("rentalEndDate"),
        };

        const validatedFields = vehicleSchema.safeParse(rawData);

        if (!validatedFields.success) {
            return {
                errors: validatedFields.error.flatten().fieldErrors,
                message: "Invalid fields. Failed to create vehicle.",
            };
        }

        const { data } = validatedFields;

        // TODO: Replace with real auth
        const mockOrgId = "org_demo_123";

        // Check if Organization exists (for demo purposes create if not)
        let org = await prisma.organization.findUnique({ where: { id: mockOrgId } });
        if (!org) {
            org = await prisma.organization.create({
                data: { id: mockOrgId, name: "Demo Fleet", slug: "demo-fleet" }
            });
        }

        // Convert date strings to Date objects if present
        const rentalStartDate = data.rentalStartDate ? new Date(data.rentalStartDate) : null;
        const rentalEndDate = data.rentalEndDate ? new Date(data.rentalEndDate) : null;

        await prisma.vehicle.create({
            data: {
                name: data.name,
                licensePlate: data.licensePlate,
                make: data.make,
                model: data.model,
                year: data.year,
                fuelType: data.fuelType,
                rentalCost: data.rentalCost,
                rentalStartDate: rentalStartDate,
                rentalEndDate: rentalEndDate,
                organizationId: mockOrgId,
                status: "ACTIVE",
            },
        });

        revalidatePath("/dashboard/vehicles");
        revalidatePath("/dashboard"); // Update dashboard stats too
        return { message: "Vehicle created successfully." };
    } catch (error) {
        console.error("Failed to create vehicle:", error);
        return { message: "Database Error: Failed to create vehicle." };
    }
}

export async function updateVehicle(id: string, prevState: any, formData: FormData) {
    try {
        const rawData = {
            name: formData.get("name"),
            licensePlate: formData.get("licensePlate"),
            make: formData.get("make"),
            model: formData.get("model"),
            year: formData.get("year"),
            fuelType: formData.get("fuelType"),
            rentalCost: formData.get("rentalCost"),
            rentalStartDate: formData.get("rentalStartDate"),
            rentalEndDate: formData.get("rentalEndDate"),
        };

        const validatedFields = vehicleSchema.safeParse(rawData);

        if (!validatedFields.success) {
            return {
                errors: validatedFields.error.flatten().fieldErrors,
                message: "Invalid fields. Failed to update vehicle.",
            };
        }

        const { data } = validatedFields;

        // Convert date strings to Date objects if present
        const rentalStartDate = data.rentalStartDate ? new Date(data.rentalStartDate) : null;
        const rentalEndDate = data.rentalEndDate ? new Date(data.rentalEndDate) : null;

        await prisma.vehicle.update({
            where: { id },
            data: {
                name: data.name,
                licensePlate: data.licensePlate,
                make: data.make,
                model: data.model,
                year: data.year,
                fuelType: data.fuelType,
                rentalCost: data.rentalCost,
                rentalStartDate: rentalStartDate,
                rentalEndDate: rentalEndDate,
            },
        });

        revalidatePath("/dashboard/vehicles");
        revalidatePath("/dashboard");
        return { message: "Vehicle updated successfully." };
    } catch (error) {
        console.error("Failed to update vehicle:", error);
        return { message: "Database Error: Failed to update vehicle." };
    }
}
