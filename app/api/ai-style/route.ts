import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
    try {
        const { productData, userPrompt } = await req.json();

        const apiKey = process.env.GEMINI_API_KEY;

        if (!apiKey) {
            return NextResponse.json({
                suggestion: "API Key not configured. Please add GEMINI_API_KEY to your environment variables to enable AI suggestions."
            });
        }

        const genAI = new GoogleGenerativeAI(apiKey);
        const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

        const prompt = `
      You are a professional fashion stylist.
      Suggest outfit styling ideas for this clothing item:
      ${productData}
      
      User specific question (if any): ${userPrompt}
      
      Keep the advice concise, trendy, and practical. Format with bullet points.
    `;

        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();

        return NextResponse.json({ suggestion: text });
    } catch (error) {
        console.error("AI API Error:", error);
        return NextResponse.json(
            { error: "Failed to generate suggestion." },
            { status: 500 }
        );
    }
}
