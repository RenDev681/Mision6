import { NextResponse } from "next/server";
import { getPeriodos } from "../../../lib/periodos";

export async function GET() {
  try {
    const data = await getPeriodos();

    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json(
      { message: "Error al obtener los periodos" },
      { status: 500 }
    );
  }
}