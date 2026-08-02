import Sidebar from "@/components/layout/Sidebar";
import Header from "@/components/layout/Header";

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex h-screen bg-zinc-50">
            {/* Sidebar */}
            <aside className="w-72 border-r border-zinc-200 bg-white">
                <Sidebar />
            </aside>

            {/* Content */}
            <div className="flex min-w-0 flex-1 flex-col">
                {/* Header */}
                <header className="h-16 border-b border-zinc-200 bg-white">
                    <Header />
                </header>

                {/* Main */}
                <main className="flex-1 overflow-y-auto p-8">{children}</main>
            </div>
        </div>
    );
}
