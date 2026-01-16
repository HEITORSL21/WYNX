import { NextResponse } from "next/server";
import { randomUUID } from "crypto";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email, company, companySize, source } = body;

    // Validação básica
    if (!email || !email.includes("@")) {
      return NextResponse.json(
        { error: "Por favor, insira um e-mail válido" },
        { status: 400 }
      );
    }

    // Simular delay de processamento
    await new Promise(resolve => setTimeout(resolve, 500));

    // Gerar session ID único
    const sessionId = `trial_${randomUUID().slice(0, 8)}_${Date.now().toString(36)}`;
    
    // Data de expiração (14 dias a partir de agora)
    const expiresAt = new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString();

    // URL de onboarding
    const onboardingUrl = `/app/dashboard?trial=${sessionId}&onboarding=start`;

    // Log da criação do trial (em produção, salvaria no banco de dados)
    console.log(`[TRIAL API] Novo trial criado:`, {
      sessionId,
      email,
      company,
      companySize,
      source,
      expiresAt,
      timestamp: new Date().toISOString(),
      userAgent: request.headers.get('user-agent')
    });

    return NextResponse.json({
      success: true,
      sessionId,
      expiresAt,
      email,
      onboardingUrl,
      message: "Trial iniciado com sucesso!",
      welcome: {
        steps: [
          "Tour inicial pelo dashboard",
          "Configuração do seu primeiro projeto",
          "Importação de dados de demonstração",
          "Agendamento de onboarding com especialista (opcional)"
        ],
        resources: [
          { title: "Documentação", url: "/docs" },
          { title: "Vídeos tutoriais", url: "/tutoriais" },
          { title: "Comunidade", url: "/comunidade" }
        ]
      }
    });

  } catch (error) {
    console.error("[TRIAL API ERROR]", error);
    
    return NextResponse.json(
      { 
        success: false,
        error: "Erro ao processar sua solicitação",
        message: "Por favor, tente novamente ou entre em contato com o suporte"
      },
      { status: 500 }
    );
  }
}

// Método GET para verificar status do trial
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const sessionId = searchParams.get('sessionId');

  if (!sessionId) {
    return NextResponse.json(
      { error: "Session ID required" },
      { status: 400 }
    );
  }

  // Simular verificação de trial
  return NextResponse.json({
    sessionId,
    active: true,
    daysRemaining: Math.floor(Math.random() * 14) + 1,
    plan: "trial",
    features: ["dashboard", "audits", "reports", "team"],
    limits: {
      users: 10,
      audits: 100,
      storage: "5GB"
    }
  });
}