import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Filter, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card } from '@/components/ui/card';
import { FiscalizacaoCard } from '@/components/FiscalizacaoCard';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { mockFiscalizacoes } from '@/data/mockData';
import { StatusFiscalizacao, TipoFiscalizacao } from '@/types/fiscalizacao';

export default function Fiscalizacoes() {
  const navigate = useNavigate();
  const [filtros, setFiltros] = useState({
    dataInicio: '',
    dataFim: '',
    tipo: '' as TipoFiscalizacao | '',
    status: '' as StatusFiscalizacao | '',
    cidade: '',
  });

  const fiscalizacoesFiltradas = mockFiscalizacoes.filter(fisc => {
    if (filtros.tipo && fisc.tipoFiscalizacao !== filtros.tipo) return false;
    if (filtros.status && fisc.status !== filtros.status) return false;
    if (filtros.cidade && !fisc.estabelecimento.cidade.toLowerCase().includes(filtros.cidade.toLowerCase())) return false;
    if (filtros.dataInicio && new Date(fisc.dataHora) < new Date(filtros.dataInicio)) return false;
    if (filtros.dataFim && new Date(fisc.dataHora) > new Date(filtros.dataFim)) return false;
    return true;
  });

  const limparFiltros = () => {
    setFiltros({
      dataInicio: '',
      dataFim: '',
      tipo: '',
      status: '',
      cidade: '',
    });
  };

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
              <h1 className="font-bold text-foreground">Histórico de Fiscalizações</h1>
              <p className="text-xs text-muted-foreground">{fiscalizacoesFiltradas.length} fiscalizações encontradas</p>
            </div>
          </div>

          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" size="sm">
                <Filter className="h-4 w-4 mr-2" />
                Filtros
              </Button>
            </SheetTrigger>
            <SheetContent className="bg-card overflow-y-auto">
              <SheetHeader>
                <SheetTitle>Filtrar Fiscalizações</SheetTitle>
                <SheetDescription>
                  Aplique filtros para refinar sua busca
                </SheetDescription>
              </SheetHeader>

              <div className="space-y-4 mt-6">
                <div className="space-y-2">
                  <Label htmlFor="dataInicio">Data Início</Label>
                  <Input
                    id="dataInicio"
                    type="date"
                    value={filtros.dataInicio}
                    onChange={(e) => setFiltros({ ...filtros, dataInicio: e.target.value })}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="dataFim">Data Fim</Label>
                  <Input
                    id="dataFim"
                    type="date"
                    value={filtros.dataFim}
                    onChange={(e) => setFiltros({ ...filtros, dataFim: e.target.value })}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="tipo">Tipo de Fiscalização</Label>
                  <Select 
                    value={filtros.tipo} 
                    onValueChange={(v) => setFiltros({ ...filtros, tipo: v as TipoFiscalizacao })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Selecione..." />
                    </SelectTrigger>
                    <SelectContent className="bg-popover z-50">
                      <SelectItem value="Postura">Postura</SelectItem>
                      <SelectItem value="Orientação">Orientação</SelectItem>
                      <SelectItem value="Outros">Outros</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="status">Status</Label>
                  <Select 
                    value={filtros.status} 
                    onValueChange={(v) => setFiltros({ ...filtros, status: v as StatusFiscalizacao })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Selecione..." />
                    </SelectTrigger>
                    <SelectContent className="bg-popover z-50">
                      <SelectItem value="Agendada">Agendada</SelectItem>
                      <SelectItem value="Concluída">Concluída</SelectItem>
                      <SelectItem value="Retorno Agendado">Retorno Agendado</SelectItem>
                      <SelectItem value="Autuada">Autuada</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="cidade">Cidade</Label>
                  <Input
                    id="cidade"
                    value={filtros.cidade}
                    onChange={(e) => setFiltros({ ...filtros, cidade: e.target.value })}
                    placeholder="Digite a cidade..."
                  />
                </div>

                <div className="pt-4 space-y-2">
                  <Button onClick={limparFiltros} variant="outline" className="w-full">
                    Limpar Filtros
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </header>

      {/* Content */}
      <main className="container mx-auto px-4 py-6">
        {fiscalizacoesFiltradas.length > 0 ? (
          <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {fiscalizacoesFiltradas.map((fisc) => (
              <FiscalizacaoCard
                key={fisc.id}
                fiscalizacao={fisc}
                onClick={() => navigate(`/fiscalizacao/${fisc.id}`)}
              />
            ))}
          </div>
        ) : (
          <Card className="p-12 text-center">
            <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-foreground mb-2">
              Nenhuma fiscalização encontrada
            </h3>
            <p className="text-muted-foreground mb-4">
              Tente ajustar os filtros ou limpe-os para ver todas as fiscalizações
            </p>
            <Button variant="outline" onClick={limparFiltros}>
              Limpar Filtros
            </Button>
          </Card>
        )}
      </main>
    </div>
  );
}
