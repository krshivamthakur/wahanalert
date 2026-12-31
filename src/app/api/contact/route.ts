import { NextResponse } from "next/server";
import { z } from "zod";
import { OWNER_INBOX_EMAIL, sendMail } from "@/lib/mail/mailer";

const contactSchema = z.object({
  name: z.string().trim().min(2).max(100),
  contact: z.string().trim().min(3).max(120),
  inquiryType: z.string().trim().min(2).max(80),
  message: z.string().trim().min(5).max(1500),
});

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Please fill all required fields." }, { status: 400 });
  }

  const mail = await sendMail({
    to: OWNER_INBOX_EMAIL,
    subject: `[WahanAlert Inquiry] ${parsed.data.inquiryType} from ${parsed.data.name}`,
    text: `Name: ${parsed.data.name}\nContact: ${parsed.data.contact}\nType: ${parsed.data.inquiryType}\n\n${parsed.data.message}`,
    html: `
      <div style="font-family:Arial,sans-serif;max-width:560px;border:1px solid #e2e8f0;border-top:4px solid #f97316;border-radius:8px;padding:20px;">
        <h2 style="margin:0 0 12px;">New Contact Inquiry</h2>
        <p><strong>Name:</strong> ${parsed.data.name}</p>
        <p><strong>Phone / Email:</strong> ${parsed.data.contact}</p>
        <p><strong>Inquiry Type:</strong> ${parsed.data.inquiryType}</p>
        <p><strong>Message:</strong><br/>${parsed.data.message}</p>
      </div>
    `,
  });

  return NextResponse.json({ ok: true, mailId: mail.id, status: mail.status }, { status: 201 });
}
