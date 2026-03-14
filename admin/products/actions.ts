"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createProduct, deleteProduct, updateProduct } from "@/lib/supabaseClient";

function parseNumber(value: FormDataEntryValue | null): number {
  if (typeof value !== "string") {
    return 0;
  }

  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : 0;
}

function parseText(value: FormDataEntryValue | null): string {
  return typeof value === "string" ? value.trim() : "";
}

export async function createProductAction(formData: FormData): Promise<void> {
  await createProduct({
    name: parseText(formData.get("name")),
    description: parseText(formData.get("description")),
    price: parseNumber(formData.get("price")),
    category: parseText(formData.get("category")),
    stock: parseNumber(formData.get("stock")),
    image_url: parseText(formData.get("image_url")) || null
  });

  revalidatePath("/admin/products");
  redirect("/admin/products");
}

export async function updateProductAction(formData: FormData): Promise<void> {
  const id = parseText(formData.get("id"));

  await updateProduct(id, {
    name: parseText(formData.get("name")),
    description: parseText(formData.get("description")),
    price: parseNumber(formData.get("price")),
    category: parseText(formData.get("category")),
    stock: parseNumber(formData.get("stock")),
    image_url: parseText(formData.get("image_url")) || null
  });

  revalidatePath("/admin/products");
  revalidatePath(`/admin/products/edit/${id}`);
  redirect("/admin/products");
}

export async function deleteProductAction(formData: FormData): Promise<void> {
  const id = parseText(formData.get("id"));

  await deleteProduct(id);
  revalidatePath("/admin/products");
  redirect("/admin/products");
}
