import { NextResponse } from "next/server";
import OpenAI from "openai";

const client = new OpenAI({
  baseURL: "https://openrouter.ai/api/v1",
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(request: Request) {
  try {
    const {
      nombre,
      profesion,
      experiencia,
      educacion,
      habilidades,
      perfil,
    } = await request.json();

    const prompt = `
Eres un experto en recursos humanos.

Genera un perfil profesional para un currículum.

Nombre: ${nombre}

Profesión:
${profesion}

Experiencia:
${experiencia}

Educación:
${educacion}

Habilidades:
${habilidades}

Perfil actual:
${perfil}

Si ya existe un perfil, mejóralo.

Si está vacío, créalo desde cero.

Devuelve únicamente el perfil profesional.
`;

    const respuesta = await client.chat.completions.create({
      model: "openai/gpt-oss-20b:free",
      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],
    });

    const perfilGenerado =
      respuesta.choices[0]?.message?.content ?? "";

    return NextResponse.json({
      success: true,
      perfil: perfilGenerado,
    });

  } catch (error: any) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message:
          error?.error?.metadata?.raw ||
          error?.message ||
          "Error al generar el perfil.",
      },
      {
        status: 500,
      }
    );
  }
}