import { NextRequest, NextResponse } from 'next/server';

type AnalyticsEvent = {
  event: string;
  page?: string;
  timestamp?: string;
  stepId?: string;
  cta?: string;
  [key: string]: any;
};

export async function POST(req: NextRequest) {
  try {
    const body: AnalyticsEvent = await req.json();
    
    // Log do evento (em produção, enviar para Google Analytics, Mixpanel, etc.)
    console.log('📊 [ANALYTICS EVENT - COMO FUNCIONA]:', {
      ...body,
      timestamp: body.timestamp || new Date().toISOString(),
      userAgent: req.headers.get('user-agent'),
      referer: req.headers.get('referer'),
      ip: req.headers.get('x-forwarded-for') || req.ip,
    });

    // Em produção, você enviaria para:
    // 1. Google Analytics 4
    // 2. Mixpanel / Amplitude
    // 3. Segment
    // 4. Seu próprio banco de dados

    return NextResponse.json({ 
      ok: true, 
      message: 'Event logged successfully',
      eventId: `evt_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
    }, { status: 200 });
    
  } catch (error) {
    console.warn('Failed to log analytics event:', error);
    
    // Sempre retornar sucesso para não quebrar o fluxo do usuário
    return NextResponse.json({ 
      ok: true, 
      message: 'Event logged (degraded mode)' 
    }, { status: 200 });
  }
}