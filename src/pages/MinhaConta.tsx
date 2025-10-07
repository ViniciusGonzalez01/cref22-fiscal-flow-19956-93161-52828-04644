import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, User, Mail, Shield, Save } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card } from '@/components/ui/card';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from 'sonner';

export default function MinhaConta() {
  const navigate = useNavigate();
  const { usuario } = useAuth();
  const [nome, setNome] = useState(usuario?.nome || '');
  const [email, setEmail] = useState(usuario?.email || '');
  const [loading, setLoading] = useState(false);

  const handleSalvar = () => {
    setLoading(true);
    setTimeout(() => {
      toast.success('Dados atualizados com sucesso!');
      setLoading(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b sticky top-0 z-50" style={{ boxShadow: 'var(--shadow-card)' }}>
        <div className="container mx-auto px-4 py-3 flex items-center gap-3">
          <Button variant="ghost" size="icon" onClick={() => navigate('/dashboard')}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div>
            <h1 className="font-bold text-foreground">Minha Conta</h1>
            <p className="text-xs text-muted-foreground">Gerencie suas informações</p>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="container mx-auto px-4 py-6 max-w-2xl space-y-6">
        {/* Informações do Perfil */}
        <Card className="p-6 space-y-4">
          <div className="flex items-center gap-2 text-primary mb-4">
            <User className="h-5 w-5" />
            <h2 className="text-lg font-bold">Informações Pessoais</h2>
          </div>

          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="nome">Nome Completo</Label>
              <Input
                id="nome"
                value={nome}
                onChange={(e) => setNome(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">E-mail</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pl-9"
                />
              </div>
            </div>
          </div>
        </Card>

        {/* Informações do Perfil de Acesso */}
        <Card className="p-6">
          <div className="flex items-center gap-2 text-primary mb-4">
            <Shield className="h-5 w-5" />
            <h2 className="text-lg font-bold">Perfil de Acesso</h2>
          </div>

          <div className="bg-muted p-4 rounded-md">
            <p className="text-sm text-muted-foreground mb-1">Seu perfil atual:</p>
            <p className="text-lg font-semibold text-foreground">{usuario?.perfil}</p>
          </div>

          <p className="text-xs text-muted-foreground mt-3">
            Para alterar seu perfil de acesso, entre em contato com o administrador do sistema.
          </p>
        </Card>

        {/* Botão Salvar */}
        <Button 
          onClick={handleSalvar} 
          disabled={loading}
          className="w-full"
        >
          <Save className="mr-2 h-4 w-4" />
          {loading ? 'Salvando...' : 'Salvar Alterações'}
        </Button>
      </main>
    </div>
  );
}
