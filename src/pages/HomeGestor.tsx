import { useNavigate } from 'react-router-dom';
import { Users, ClipboardList, FileText, Settings, BarChart3, LogOut, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { useAuth } from '@/contexts/AuthContext';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export default function HomeGestor() {
  const { usuario, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const menuItems = [
    {
      title: 'Gestão de Usuários',
      description: 'Gerencie usuários e atribua perfis',
      icon: Users,
      onClick: () => navigate('/gestao-usuarios'),
      variant: 'default' as const,
    },
    {
      title: 'Relatório de Fiscalizações',
      description: 'Visualize relatórios consolidados',
      icon: FileText,
      onClick: () => navigate('/relatorio-fiscalizacoes'),
      variant: 'default' as const,
    },
    {
      title: 'Configurações de Fiscalização',
      description: 'Configure parâmetros do sistema',
      icon: Settings,
      onClick: () => navigate('/configuracoes-fiscalizacao'),
      variant: 'default' as const,
    },
    {
      title: 'Análises e Estatísticas',
      description: 'Dashboards e métricas gerenciais',
      icon: BarChart3,
      onClick: () => navigate('/dashboard'),
      variant: 'default' as const,
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b sticky top-0 z-50" style={{ boxShadow: 'var(--shadow-card)' }}>
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-primary text-primary-foreground">
              <span className="text-lg font-bold">CF</span>
            </div>
            <div>
              <h1 className="font-bold text-foreground">CREF22 / ES</h1>
              <p className="text-xs text-muted-foreground">Painel do Gestor</p>
            </div>
          </div>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon">
                <User className="h-5 w-5" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56 bg-popover z-50">
              <DropdownMenuLabel>
                <div>
                  <p className="font-medium">{usuario?.nome}</p>
                  <p className="text-xs text-muted-foreground">{usuario?.email}</p>
                  <p className="text-xs text-muted-foreground mt-1">Perfil: {usuario?.perfil}</p>
                </div>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => navigate('/minha-conta')}>
                <User className="mr-2 h-4 w-4" />
                Minha Conta
              </DropdownMenuItem>
              <DropdownMenuItem onClick={handleLogout}>
                <LogOut className="mr-2 h-4 w-4" />
                Sair
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </header>

      {/* Content */}
      <main className="container mx-auto px-4 py-6 space-y-6">
        {/* Welcome */}
        <div>
          <h2 className="text-2xl font-bold text-foreground">Olá, {usuario?.nome}!</h2>
          <p className="text-muted-foreground">Bem-vindo ao painel de gestão</p>
        </div>

        {/* Menu Grid */}
        <div className="grid md:grid-cols-2 gap-4">
          {menuItems.map((item) => (
            <Card
              key={item.title}
              className="p-6 cursor-pointer transition-all hover:scale-105"
              onClick={item.onClick}
              style={{ boxShadow: 'var(--shadow-card)' }}
            >
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-lg bg-primary text-primary-foreground">
                  <item.icon className="h-6 w-6" />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-lg mb-1">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Quick Actions */}
        <section className="space-y-3">
          <h3 className="text-lg font-semibold text-foreground">Ações Rápidas</h3>
          <div className="grid gap-3 md:grid-cols-3">
            <Button 
              variant="outline" 
              className="h-auto py-4 flex-col gap-2"
              onClick={() => navigate('/fiscalizacoes')}
            >
              <ClipboardList className="h-6 w-6" />
              <span>Ver Todas Fiscalizações</span>
            </Button>
            <Button 
              variant="outline" 
              className="h-auto py-4 flex-col gap-2"
              onClick={() => navigate('/pesquisar-profissional')}
            >
              <Users className="h-6 w-6" />
              <span>Pesquisar Profissional</span>
            </Button>
            <Button 
              variant="outline" 
              className="h-auto py-4 flex-col gap-2"
              onClick={() => navigate('/pesquisar-estabelecimento')}
            >
              <FileText className="h-6 w-6" />
              <span>Pesquisar Estabelecimento</span>
            </Button>
          </div>
        </section>
      </main>
    </div>
  );
}
