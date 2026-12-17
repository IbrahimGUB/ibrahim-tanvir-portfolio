import { NextResponse } from 'next/server';
import { Resend } from 'resend';
import { z } from 'zod';
import { readLocalMessages, writeLocalMessages } from '@/lib/localCmsStore';
import { isSupabaseConfigured } from '@/lib/supabase/config';
import { createSupabaseServerClient } from '@/lib/supabase/server';

const contactSchema = z.object({
  name: z.string().trim().min(2, 'Please provide your name.').max(120),
  email: z.string().trim().email('Please provide a valid email address.').max(160),
  affiliation: z.string().trim().max(160).optional().default(''),
  subject: z.string().trim().min(3, 'Please provide a brief subject.').max(180),
  message: z.string().trim().min(10, 'Message must be at least 10 characters.').max(4000),
  website: z.string().optional().default(''),
});

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = contactSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? 'Invalid inquiry payload.' },
        { status: 400 }
      );
    }

    const { name, email, affiliation, subject, message, website } = parsed.data;

    if (website && website.trim().length > 0) {
      return NextResponse.json({ ok: true, delivered: true });
    }

    const supabaseReady = isSupabaseConfigured();
    const resendKey = process.env.RESEND_API_KEY;
    const resendReady = Boolean(resendKey && !resendKey.includes('your_resend_api_key'));
    const localInboxReady = !supabaseReady && !process.env.VERCEL;

    if (!supabaseReady && !resendReady && !localInboxReady) {
      return NextResponse.json(
        {
          error:
            'Contact backend is not configured yet. Add RESEND_API_KEY and/or Supabase keys in Vercel Environment Variables.',
          needsSetup: true,
        },
        { status: 503 }
      );
    }

    let savedToDb = false;
    let emailed = false;

    if (supabaseReady) {
      const supabase = await createSupabaseServerClient();
      const { error: dbError } = await supabase.from('contact_messages').insert({
        name,
        email,
        affiliation,
        subject,
        message,
      });
      if (!dbError) {
        savedToDb = true;
      }
    } else if (localInboxReady) {
      const existing = await readLocalMessages();
      existing.unshift({
        id: `msg-${Date.now().toString(36)}`,
        name,
        email,
        affiliation,
        subject,
        message,
        isRead: false,
        createdAt: new Date().toISOString(),
      });
      await writeLocalMessages(existing);
      savedToDb = true;
    }

    if (resendReady && resendKey) {
      const resend = new Resend(resendKey);
      const toEmail = process.env.CONTACT_TO_EMAIL || 'ibrahimtanvir680@gmail.com';
      const fromEmail =
        process.env.CONTACT_FROM_EMAIL || 'Portfolio Inquiry <onboarding@resend.dev>';

      const { error: emailError } = await resend.emails.send({
        from: fromEmail,
        to: [toEmail],
        replyTo: email,
        subject: `[Academic Portfolio] ${subject}`,
        text: `Name: ${name}\nEmail: ${email}\nAffiliation: ${affiliation || 'N/A'}\n\n${message}`,
        html: `
          <div style="font-family: Georgia, serif; color: #18181B; max-width: 600px; line-height: 1.6;">
            <p style="font-family: monospace; font-size: 12px; color: #0F766E; text-transform: uppercase;">
              Portfolio Contact Inquiry
            </p>
            <h2 style="margin: 4px 0 16px;">${escapeHtml(subject)}</h2>
            <p><strong>From:</strong> ${escapeHtml(name)} (&lt;${escapeHtml(email)}&gt;)</p>
            <p><strong>Affiliation:</strong> ${escapeHtml(affiliation || 'Not specified')}</p>
            <hr style="border: 0; border-top: 1px solid #E5E7EB; margin: 16px 0;" />
            <p style="white-space: pre-wrap;">${escapeHtml(message)}</p>
          </div>
        `,
      });

      if (!emailError) {
        emailed = true;
      }
    }

    if (!savedToDb && !emailed) {
      return NextResponse.json(
        { error: 'Failed to deliver inquiry via database or email provider.' },
        { status: 500 }
      );
    }

    return NextResponse.json({ ok: true, savedToDb, emailed }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: 'Unable to process inquiry request.' },
      { status: 400 }
    );
  }
}
