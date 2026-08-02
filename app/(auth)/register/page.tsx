import RegisterForm from "@/components/auth/RegisterForm";

export default function RegisterPage() {
    return (
        <main className="min-h-screen bg-zinc-50">
            <div className="mx-auto flex min-h-screen max-w-7xl">
                {/* Left Side */}
                <div className="hidden w-1/2 flex-col justify-between border-r border-zinc-200 bg-white p-12 lg:flex">
                    <div>
                        <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-black text-white font-bold">
                                W
                            </div>

                            <div>
                                <h2 className="text-xl font-semibold text-zinc-900">
                                    WarehouseOS
                                </h2>
                                <p className="text-sm text-zinc-500">
                                    Inventory Platform
                                </p>
                            </div>
                        </div>

                        <p className="mt-8 max-w-sm text-zinc-600">
                            Create your account to manage inventory, track
                            orders, and access your warehouse dashboard from
                            anywhere.
                        </p>
                    </div>

                    <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-6">
                        <p className="text-sm text-zinc-500">
                            Everything you need to organize your warehouse in
                            one place.
                        </p>
                    </div>
                </div>

                {/* Right Side */}
                <div className="flex flex-1 items-center justify-center px-6 py-10">
                    <RegisterForm />
                </div>
            </div>
        </main>
    );
}
