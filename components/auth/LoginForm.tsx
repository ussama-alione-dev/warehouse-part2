"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { login } from "@/services/auth.service";

export default function LoginForm() {
    const router = useRouter();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        setError("");
        setLoading(true);

        try {
            const result = await login(email, password);

            if (result?.error) {
                setError("Email ou mot de passe incorrect.");
                return;
            }

            router.push("/dashboard");
        } catch {
            setError("Une erreur est survenue.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex min-h-screen items-center justify-center bg-zinc-50 px-4">
            <div className="w-full max-w-md rounded-2xl border border-zinc-200 bg-white p-8 shadow-sm">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold tracking-tight text-zinc-900">
                        Welcome back
                    </h1>

                    <p className="mt-2 text-sm text-zinc-500">
                        Sign in to access your warehouse dashboard.
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                        <label className="mb-2 block text-sm font-medium text-zinc-700">
                            Email
                        </label>

                        <input
                            type="email"
                            placeholder="you@example.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="h-11 w-full rounded-lg border border-zinc-300 bg-white px-4 text-sm outline-none transition focus:border-black"
                            required
                        />
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-medium text-zinc-700">
                            Password
                        </label>

                        <input
                            type="password"
                            placeholder="••••••••"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="h-11 w-full rounded-lg border border-zinc-300 bg-white px-4 text-sm outline-none transition focus:border-black"
                            required
                        />
                    </div>

                    {error && (
                        <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-600">
                            {error}
                        </div>
                    )}

                    <button
                        type="submit"
                        disabled={loading}
                        className="flex h-11 w-full items-center justify-center rounded-lg bg-black text-sm font-medium text-white transition hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        {loading ? "Signing in..." : "Sign In"}
                    </button>
                </form>

                <p className="mt-6 text-center text-sm text-zinc-500">
                    Don't have an account?{" "}
                    <Link
                        href="/register"
                        className="font-medium text-black hover:underline"
                    >
                        Create one
                    </Link>
                </p>
            </div>
        </div>
    );
}
