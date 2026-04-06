import { GoogleGenerativeAI, SchemaType } from "@google/generative-ai";
import { NextRequest, NextResponse } from "next/server";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

export async function POST(req: NextRequest) {
  try {
    const { resume, jd } = await req.json();

    if (!resume || !jd) {
      return NextResponse.json(
        { error: "Resume and Job Description are required." },
        { status: 400 }
      );
    }

    const model = genAI.getGenerativeModel({
      model: "gemini-2.5-flash",
      generationConfig: {
        responseMimeType: "application/json",
        responseSchema: {
          type: SchemaType.OBJECT,
          properties: {
            analysis: {
              type: SchemaType.OBJECT,
              properties: {
                keywords: { type: SchemaType.ARRAY, items: { type: SchemaType.STRING } },
                key_requirements: { type: SchemaType.ARRAY, items: { type: SchemaType.STRING } }
              }
            },
            rewrites: {
              type: SchemaType.ARRAY,
              items: {
                type: SchemaType.OBJECT,
                properties: {
                  original_bullet: { type: SchemaType.STRING },
                  suggested_bullet: { type: SchemaType.STRING },
                  alignment_reason: { type: SchemaType.STRING },
                  matched_keywords: { type: SchemaType.ARRAY, items: { type: SchemaType.STRING } },
                  fidelity_flag: { 
                    type: SchemaType.STRING, 
                    format: "enum",
                    enum: ["high", "medium", "low"] 
                  }
                },
                required: ["original_bullet", "suggested_bullet", "alignment_reason", "matched_keywords", "fidelity_flag"]
              }
            }
          }
        }
      }
    });

    const prompt = `
    You are an expert career coach. Your task is to align a user's resume to a specific job description.

    JOB DESCRIPTION:
    ${jd}

    ORIGINAL RESUME:
    ${resume}

    INSTRUCTIONS:
    1. EXTRACT: Read the Job Description and identify top skills, keywords, and core requirements.
    2. REWRITE: Analyze the Resume. For each relevant bullet point or summary statement, suggest a rewrite that aligns with the JD keywords while remaining strictly high-fidelity.
    3. CONSTRAINT: ONLY reword or reorganize existing content. DO NOT introduce new skills, metrics, or experiences not found in the original resume.
    4. FIDELITY FLAG:
       - "high": Suggested version is logically identical to the original with keyword swapping only.
       - "medium": Minor recontextualization based on inferred relevance.
       - "low": Interpretation required to bridge the gap.

    RETURN ONLY VALID JSON matching this schema.
    `;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    return NextResponse.json(JSON.parse(text));
  } catch (error: any) {
    console.error("Gemini API Error:", error);
    return NextResponse.json(
      { error: "AI analysis failed.", details: error.message },
      { status: 500 }
    );
  }
}
