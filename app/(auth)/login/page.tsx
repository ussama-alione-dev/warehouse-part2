import LoginForm from "@/components/auth/LoginForm";

export default function LoginPage() {
    return (
        <main className="min-h-screen bg-zinc-50">
            <div className="mx-auto flex min-h-screen max-w-7xl">
                {/* Left Side */}
                <div className="hidden w-1/2 flex-col justify-between border-r border-zinc-200 bg-white p-12 lg:flex">
                    <div>
                        <h2 className="text-2xl font-bold tracking-tight text-zinc-900">
                            WarehouseOS
                        </h2>

                        <p className="mt-4 max-w-sm text-zinc-600">
                            Modern warehouse management platform designed to
                            help you manage products, orders, and inventory
                            efficiently.
                        </p>
                    </div>

                    <div>
                        <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-6">
                            <p className="text-sm text-zinc-500">
                                Manage your inventory faster with a clean and
                                modern dashboard.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Right Side */}
                <div className="flex flex-1 items-center justify-center px-6 py-10">
                    <LoginForm />
                </div>
            </div>
        </main>
    );
}
