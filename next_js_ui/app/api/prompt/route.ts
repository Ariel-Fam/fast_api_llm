import { NextResponse } from "next/server";

const BACKEND_URL = "http://127.0.0.1:8000";

export async function POST(request: Request) {
  try {
    const { prompt } = await request.json();

    if (!prompt || typeof prompt !== "string") {
      return NextResponse.json({ error: "Prompt is required" }, { status: 400 });
    }

    const fastApiResponse = await fetch(
      `${BACKEND_URL}/generate?prompt=${encodeURIComponent(prompt)}`,
      {
        method: "POST",
      },
    );

    if (!fastApiResponse.ok) {
      const backendMessage = await fastApiResponse.text();
      return NextResponse.json(
        { error: backendMessage || "Backend returned an error" },
        { status: fastApiResponse.status },
      );
    }

    const data = await fastApiResponse.json();
    return NextResponse.json(data, { status: 200 });
  } catch (error) {
    console.error("Error calling FastAPI backend", error);
    return NextResponse.json(
      { error: "Unable to reach the backend service" },
      { status: 500 },
    );
  }
}