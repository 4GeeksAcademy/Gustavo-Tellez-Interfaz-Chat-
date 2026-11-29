import { NextResponse } from "next/server";

export async function GET() {
  const apiKey = process.env.GROQ_API_KEY;

  // 1. Verificar que la API Key existe
  if (!apiKey) {
    return NextResponse.json(
      {
        success: false,
        error: "GROQ_API_KEY no está definida en las variables de entorno.",
        solution:
          "Asegúrate de que .env tenga: GROQ_API_KEY=tu_api_key_aqui (sin espacios alrededor del =)",
      },
      { status: 500 }
    );
  }

  const url = "https://api.groq.com/openai/v1/chat/completions";

  const body = {
    model: "qwen/qwen3.8-27b",
    messages: [
      {
        role: "user",
        content: "Responde únicamente con: 'Conexión exitosa con Groq API'",
      },
    ],
    max_tokens: 50,
  };

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    });

    // 2. Capturar errores HTTP (autenticación, límites, etc.)
    if (!response.ok) {
      let errorDetail = "";
      try {
        const errorData = await response.json();
        errorDetail = JSON.stringify(errorData, null, 2);
      } catch {
        errorDetail = await response.text();
      }

      const statusMessages: Record<number, string> = {
        400: "Solicitud mal formada. Revisa el payload enviado.",
        401: "API Key inválida o no autorizada.",
        403: "Acceso denegado. Verifica los permisos de tu API Key.",
        429: "Demasiadas solicitudes. Límite de rate alcanzado.",
      };

      return NextResponse.json(
        {
          success: false,
          httpStatus: response.status,
          error:
            statusMessages[response.status] ||
            `Error HTTP ${response.status}`,
          detail: errorDetail,
        },
        { status: response.status }
      );
    }

    // 3. Éxito: parsear la respuesta
    const data = await response.json();

    return NextResponse.json({
      success: true,
      message: "Conexión con Groq API establecida correctamente.",
      model: data.model,
      responseContent: data.choices?.[0]?.message?.content,
      usage: data.usage,
    });
  } catch (error) {
    // 4. Capturar errores de red / conexión
    const errorMessage =
      error instanceof Error ? error.message : "Error desconocido";

    return NextResponse.json(
      {
        success: false,
        error: "Error de conexión con la API de Groq.",
        detail: errorMessage,
        solution:
          "Verifica tu conexión a internet y que la URL https://api.groq.com sea accesible. Si estás detrás de un proxy, configúralo.",
      },
      { status: 502 }
    );
  }
}