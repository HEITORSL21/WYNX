import { NextResponse } from "next/server";
import { randomUUID } from "crypto";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { planId, billing, email } = body;

    // Validar dados
    if (!planId || !billing) {
      return NextResponse.json(
        { error: "Plan ID and billing period are required" },
        { status: 400 }
      );
    }

    // Simular processamento
    await new Promise(resolve => setTimeout(resolve, 800));

    // Gerar session ID único
    const sessionId = `chk_${randomUUID().slice(0, 8)}_${Date.now()}`;
    
    // URLs baseadas no plano
    const planUrls: Record<string, string> = {
      starter: `/signup?plan=starter&billing=${billing}&session=${sessionId}`,
      business: `/signup?plan=business&billing=${billing}&session=${sessionId}`,
      enterprise: `/contato?plan=enterprise&session=${sessionId}&source=checkout`
    };

    const checkoutUrl = planUrls[planId] || `/signup?plan=${planId}&billing=${billing}`;

    // Log da transação (em produção, salvaria no banco)
    console.log(`[CHECKOUT] Nova transação iniciada:`, {
      sessionId,
      planId,
      billing,
      email,
      timestamp: new Date().toISOString(),
      userAgent: request.headers.get('user-agent')
    });

    return NextResponse.json({
      success: true,
      sessionId,
      checkoutUrl,
      message: "Checkout iniciado com sucesso",
      nextSteps: "Você será redirecionado para a página de pagamento",
      details: {
        planId,
        billing,
        expiresAt: new Date(Date.now() + 30 * 60 * 1000).toISOString(), // 30 minutos
        allowRetry: true
      }
    });

  } catch (error) {
    console.error("[CHECKOUT ERROR]", error);
    
    return NextResponse.json(
      { 
        success: false, 
        error: "Erro ao processar checkout",
        message: "Por favor, tente novamente ou entre em contato com o suporte"
      },
      { status: 500 }
    );
  }
}

// Método GET para verificar status (opcional)
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const sessionId = searchParams.get('sessionId');

  if (!sessionId) {
    return NextResponse.json(
      { error: "Session ID required" },
      { status: 400 }
    );
  }

  // Simular verificação de status
  return NextResponse.json({
    sessionId,
    status: "pending",
    createdAt: new Date().toISOString(),
    canRetry: true
  });
}