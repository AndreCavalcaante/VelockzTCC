import { NextResponse } from "next/server";
// import { auth } from "@clerk/nextjs"; // Commented out until Clerk is installed
import { prisma } from "@/lib/prisma";
import { z } from "zod";

// Mock auth for boilerplate compilation
const auth = () => ({ userId: "mock_user", orgId: "mock_org" });

// Input Validation Schema
const fuelLogSchema = z.object({
    vehicleId: z.string(),
    odometer: z.number().int().positive(),
    liters: z.number().positive(),
    pricePerLiter: z.number().positive(),
    fullTank: z.boolean().default(true),
    date: z.string().datetime().optional(), // ISO String
});

export async function POST(req: Request) {
    try {
        const { userId, orgId } = auth();

        if (!userId || !orgId) {
            return new NextResponse("Unauthorized", { status: 401 });
        }

        const json = await req.json();
        const body = fuelLogSchema.parse(json);

        // Calculate total cost
        const totalCost = body.liters * body.pricePerLiter;

        // Verify Vehicle belongs to Org
        const vehicle = await prisma.vehicle.findFirst({
            where: {
                id: body.vehicleId,
                organizationId: orgId,
            },
        });

        if (!vehicle) {
            return new NextResponse("Vehicle not found", { status: 404 });
        }

        // Create Log
        const fuelLog = await prisma.fuelLog.create({
            data: {
                vehicleId: body.vehicleId,
                driverId: userId, // Assuming the logged-in user is the driver
                organizationId: orgId,
                odometer: body.odometer,
                liters: body.liters,
                pricePerLiter: body.pricePerLiter,
                totalCost: totalCost,
                fullTank: body.fullTank,
                date: body.date ? new Date(body.date) : new Date(),
            },
        });

        return NextResponse.json(fuelLog);
    } catch (error) {
        if (error instanceof z.ZodError) {
            return new NextResponse(JSON.stringify(error.issues), { status: 422 });
        }
        console.error("[FUEL_POST]", error);
        return new NextResponse("Internal Error", { status: 500 });
    }
}
