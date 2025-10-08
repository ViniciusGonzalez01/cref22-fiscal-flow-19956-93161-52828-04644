import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ClipboardList, Calendar, AlertTriangle, Building2, Map, Search
} from 'lucide-react';
import { StatsCard } from '@/components/StatsCard';
import { FiscalizacaoCard } from '@/components/FiscalizacaoCard';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/contexts/AuthContext';
import { mockStats, mockFiscalizacoes } from '@/data/mockData';

export default function Dashboard() {
  const { usuario } = useAuth();
  const navigate = useNavigate();
  const [filter, setFilter] = useState<string | null>(null);

  const fiscalizacoesAgendadas = mockFiscalizacoes.filter(f => f.status === 'Agendada');
  const ultimasFiscalizacoes = mockFiscalizacoes
    .filter(f => f.status === 'Concluída' || f.status === 'Retorno Agendado')
    .slice(0, 3);

  const handleCardClick = (type: string) => {
    setFilter(type);
  };

  return (
    <div className="container mx-auto px-3 sm:px-4 md:px-6 py-4 md:py-6 space-y-4 md:space-y-6 max-w-7xl">
      {/* Welcome Section */}
      <div>
        <h2 className="text-xl md:text-2xl font-bold text-foreground">Olá, {usuario?.nome}!</h2>
        <p className="text-sm md:text-base text-muted-foreground">Confira suas fiscalizações e métricas</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
        <StatsCard
          title="Total Fiscalizações"
          value={mockStats.totalFiscalizacoes}
          icon={ClipboardList}
          variant="default"
          onClick={() => handleCardClick('total')}
        />
        <StatsCard
          title="Agendadas"
          value={mockStats.agendadas}
          icon={Calendar}
          variant="warning"
          onClick={() => handleCardClick('agendadas')}
        />
        <StatsCard
          title="Autuações"
          value={mockStats.autuacoes}
          icon={AlertTriangle}
          variant="destructive"
          onClick={() => handleCardClick('autuacoes')}
        />
        <StatsCard
          title="Empresas Ativas"
          value={mockStats.empresasAtivas}
          icon={Building2}
          variant="success"
          onClick={() => handleCardClick('empresas')}
        />
      </div>

      {/* Próximas Fiscalizações */}
      <section className="space-y-3">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <h3 className="text-base md:text-lg font-semibold text-foreground">Suas Próximas Fiscalizações</h3>
          <Button 
            variant="outline" 
            size="sm"
            className="text-xs md:text-sm w-full sm:w-auto"
            onClick={() => navigate('/fiscalizacoes')}
          >
            Ver todas
          </Button>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {fiscalizacoesAgendadas.map((fisc) => (
            <FiscalizacaoCard
              key={fisc.id}
              fiscalizacao={fisc}
              onClick={() => navigate(`/fiscalizacao/${fisc.id}`)}
            />
          ))}
        </div>
        {fiscalizacoesAgendadas.length === 0 && (
          <p className="text-center text-muted-foreground py-8">Nenhuma fiscalização agendada</p>
        )}
      </section>

      {/* Últimas Fiscalizações */}
      <section className="space-y-3">
        <h3 className="text-base md:text-lg font-semibold text-foreground">Suas Últimas Fiscalizações</h3>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {ultimasFiscalizacoes.map((fisc) => (
            <FiscalizacaoCard
              key={fisc.id}
              fiscalizacao={fisc}
              onClick={() => navigate(`/fiscalizacao/${fisc.id}`)}
            />
          ))}
        </div>
      </section>

      {/* Quick Actions */}
      <section className="space-y-3">
        <h3 className="text-base md:text-lg font-semibold text-foreground">Ações Rápidas</h3>
        <div className="grid gap-3 grid-cols-2 lg:grid-cols-4">
          <Button 
            className="h-auto py-3 md:py-4 flex-col gap-1 md:gap-2" 
            onClick={() => navigate('/nova-fiscalizacao')}
          >
            <ClipboardList className="h-5 w-5 md:h-6 md:w-6" />
            <span className="text-xs md:text-sm">Registrar Visita</span>
          </Button>
          <Button 
            variant="outline" 
            className="h-auto py-3 md:py-4 flex-col gap-1 md:gap-2"
            onClick={() => navigate('/rota-fiscalizacoes')}
          >
            <Map className="h-5 w-5 md:h-6 md:w-6" />
            <span className="text-xs md:text-sm">Ver Rotas</span>
          </Button>
          <Button 
            variant="outline" 
            className="h-auto py-3 md:py-4 flex-col gap-1 md:gap-2"
            onClick={() => navigate('/pesquisar-profissional')}
          >
            <Search className="h-5 w-5 md:h-6 md:w-6" />
            <span className="text-xs md:text-sm">Buscar Profissional</span>
          </Button>
          <Button 
            variant="outline" 
            className="h-auto py-3 md:py-4 flex-col gap-1 md:gap-2"
            onClick={() => navigate('/pesquisar-estabelecimento')}
          >
            <Building2 className="h-5 w-5 md:h-6 md:w-6" />
            <span className="text-xs md:text-sm">Buscar Estabelecimento</span>
          </Button>
        </div>
      </section>
    </div>
  );
}
