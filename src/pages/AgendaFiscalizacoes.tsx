import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Calendar as CalendarIcon, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Card } from '@/components/ui/card';
import { FiscalizacaoCard } from '@/components/FiscalizacaoCard';
import { mockFiscalizacoes } from '@/data/mockData';
import { format, isSameDay } from 'date-fns';
import { ptBR } from 'date-fns/locale';

export default function AgendaFiscalizacoes() {
  const navigate = useNavigate();
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());

  const fiscalizacoesData = selectedDate
    ? mockFiscalizacoes.filter(f => 
        isSameDay(new Date(f.dataHora), selectedDate) && f.status === 'Agendada'
      )
    : [];

  const datasComFiscalizacao = mockFiscalizacoes
    .filter(f => f.status === 'Agendada')
    .map(f => new Date(f.dataHora));

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b sticky top-0 z-50" style={{ boxShadow: 'var(--shadow-card)' }}>
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" onClick={() => navigate('/dashboard')}>
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <div>
              <h1 className="font-bold text-foreground">Agenda de Fiscalizações</h1>
              <p className="text-xs text-muted-foreground">Visualize e gerencie sua agenda</p>
            </div>
          </div>

          <Button onClick={() => navigate('/nova-fiscalizacao')}>
            <Plus className="h-4 w-4 mr-2" />
            Nova
          </Button>
        </div>
      </header>

      {/* Content */}
      <main className="container mx-auto px-4 py-6 max-w-6xl">
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Calendário */}
          <Card className="p-4 lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <CalendarIcon className="h-5 w-5 text-primary" />
              <h2 className="font-semibold">Calendário</h2>
            </div>
            <Calendar
              mode="single"
              selected={selectedDate}
              onSelect={setSelectedDate}
              className="pointer-events-auto"
              locale={ptBR}
              modifiers={{
                scheduled: datasComFiscalizacao,
              }}
              modifiersStyles={{
                scheduled: {
                  fontWeight: 'bold',
                  textDecoration: 'underline',
                  color: 'hsl(var(--primary))',
                },
              }}
            />
            <p className="text-xs text-muted-foreground mt-4">
              Datas em destaque possuem fiscalizações agendadas
            </p>
          </Card>

          {/* Lista de Fiscalizações */}
          <div className="lg:col-span-2 space-y-4">
            {selectedDate && (
              <div>
                <h2 className="text-lg font-semibold mb-3">
                  Fiscalizações em {format(selectedDate, "dd 'de' MMMM 'de' yyyy", { locale: ptBR })}
                </h2>
              </div>
            )}

            {fiscalizacoesData.length > 0 ? (
              <div className="grid gap-3">
                {fiscalizacoesData.map((fisc) => (
                  <FiscalizacaoCard
                    key={fisc.id}
                    fiscalizacao={fisc}
                    onClick={() => navigate(`/fiscalizacao/${fisc.id}`)}
                  />
                ))}
              </div>
            ) : (
              <Card className="p-8 text-center">
                <CalendarIcon className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">
                  Nenhuma fiscalização agendada
                </h3>
                <p className="text-muted-foreground mb-4">
                  {selectedDate 
                    ? `Não há fiscalizações para ${format(selectedDate, "dd/MM/yyyy")}`
                    : 'Selecione uma data no calendário'
                  }
                </p>
                <Button onClick={() => navigate('/nova-fiscalizacao')}>
                  Agendar Fiscalização
                </Button>
              </Card>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
