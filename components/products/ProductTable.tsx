"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, Pencil, Archive } from "lucide-react";

import { archiveProduct } from "@/api/product.api";
import { Product } from "@/types/product";

interface Props {
    products: Product[];
}

export default function ProductTable({ products }: Props) {
    const router = useRouter();

    async function handleArchive(id: string) {
        if (!confirm("Archiver ce produit ?")) {
            return;
        }

        try {
            await archiveProduct(id);
            router.refresh();
        } catch (error) {
            console.error(error);
            alert("Erreur lors de l'archivage du produit.");
        }
    }

    return (
        <div className="overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-sm">
            <table className="min-w-full">
                <thead className="border-b border-zinc-200 bg-zinc-50">
                    <tr>
                        <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-zinc-500">
                            Product
                        </th>

                        <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-zinc-500">
                            SKU
                        </th>

                        <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-zinc-500">
                            Category
                        </th>

                        <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-zinc-500">
                            Price
                        </th>

                        <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-zinc-500">
                            Stock
                        </th>

                        <th className="px-6 py-4 text-right text-xs font-semibold uppercase tracking-wider text-zinc-500">
                            Actions
                        </th>
                    </tr>
                </thead>

                <tbody>
                    {products.map((product) => (
                        <tr
                            key={product._id}
                            className="border-b border-zinc-100 transition-colors hover:bg-zinc-50"
                        >
                            <td className="px-6 py-4">
                                <div className="font-medium text-zinc-900">
                                    {product.name}
                                </div>
                            </td>

                            <td className="px-6 py-4 text-sm text-zinc-600">
                                {product.sku}
                            </td>

                            <td className="px-6 py-4 text-sm text-zinc-600">
                                {product.category?.name}
                            </td>

                            <td className="px-6 py-4 text-sm font-medium text-zinc-900">
                                {product.price} MAD
                            </td>

                            <td className="px-6 py-4">
                                <span
                                    className={`rounded-full px-3 py-1 text-xs font-medium ${
                                        product.quantity > 10
                                            ? "bg-green-100 text-green-700"
                                            : product.quantity > 0
                                              ? "bg-yellow-100 text-yellow-700"
                                              : "bg-red-100 text-red-700"
                                    }`}
                                >
                                    {product.quantity} in stock
                                </span>
                            </td>

                            <td className="px-6 py-4">
                                <div className="flex justify-end gap-2">
                                    <Link
                                        href={`/products/${product._id}`}
                                        className="rounded-lg border border-zinc-200 p-2 text-zinc-600 transition hover:bg-zinc-100 hover:text-black"
                                    >
                                        <Eye size={16} />
                                    </Link>

                                    <Link
                                        href={`/products/${product._id}/edit`}
                                        className="rounded-lg border border-zinc-200 p-2 text-zinc-600 transition hover:bg-zinc-100 hover:text-black"
                                    >
                                        <Pencil size={16} />
                                    </Link>

                                    <button
                                        onClick={() =>
                                            handleArchive(product._id)
                                        }
                                        className="rounded-lg border border-red-200 p-2 text-red-600 transition hover:bg-red-50"
                                    >
                                        <Archive size={16} />
                                    </button>
                                </div>
                            </td>
                        </tr>
                    ))}

                    {products.length === 0 && (
                        <tr>
                            <td
                                colSpan={6}
                                className="px-6 py-16 text-center text-sm text-zinc-500"
                            >
                                No products found.
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
}
