import { NextRequest, NextResponse } from 'next/server';
import { randomUUID } from 'crypto';

type ContactBody = {
  name?: string;
  email?: string;
  phone?: string;
  company?: string;
  subject?: string;
  message?: string;
  honeypot?: string;
};

// Rate limiting mock
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000; // 15 minutos
const RATE_LIMIT_MAX_REQUESTS = 10; // Máximo de 10 requisições por IP no período

// Armazenamento em memória para rate limiting
const requestStore = new Map<
  string,
  { count: number; firstRequest: number; lastRequest: number }
>();

export async function POST(req: NextRequest) {
  try {
    const ip = req.headers.get('x-forwarded-for') || req.ip || 'unknown';
    const body: ContactBody = await req.json();

    // Verificar honeypot
    if (body.honeypot && body.honeypot.trim() !== '') {
      console.warn(`[HONEYPOT] Spam detected from IP: ${ip}`);
      return NextResponse.json(
        { ok: false, error: 'Spam detected' },
        { status: 400 }
      );
    }

    // Rate limiting básico
    const now = Date.now();
    const ipData = requestStore.get(ip);

    if (ipData) {
      // Resetar contador se a janela de tempo expirou
      if (now - ipData.firstRequest > RATE_LIMIT_WINDOW_MS) {
        requestStore.set(ip, {
          count: 1,
          firstRequest: now,
          lastRequest: now,
        });
      } else if (ipData.count >= RATE_LIMIT_MAX_REQUESTS) {
        return NextResponse.json(
          { ok: false, error: 'Too many requests. Please try again later.' },
          { status: 429 }
        );
      } else {
        requestStore.set(ip, {
          count: ipData.count + 1,
          firstRequest: ipData.firstRequest,
          lastRequest: now,
        });
      }
    } else {
      requestStore.set(ip, {
        count: 1,
        firstRequest: now,
        lastRequest: now,
      });
    }

    // Validar campos obrigatórios
    const name = (body.name || '').trim();
    const email = (body.email || '').trim().toLowerCase();
    const message = (body.message || '').trim();

    if (!name || !email || !message) {
      return NextResponse.json(
        { ok: false, error: 'Missing required fields: name, email, message' },
        { status: 400 }
      );
    }

    // Validar formato do email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { ok: false, error: 'Invalid email format' },
        { status: 400 }
      );
    }

    // Validar tamanho da mensagem
    if (message.length < 10) {
      return NextResponse.json(
        { ok: false, error: 'Message must be at least 10 characters' },
        { status: 400 }
      );
    }

    // Simular envio de email
    const contactId = `ct_${randomUUID().slice(0, 8)}`;
    const timestamp = new Date().toISOString();

    console.log('\n📧 [CONTACT FORM SUBMISSION]');
    console.log(`ID: ${contactId}`);
    console.log(`Time: ${timestamp}`);
    console.log(`From: ${name} <${email}>`);
    console.log(`Phone: ${body.phone || 'N/A'}`);
    console.log(`Company: ${body.company || 'N/A'}`);
    console.log(`Subject: ${body.subject || 'N/A'}`);
    console.log(`Message: ${message.substring(0, 100)}...`);
    console.log(`To: heitorsilvalima21@gmail.com`);
    console.log('---\n');

    // Em produção, aqui você integraria com:
    // - SendGrid / AWS SES / Nodemailer para enviar email
    // - Banco de dados para armazenar o lead
    // - Sistema de CRM para follow-up

    return NextResponse.json(
      {
        ok: true,
        id: contactId,
        message: 'Mensagem enviada com sucesso!',
        timestamp,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error processing contact form:', error);
    return NextResponse.json(
      { ok: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}