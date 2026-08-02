"use client";

import { useEffect, useState, FormEvent } from "react";
import { useRouter } from "next/navigation";

import { Product, Category } from "@/types/product";
import { createProduct, updateProduct } from "@/api/product.api";
import { getCategories } from "@/api/category.api";

interface ProductFormProps {
    product?: Product;
    isEdit?: boolean;
}

export default function ProductForm({
    product,
    isEdit = false,
}: ProductFormProps) {
    const router = useRouter();

    const [categories, setCategories] = useState<Category[]>([]);

    const [loading, setLoading] = useState(false);

    const [errors, setErrors] = useState<Record<string, string[]>>({});

    const [formData, setFormData] = useState({
        name: product?.name ?? "",
        sku: product?.sku ?? "",
        description: product?.description ?? "",
        category: product?.category?._id ?? "",
        price: product?.price ?? 0,
        quantity: product?.quantity ?? 0,
    });

    useEffect(() => {
        async function loadCategories() {
            try {
                const data = await getCategories();
                setCategories(data);
            } catch (error) {
                console.error(error);
            }
        }

        loadCategories();
    }, []);

    function handleChange(
        e: React.ChangeEvent<
            HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
        >,
    ) {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]:
                name === "price" || name === "quantity" ? Number(value) : value,
        }));
    }

    async function handleSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();

        setLoading(true);
        setErrors({});

        try {
            if (isEdit && product) {
                await updateProduct(product._id, formData);
            } else {
                await createProduct(formData);
            }

            router.push("/products");
            router.refresh();
        } catch (error: unknown) {
            if (error instanceof Error) {
                console.error(error);
            }
        } finally {
            setLoading(false);
        }
    }

    return (
        <form
            onSubmit={handleSubmit}
            className="space-y-6 rounded-xl border border-zinc-200 bg-white p-8 shadow-sm"
        >
            <div>
                <label className="mb-2 block text-sm font-medium text-zinc-700">
                    Nom
                </label>

                <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 outline-none transition-all focus:border-black focus:ring-2 focus:ring-zinc-200"
                    placeholder="Nom du produit"
                />

                {errors.name && (
                    <p className="mt-2 text-xs font-medium text-red-600">
                        {errors.name[0]}
                    </p>
                )}
            </div>

            <div>
                <label className="mb-2 block text-sm font-medium text-zinc-700">
                    SKU
                </label>

                <input
                    type="text"
                    name="sku"
                    value={formData.sku}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 outline-none transition-all focus:border-black focus:ring-2 focus:ring-zinc-200"
                    placeholder="Référence"
                />

                {errors.sku && (
                    <p className="mt-2 text-xs font-medium text-red-600">
                        {errors.sku[0]}
                    </p>
                )}
            </div>

            <div>
                <label className="mb-2 block text-sm font-medium text-zinc-700">
                    Description
                </label>

                <textarea
                    name="description"
                    rows={4}
                    value={formData.description}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 outline-none transition-all focus:border-black focus:ring-2 focus:ring-zinc-200"
                    placeholder="Description du produit"
                />

                {errors.description && (
                    <p className="mt-2 text-xs font-medium text-red-600">
                        {errors.description[0]}
                    </p>
                )}
            </div>

            <div>
                <label className="mb-2 block text-sm font-medium text-zinc-700">
                    Catégorie
                </label>

                <select
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 outline-none transition-all focus:border-black focus:ring-2 focus:ring-zinc-200"
                >
                    <option value="">Sélectionner une catégorie</option>

                    {categories.map((category) => (
                        <option key={category._id} value={category._id}>
                            {category.name}
                        </option>
                    ))}
                </select>

                {errors.category && (
                    <p className="mt-2 text-xs font-medium text-red-600">
                        {errors.category[0]}
                    </p>
                )}
            </div>

            <div className="grid gap-6 md:grid-cols-2">
                <div>
                    <label className="mb-2 block text-sm font-medium text-zinc-700">
                        Prix
                    </label>

                    <input
                        type="number"
                        name="price"
                        min="0"
                        step="0.01"
                        value={formData.price}
                        onChange={handleChange}
                        className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 outline-none transition-all focus:border-black focus:ring-2 focus:ring-zinc-200"
                    />

                    {errors.price && (
                        <p className="mt-2 text-xs font-medium text-red-600">
                            {errors.price[0]}
                        </p>
                    )}
                </div>

                <div>
                    <label className="mb-2 block text-sm font-medium text-zinc-700">
                        Quantité
                    </label>

                    <input
                        type="number"
                        name="quantity"
                        min="0"
                        value={formData.quantity}
                        onChange={handleChange}
                        className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 outline-none transition-all focus:border-black focus:ring-2 focus:ring-zinc-200"
                    />

                    {errors.quantity && (
                        <p className="mt-2 text-xs font-medium text-red-600">
                            {errors.quantity[0]}
                        </p>
                    )}
                </div>
            </div>

            <div className="flex justify-end gap-3">
                <button
                    type="button"
                    onClick={() => router.push("/products")}
                    className="rounded bg-gray-300 px-4 py-2 transition hover:bg-gray-400"
                >
                    Annuler
                </button>

                <button
                    type="submit"
                    disabled={loading}
                    className="rounded-lg bg-black px-4 py-2.5 text-sm font-medium text-white transition hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-50"
                >
                    {loading
                        ? "Enregistrement..."
                        : isEdit
                          ? "Modifier"
                          : "Ajouter"}
                </button>
            </div>
        </form>
    );
}
