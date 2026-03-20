import { db } from "@/db";
import { waitlist } from "@/db/schema";
import { NextResponse } from "next/server";
import { z } from "zod";

const waitlistSchema = z.object({
  name: z.string().min(1, "O nome é obrigatório"),
  email: z.string().email("E-mail inválido"),
  phone: z.string().min(1, "O telefone é obrigatório"),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const validatedData = waitlistSchema.parse(body);

    const [newEntry] = await db.insert(waitlist).values({
      name: validatedData.name,
      email: validatedData.email,
      phone: validatedData.phone,
    }).returning();

    return NextResponse.json(newEntry, { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ errors: error.errors }, { status: 400 });
    }
    console.error("Erro ao processar lista de espera:", error);
    return NextResponse.json({ error: "Erro interno no servidor" }, { status: 500 });
  }
}

export async function GET() {
  try {
    const entries = await db.select().from(waitlist).orderBy(waitlist.createdAt);
    return NextResponse.json(entries);
  } catch (error) {
    console.error("Erro ao buscar lista de espera:", error);
    return NextResponse.json({ error: "Erro interno no servidor" }, { status: 500 });
  }
}
