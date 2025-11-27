import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { GraduationCap } from 'lucide-react';

export default function Index() {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/dashboard');
    }
  }, [isAuthenticated, navigate]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-primary/10 via-background to-secondary/10 p-4">
      <div className="text-center space-y-6 max-w-2xl">
        <div className="flex justify-center">
          <div className="w-24 h-24 bg-primary rounded-full flex items-center justify-center">
            <GraduationCap className="w-16 h-16 text-primary-foreground" />
          </div>
        </div>
        
        <h1 className="text-5xl font-bold text-foreground">
          Sistema de Gestão Educacional
        </h1>
        
        <p className="text-xl text-muted-foreground">
          Gerencie planos, assinaturas e muito mais em um único lugar
        </p>

        <div className="flex gap-4 justify-center">
          <Button size="lg" onClick={() => navigate('/login')}>
            Fazer Login
          </Button>
        </div>
      </div>
    </div>
  );
}
