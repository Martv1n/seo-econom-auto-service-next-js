import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

const bookingSchema = z.object({
  name: z.string().trim().min(2).max(80),
  phone: z
    .string()
    .trim()
    .regex(/^[+\d\s()-]{10,20}$/),
  car: z.string().trim().min(2).max(80),
  service: z.string().trim().min(2).max(100),
  date: z.string().trim().min(1),
  comment: z.string().trim().max(500).optional().default(""),
  website: z.string().max(0).optional(),
});

const requestLog = new Map<string, number[]>();
const WINDOW_MS = 15 * 60 * 1000;
const MAX_REQUESTS = 5;

export async function POST(request: NextRequest) {
  const forwarded = request.headers.get("x-forwarded-for");
  const ip = forwarded?.split(",")[0]?.trim() ?? "local";
  const now = Date.now();
  const recent = (requestLog.get(ip) ?? []).filter(
    (time) => now - time < WINDOW_MS,
  );

  if (recent.length >= MAX_REQUESTS) {
    return NextResponse.json(
      { message: "Zbyt wiele prób. Spróbuj ponownie za 15 minut." },
      { status: 429 },
    );
  }

  try {
    const body = await request.json();
    const result = bookingSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        { message: "Sprawdź poprawność wypełnionych pól." },
        { status: 400 },
      );
    }

    if (result.data.website) {
      return NextResponse.json({ ok: true });
    }

    recent.push(now);
    requestLog.set(ip, recent);

    const webhookUrl = process.env.BOOKING_WEBHOOK_URL;

    if (webhookUrl) {
      const delivery = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source: "econom-auto-service.pl",
          createdAt: new Date().toISOString(),
          ...result.data,
        }),
        signal: AbortSignal.timeout(8_000),
      });

      if (!delivery.ok) {
        throw new Error(`Booking delivery failed: ${delivery.status}`);
      }
    } else {
      console.info("New booking request", {
        ...result.data,
        phone: result.data.phone.replace(/\d(?=\d{2})/g, "*"),
      });
    }

    return NextResponse.json({
      ok: true,
      message: "Zgłoszenie zostało przyjęte. Wkrótce do Ciebie zadzwonimy.",
    });
  } catch {
    return NextResponse.json(
      { message: "Nie udało się wysłać zgłoszenia. Zadzwoń do nas." },
      { status: 500 },
    );
  }
}
