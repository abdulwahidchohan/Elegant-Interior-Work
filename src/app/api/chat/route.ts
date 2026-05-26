import { createGroq } from "@ai-sdk/groq";
import { streamText, tool, stepCountIs } from "ai";
import { NextResponse } from "next/server";
import { z } from "zod";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";

export const runtime = "edge";

const chatMessageSchema = z.object({
  role: z.enum(["system", "user", "assistant", "tool"]),
  content: z.string().max(4000).optional(),
  parts: z
    .array(
      z.object({
        type: z.string(),
        text: z.string().optional(),
      })
    )
    .optional(),
});

function normalizeMessageContent(
  message: z.infer<typeof chatMessageSchema>
): string {
  if (message.content?.trim()) {
    return message.content.trim();
  }

  if (message.parts?.length) {
    return message.parts
      .filter((part) => part.type === "text" && part.text)
      .map((part) => part.text)
      .join("")
      .trim();
  }

  return "";
}

const chatPayloadSchema = z.object({
  messages: z.array(chatMessageSchema).min(1).max(30),
});

const fetchMaterialCostSchema = z.object({
  material: z.string().describe("The name of the material (e.g., marble, hardwood)"),
  quantity: z.number().describe("The quantity in square feet"),
  quality: z.enum(["standard", "premium", "luxury"]).describe("Quality tier"),
});

const fetchMaterialCostTool = tool({
  description: "Fetch the cost estimate for a specific interior design material",
  inputSchema: fetchMaterialCostSchema,
  execute: async (params) => {
    const basePrices: Record<string, Record<string, number>> = {
      marble: { standard: 15, premium: 35, luxury: 80 },
      hardwood: { standard: 8, premium: 18, luxury: 45 },
      tile: { standard: 4, premium: 12, luxury: 30 },
      wallpaper: { standard: 2, premium: 6, luxury: 20 },
    };
    const price = basePrices[params.material.toLowerCase()]?.[params.quality] ?? 10;
    const total = price * params.quantity;
    return {
      material: params.material,
      quantity: params.quantity,
      quality: params.quality,
      pricePerSqFt: price,
      totalCost: total,
      currency: "USD",
    };
  },
});

const calculateEstimateSchema = z.object({
  roomType: z.string().describe("Type of room (living room, bedroom, kitchen, etc.)"),
  squareFootage: z.number().describe("Total square footage of the room"),
  style: z.string().describe("Design style (modern, traditional, minimalist, etc.)"),
  budget: z.enum(["basic", "mid-range", "luxury"]).describe("Budget tier"),
});

const calculateEstimateTool = tool({
  description: "Calculate a comprehensive interior design project estimate",
  inputSchema: calculateEstimateSchema,
  execute: async (params) => {
    const multipliers: Record<string, number> = { basic: 50, "mid-range": 120, luxury: 300 };
    const styleMultipliers: Record<string, number> = {
      minimalist: 0.9,
      modern: 1.0,
      contemporary: 1.1,
      traditional: 1.2,
      luxury: 1.5,
    };
    const baseRate = multipliers[params.budget] ?? 120;
    const styleMultiplier = styleMultipliers[params.style.toLowerCase()] ?? 1.0;
    const estimate = baseRate * params.squareFootage * styleMultiplier;

    return {
      roomType: params.roomType,
      squareFootage: params.squareFootage,
      style: params.style,
      budget: params.budget,
      estimatedCost: Math.round(estimate),
      breakdown: {
        design: Math.round(estimate * 0.15),
        materials: Math.round(estimate * 0.45),
        labor: Math.round(estimate * 0.30),
        contingency: Math.round(estimate * 0.10),
      },
      currency: "USD",
      timeline:
        params.budget === "basic"
          ? "4-6 weeks"
          : params.budget === "mid-range"
          ? "8-12 weeks"
          : "16-24 weeks",
    };
  },
});

export async function POST(req: Request) {
  try {
    const ip = getClientIp(req);
    const limit = checkRateLimit({
      key: `chat:${ip}`,
      limit: 20,
      windowMs: 60_000,
    });

    if (!limit.allowed) {
      return NextResponse.json(
        { error: "Too many chat requests. Please wait and try again." },
        {
          status: 429,
          headers: {
            "Retry-After": String(Math.ceil(limit.retryAfterMs / 1000)),
          },
        }
      );
    }

    const apiKey = process.env.GROQ_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        {
          error:
            "GROQ_API_KEY is missing. Add it to your environment configuration.",
        },
        { status: 500 }
      );
    }

    const payload = chatPayloadSchema.safeParse(await req.json());
    if (!payload.success) {
      return NextResponse.json(
        { error: "Invalid chat payload." },
        { status: 400 }
      );
    }

    const groq = createGroq({ apiKey });

    const messages = payload.data.messages
      .map((message) => ({
        role: message.role,
        content: normalizeMessageContent(message),
      }))
      .filter((message) => message.content.length > 0);

    if (messages.length === 0) {
      return NextResponse.json(
        { error: "No valid message content provided." },
        { status: 400 }
      );
    }

    const result = await streamText({
      model: groq("llama-3.3-70b-versatile"),
      system: `You are an expert AI concierge for Elegant Interior Work, a luxury interior design studio. 
You help clients explore design options, understand project costs, and book consultations.
Be sophisticated, knowledgeable, and inspire confidence. Use the available tools to provide accurate cost estimates.
When users ask about materials or project costs, use the fetchMaterialCost or calculateEstimate tools.`,
      messages: messages as any,
      tools: {
        fetchMaterialCost: fetchMaterialCostTool,
        calculateEstimate: calculateEstimateTool,
      },
      stopWhen: stepCountIs(5),
    });

    return result.toTextStreamResponse();
  } catch (error) {
    console.error("Chat route failed", error);
    return NextResponse.json(
      { error: "Unable to process chat request right now." },
      { status: 500 }
    );
  }
}
