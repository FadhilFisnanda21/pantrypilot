import { NextRequest, NextResponse } from "next/server";
import { geminiModel, SYSTEM_PROMPT } from "@/lib/gemini";

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const image = formData.get("image") as File | null;
    const ingredients = formData.get("ingredients") as string | null;

    let prompt = "Suggest recipes based on these ";
    const parts: any[] = [{ text: SYSTEM_PROMPT }];

    if (image) {
      const buffer = Buffer.from(await image.arrayBuffer());
      parts.push({
        inlineData: {
          data: buffer.toString("base64"),
          mimeType: image.type,
        },
      });
      prompt += "ingredients found in this image.";
    } else if (ingredients) {
      prompt += `ingredients: ${ingredients}`;
    } else {
      return NextResponse.json({ error: "No input provided" }, { status: 400 });
    }

    parts.push({ text: prompt });

    const result = await geminiModel.generateContent(parts);
    const response = await result.response;
    const text = response.text();

    return NextResponse.json(JSON.parse(text));
  } catch (error: any) {
    console.error("Gemini Error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
