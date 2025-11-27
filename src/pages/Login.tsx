import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card } from '@/components/ui/card';
import { toast } from 'sonner';
import { Loader2, GraduationCap } from 'lucide-react';

export default function Login() {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const performLogin = async (emailValue: string, senhaValue: string) => {
    if (!emailValue || !senhaValue) {
      toast.error('Preencha todos os campos');
      return;
    }

    setLoading(true);
    
    try {
      const success = await login(emailValue, senhaValue);
      
      if (success) {
        toast.success('Login realizado com sucesso!');
        navigate('/dashboard');
      } else {
        toast.error('Email ou senha inválidos');
      }
    } catch (error) {
      toast.error('Erro ao fazer login. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await performLogin(email, senha);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/5 via-background to-secondary/5 p-4">
      <Card className="w-full max-w-md p-8 shadow-xl">
        <div className="flex flex-col items-center mb-8">
          <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mb-4">
            <GraduationCap className="w-10 h-10 text-primary-foreground" />
          </div>
          <h1 className="text-3xl font-bold text-foreground">Sistema de Gestão</h1>
          <p className="text-muted-foreground mt-2">Faça login para continuar</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              placeholder="seu@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={loading}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="senha">Senha</Label>
            <Input
              id="senha"
              type="password"
              placeholder="••••••••"
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              disabled={loading}
            />
          </div>

          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
            Entrar
          </Button>

          <div className="mt-6 p-4 bg-muted rounded-lg space-y-3">
            <p className="font-medium text-sm mb-3 text-muted-foreground">Contas de teste:</p>
            
            <div className="flex items-center justify-between gap-2 p-3 bg-background rounded-md">
              <div className="flex-1">
                <p className="font-medium text-sm text-foreground">Gestor de Rede</p>
                <p className="text-xs text-muted-foreground">gestor.rede@exemplo.com</p>
              </div>
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={() => performLogin('gestor.rede@exemplo.com', 'Senha@123')}
                disabled={loading}
              >
                Login
              </Button>
            </div>

            <div className="flex items-center justify-between gap-2 p-3 bg-background rounded-md">
              <div className="flex-1">
                <p className="font-medium text-sm text-foreground">Gestor de Escola</p>
                <p className="text-xs text-muted-foreground">gestor.escola@exemplo.com</p>
              </div>
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={() => performLogin('gestor.escola@exemplo.com', 'Senha@123')}
                disabled={loading}
              >
                Login
              </Button>
            </div>

            <div className="flex items-center justify-between gap-2 p-3 bg-background rounded-md">
              <div className="flex-1">
                <p className="font-medium text-sm text-foreground">Fiscal</p>
                <p className="text-xs text-muted-foreground">fiscal@exemplo.com</p>
              </div>
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={() => performLogin('fiscal@exemplo.com', 'Senha@123')}
                disabled={loading}
              >
                Login
              </Button>
            </div>

            <p className="text-xs text-muted-foreground text-center mt-2">Senha: Senha@123</p>
          </div>
        </form>
      </Card>
    </div>
  );
}
