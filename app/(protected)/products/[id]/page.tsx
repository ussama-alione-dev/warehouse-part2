"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";

import { Product } from "@/types/product";
import { getProduct } from "@/api/product.api";

export default function ProductDetailsPage() {
    const params = useParams();

    const [product, setProduct] = useState<Product | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        async function loadProduct() {
            try {
                const data = await getProduct(params.id as string);
                setProduct(data);
            } catch (error) {
                console.error(error);
                setError("Impossible de charger le produit.");
            } finally {
                setLoading(false);
            }
        }

        loadProduct();
    }, [params.id]);

    if (loading) {
        return (
            <div className="flex h-96 items-center justify-center text-zinc-500">
                Loading product...
            </div>
        );
    }

    if (error || !product) {
        return (
            <div className="flex h-96 items-center justify-center text-zinc-500">
                Loading product...
            </div>
        );
    }

    return (
        <div className="mx-auto max-w-4xl p-6">
            <div className="mb-6 flex items-center justify-between">
                <div className="mb-8 flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight text-zinc-900">
                            {product.name}
                        </h1>

                        <p className="mt-1 text-sm text-zinc-500">
                            Product details
                        </p>
                    </div>

                    <div className="flex gap-3">
                        <Link
                            href="/products"
                            className="rounded-lg border border-zinc-300 bg-white px-4 py-2 text-sm font-medium text-zinc-700 transition hover:bg-zinc-100"
                        >
                            Back
                        </Link>

                        <Link
                            href={`/products/${product._id}/edit`}
                            className="rounded-lg bg-black px-4 py-2 text-sm font-medium text-white transition hover:bg-zinc-800"
                        >
                            Edit Product
                        </Link>
                    </div>
                </div>
            </div>

            <div className="rounded-xl border border-zinc-200 bg-white p-8 shadow-sm">
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                    <div>
                        <p className="text-sm font-semibold text-gray-500">
                            Nom
                        </p>

                        <p className="mt-2 text-base font-medium text-zinc-900">
                            {product.name}
                        </p>
                    </div>

                    <div>
                        <p className="text-sm font-semibold text-gray-500">
                            SKU
                        </p>

                        <p className="mt-2 text-base font-medium text-zinc-900">
                            {product.sku}
                        </p>
                    </div>

                    <div>
                        <p className="text-sm font-semibold text-gray-500">
                            Catégorie
                        </p>

                        <p className="mt-2 text-base font-medium text-zinc-900">
                            {product.category.name}
                        </p>
                    </div>

                    <div>
                        <p className="text-sm font-semibold text-gray-500">
                            Prix
                        </p>

                        <p className="mt-2 inline-flex rounded-full bg-green-100 px-3 py-1 text-sm font-semibold text-green-700">
                            {product.price} MAD
                        </p>
                    </div>

                    <div>
                        <p className="text-sm font-semibold text-gray-500">
                            Quantité en stock
                        </p>

                        <span
                            className={`mt-2 inline-flex rounded-full px-3 py-1 text-sm font-medium ${
                                product.quantity > 10
                                    ? "bg-green-100 text-green-700"
                                    : product.quantity > 0
                                      ? "bg-yellow-100 text-yellow-700"
                                      : "bg-red-100 text-red-700"
                            }`}
                        >
                            {product.quantity} in stock
                        </span>
                    </div>
                </div>

                <div className="mt-8">
                    <div className="mt-3 rounded-xl border border-zinc-200 bg-zinc-50 p-5 text-sm leading-7 text-zinc-700">
                        {product.description || "No description available."}
                    </div>
                </div>
            </div>
        </div>
    );
}
