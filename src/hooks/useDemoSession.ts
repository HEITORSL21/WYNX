import { useState, useEffect, useCallback } from 'react';

interface DemoSession {
  sessionId: string;
  expiresAt: string;
  features: string[];
  limits: {
    maxUsers: number;
    maxAudits: number;
    expiresIn: string;
  };
}

interface UseDemoSessionReturn {
  session: DemoSession | null;
  isLoading: boolean;
  error: string | null;
  startSession: () => Promise<void>;
  stopSession: () => Promise<void>;
  isPlaying: boolean;
  setIsPlaying: (playing: boolean) => void;
  activeDemo: number;
  setActiveDemo: (index: number) => void;
}

export function useDemoSession(): UseDemoSessionReturn {
  const [session, setSession] = useState<DemoSession | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [activeDemo, setActiveDemo] = useState(0);

  const startSession = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    
    try {
      const response = await fetch('/api/demo/start', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
      });
      
      if (!response.ok) {
        throw new Error('Falha ao iniciar sessão de demonstração');
      }
      
      const data = await response.json();
      setSession(data);
      
      // Registrar evento de analytics
      fetch('/api/analytics/event', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          event: 'demo_session_started',
          sessionId: data.sessionId,
          timestamp: new Date().toISOString()
        })
      }).catch(console.error);
      
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro desconhecido');
      console.error('Erro ao iniciar sessão:', err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const stopSession = useCallback(async () => {
    if (!session) return;
    
    try {
      await fetch('/api/demo/stop', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sessionId: session.sessionId })
      });
      
      // Registrar evento de analytics
      fetch('/api/analytics/event', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          event: 'demo_session_ended',
          sessionId: session.sessionId,
          timestamp: new Date().toISOString()
        })
      }).catch(console.error);
      
    } catch (err) {
      console.error('Erro ao finalizar sessão:', err);
    } finally {
      setSession(null);
      setIsPlaying(false);
      setActiveDemo(0);
    }
  }, [session]);

  // Limpar sessão ao desmontar
  useEffect(() => {
    return () => {
      if (session) {
        stopSession().catch(console.error);
      }
    };
  }, [session, stopSession]);

  return {
    session,
    isLoading,
    error,
    startSession,
    stopSession,
    isPlaying,
    setIsPlaying,
    activeDemo,
    setActiveDemo
  };
}