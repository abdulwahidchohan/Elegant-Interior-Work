import { NextResponse } from "next/server";
import { z } from "zod";
import { getPrismaClient } from "@/lib/prisma";
import { Prisma } from "@/generated/prisma";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";

const newsletterPayloadSchema = z.object({
  email: z.string().trim().email().max(320),
});

export async function POST(request: Request) {
  try {
    const ip = getClientIp(request);
    const limit = checkRateLimit({
      key: `newsletter:${ip}`,
      limit: 12,
      windowMs: 60_000,
    });

    if (!limit.allowed) {
      return NextResponse.json(
        { error: "Too many requests. Please try again shortly." },
        {
          status: 429,
          headers: {
            "Retry-After": String(Math.ceil(limit.retryAfterMs / 1000)),
          },
        }
      );
    }

    const json = await request.json();
    const parsed = newsletterPayloadSchema.safeParse(json);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid newsletter payload." },
        { status: 400 }
      );
    }

    const { email } = parsed.data;
    const prisma = getPrismaClient();

    let alreadySubscribed = false;

    try {
      await prisma.newsletterSubscriber.create({
        data: {
          email,
        },
      });
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === "P2002"
      ) {
        alreadySubscribed = true;
      } else {
        throw error;
      }
    }

    return NextResponse.json(
      { ok: true, alreadySubscribed },
      { status: alreadySubscribed ? 200 : 201 }
    );
  } catch (error) {
    console.error("Newsletter submission failed", error);
    return NextResponse.json(
      { error: "Unable to subscribe right now." },
      { status: 500 }
    );
  }
}
