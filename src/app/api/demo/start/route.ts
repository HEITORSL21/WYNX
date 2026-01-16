import { NextResponse } from 'next/server';

export async function POST() {
  // Gerar ID de sessão único
  const sessionId = `demo_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  
  // Expiração em 14 dias
  const expiresAt = new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString();
  
  // Log da sessão (simulando)
  console.log(`[DEMO API] Nova sessão iniciada: ${sessionId}`);
  
  // Simular delay de rede
  await new Promise(resolve => setTimeout(resolve, 500));
  
  return NextResponse.json({ 
    sessionId, 
    expiresAt,
    message: "Sessão de demonstração iniciada com sucesso",
    features: ["dashboard", "auditorias", "gestao_equipe"],
    limits: {
      maxUsers: 5,
      maxAudits: 100,
      expiresIn: "14 dias"
    }
  }, { 
    status: 200,
    headers: {
      'Cache-Control': 'no-store'
    }
  });
}

// Método opcional para parar a sessão
export async function DELETE(request: Request) {
  try {
    const { sessionId } = await request.json();
    
    console.log(`[DEMO API] Sessão finalizada: ${sessionId}`);
    
    return NextResponse.json({ 
      success: true,
      message: "Sessão de demonstração finalizada"
    });
  } catch (error) {
    return NextResponse.json({ 
      success: false,
      error: "Erro ao finalizar sessão"
    }, { status: 400 });
  }
}