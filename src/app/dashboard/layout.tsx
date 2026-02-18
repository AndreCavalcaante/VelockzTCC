import { MobileNav } from "@/components/dashboard/mobile-nav";
import { SidebarNav } from "@/components/dashboard/sidebar-nav";

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex h-screen overflow-hidden bg-slate-50">
            {/* Desktop Sidebar */}
            <aside className="w-64 bg-slate-900 text-white hidden md:block flex-shrink-0">
                <div className="p-6">
                    <h2 className="text-xl font-bold tracking-tight">Velockz</h2>
                </div>
                <SidebarNav />
            </aside>

            {/* Main Content Area */}
            <div className="flex-1 flex flex-col overflow-hidden">
                {/* Mobile Header */}
                <header className="md:hidden bg-white border-b border-slate-200 p-4 flex items-center justify-between">
                    <h2 className="text-lg font-bold text-slate-900">Velockz</h2>
                    <MobileNav />
                </header>

                {/* Scrollable Content */}
                <main className="flex-1 overflow-y-auto">
                    {children}
                </main>
            </div>
        </div>
    );
}
