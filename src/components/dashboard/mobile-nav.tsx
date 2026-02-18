"use client";

import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetHeader, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import { Menu } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export function MobileNav() {
    const [open, setOpen] = useState(false);

    return (
        <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="md:hidden">
                    <Menu className="h-6 w-6" />
                    <span className="sr-only">Toggle menu</span>
                </Button>
            </SheetTrigger>
            <SheetContent side="left" className="p-0 bg-slate-900 text-white border-slate-800">
                <div className="p-6">
                    <SheetHeader>
                        <SheetTitle className="text-xl font-bold tracking-tight text-white">Velockz</SheetTitle>
                        <SheetDescription className="sr-only">Mobile Navigation</SheetDescription>
                    </SheetHeader>
                </div>
                <nav className="space-y-1 px-3">
                    <Link
                        href="/dashboard"
                        onClick={() => setOpen(false)}
                        className="block px-3 py-2 rounded-md bg-indigo-600 text-white hover:bg-indigo-700"
                    >
                        Overview
                    </Link>
                    <Link
                        href="/dashboard/vehicles"
                        onClick={() => setOpen(false)}
                        className="block px-3 py-2 rounded-md hover:bg-slate-800 text-slate-300"
                    >
                        Vehicles
                    </Link>
                    <Link
                        href="/dashboard/settings"
                        onClick={() => setOpen(false)}
                        className="block px-3 py-2 rounded-md hover:bg-slate-800 text-slate-300"
                    >
                        Settings
                    </Link>
                </nav>
            </SheetContent>
        </Sheet>
    );
}
