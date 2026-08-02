import { NextRequest, NextResponse } from "next/server";

import { categorySchema } from "@/validators/categorySchema";
import {
  createCategory,
  getCategories,
} from "@/services/category.service";

export async function GET() {
  try {
    const categories = await getCategories();

    return NextResponse.json(categories);
  } catch {
    return NextResponse.json(
      { message: "Erreur serveur" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const result = categorySchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        {
          errors: result.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const category = await createCategory(result.data);

    return NextResponse.json(category, {
      status: 201,
    });
  } catch {
    return NextResponse.json(
      { message: "Erreur serveur" },
      { status: 500 }
    );
  }
}