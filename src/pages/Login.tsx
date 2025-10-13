import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, EyeOff, LogIn } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card } from '@/components/ui/card';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from 'sonner';
import logoCref from '@/assets/logo-cref.png';

export default function Login() {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email || !senha) {
      toast.error('Preencha todos os campos');
      return;
    }

    setLoading(true);
    
    try {
      const success = await login(email, senha);
      
      if (success) {
        toast.success('Login realizado com sucesso!');
        navigate('/dashboard');
      } else {
        toast.error('Credenciais inválidas');
      }
    } catch (error) {
      toast.error('Erro ao fazer login');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4" style={{ background: 'var(--gradient-primary)' }}>
      <div className="w-full max-w-md space-y-6">
        <div className="text-center space-y-2">
          <div className="inline-flex items-center justify-center mb-4">
            <img src={logoCref} alt="CREF 22/ES" className="h-24 w-auto object-contain rounded-lg bg-white p-2" />
          </div>
          <h1 className="text-3xl font-bold text-card">CREF22 / ES</h1>
          <p className="text-card/90">Sistema de Fiscalização</p>
        </div>

        <Card className="p-6" style={{ boxShadow: 'var(--shadow-elevated)' }}>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">E-mail</Label>
              <Input
                id="email"
                type="email"
                placeholder="seu.email@cref22.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={loading}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="senha">Senha</Label>
              <div className="relative">
                <Input
                  id="senha"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="••••••••"
                  value={senha}
                  onChange={(e) => setSenha(e.target.value)}
                  disabled={loading}
                  className="pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <Button 
              type="submit" 
              className="w-full" 
              disabled={loading}
            >
              {loading ? (
                <>Autenticando...</>
              ) : (
                <>
                  <LogIn className="mr-2 h-4 w-4" />
                  Entrar
                </>
              )}
            </Button>

            <div className="text-center">
              <a href="#" className="text-sm text-primary hover:underline">
                Esqueci minha senha
              </a>
            </div>
          </form>

          <div className="mt-6 p-3 bg-muted rounded-md text-xs space-y-2">
            <p className="font-medium mb-2 text-muted-foreground">Contas de teste:</p>
            
            <div className="flex items-center justify-between gap-2 p-2 bg-background rounded">
              <div>
                <p className="font-medium text-foreground">Fiscal</p>
                <p className="text-muted-foreground">fiscal.teste@cref22.com</p>
              </div>
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={() => {
                  setEmail('fiscal.teste@cref22.com');
                  setSenha('Teste@123');
                  setTimeout(() => {
                    handleSubmit(new Event('submit') as any);
                  }, 100);
                }}
                disabled={loading}
              >
                Login
              </Button>
            </div>

            <div className="flex items-center justify-between gap-2 p-2 bg-background rounded">
              <div>
                <p className="font-medium text-foreground">Gestor</p>
                <p className="text-muted-foreground">gestor.teste@cref22.com</p>
              </div>
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={() => {
                  setEmail('gestor.teste@cref22.com');
                  setSenha('Teste@123');
                  setTimeout(() => {
                    handleSubmit(new Event('submit') as any);
                  }, 100);
                }}
                disabled={loading}
              >
                Login
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
