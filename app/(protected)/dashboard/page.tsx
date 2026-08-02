"use client";

import { useSession } from "next-auth/react";

export default function DashboardPage() {
    const { data: session, status } = useSession();

    if (status === "loading") {
        return (
            <div className="flex h-screen items-center justify-center bg-zinc-50">
                <p className="text-sm text-zinc-500">Loading dashboard...</p>
            </div>
        );
    }

    return (
        <main className="min-h-screen bg-zinc-50 p-8">
            <div className="mx-auto max-w-7xl space-y-8">
                {/* Header */}
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-zinc-900">
                        Dashboard
                    </h1>

                    <p className="mt-2 text-sm text-zinc-500">
                        Welcome back, {session?.user?.name}.
                    </p>
                </div>

                {/* Stats */}
                <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
                    <div className="rounded-xl border border-zinc-200 bg-white p-5 shadow-sm">
                        <p className="text-sm text-zinc-500">Products</p>

                        <h2 className="mt-2 text-3xl font-bold">245</h2>
                    </div>

                    <div className="rounded-xl border border-zinc-200 bg-white p-5 shadow-sm">
                        <p className="text-sm text-zinc-500">Orders</p>

                        <h2 className="mt-2 text-3xl font-bold">38</h2>
                    </div>

                    <div className="rounded-xl border border-zinc-200 bg-white p-5 shadow-sm">
                        <p className="text-sm text-zinc-500">Customers</p>

                        <h2 className="mt-2 text-3xl font-bold">120</h2>
                    </div>

                    <div className="rounded-xl border border-zinc-200 bg-white p-5 shadow-sm">
                        <p className="text-sm text-zinc-500">Revenue</p>

                        <h2 className="mt-2 text-3xl font-bold">$12,540</h2>
                    </div>
                </div>

                {/* Information */}
                <div className="grid gap-6 lg:grid-cols-2">
                    <div className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm">
                        <h2 className="mb-6 text-lg font-semibold">
                            User Information
                        </h2>

                        <div className="space-y-4">
                            <div>
                                <p className="text-sm text-zinc-500">Name</p>
                                <p className="font-medium text-zinc-900">
                                    {session?.user?.name}
                                </p>
                            </div>

                            <div>
                                <p className="text-sm text-zinc-500">Email</p>
                                <p className="font-medium text-zinc-900">
                                    {session?.user?.email}
                                </p>
                            </div>

                            <div>
                                <p className="text-sm text-zinc-500">User ID</p>
                                <p className="font-medium text-zinc-900">
                                    {session?.user?.id}
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm">
                        <h2 className="mb-6 text-lg font-semibold">Session</h2>

                        <div>
                            <p className="text-sm text-zinc-500">Expires</p>

                            <p className="mt-1 font-medium text-zinc-900">
                                {session?.expires}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}
