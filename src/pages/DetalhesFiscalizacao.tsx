import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Building2, User, Calendar, MapPin, FileText, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { mockFiscalizacoes } from '@/data/mockData';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { toast } from 'sonner';

const statusColors = {
  'Agendada': 'bg-warning text-warning-foreground',
  'Concluída': 'bg-success text-success-foreground',
  'Retorno Agendado': 'bg-accent text-accent-foreground',
  'Autuada': 'bg-destructive text-destructive-foreground',
};

export default function DetalhesFiscalizacao() {
  const { id } = useParams();
  const navigate = useNavigate();

  const fiscalizacao = mockFiscalizacoes.find(f => f.id === id);

  if (!fiscalizacao) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Card className="p-8 text-center">
          <h2 className="text-xl font-bold mb-4">Fiscalização não encontrada</h2>
          <Button onClick={() => navigate('/dashboard')}>Voltar ao Dashboard</Button>
        </Card>
      </div>
    );
  }

  const handleGerarPDF = () => {
    toast.success('PDF gerado com sucesso!');
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b sticky top-0 z-50" style={{ boxShadow: 'var(--shadow-card)' }}>
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <div>
              <h1 className="font-bold text-foreground">Detalhes da Fiscalização</h1>
              <p className="text-xs text-muted-foreground">ID: {fiscalizacao.id}</p>
            </div>
          </div>

          <Button variant="outline" size="sm" onClick={handleGerarPDF}>
            <Download className="h-4 w-4 mr-2" />
            PDF
          </Button>
        </div>
      </header>

      {/* Content */}
      <main className="container mx-auto px-4 py-6 max-w-3xl space-y-4">
        {/* Status */}
        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Status</p>
              <Badge className={`${statusColors[fiscalizacao.status]} text-lg px-3 py-1`}>
                {fiscalizacao.status}
              </Badge>
            </div>
            <div className="text-right">
              <p className="text-sm text-muted-foreground">Tipo</p>
              <p className="font-semibold">{fiscalizacao.tipoFiscalizacao}</p>
            </div>
          </div>
        </Card>

        {/* Dados da Empresa */}
        <Card className="p-4 space-y-3">
          <div className="flex items-center gap-2 text-primary mb-2">
            <Building2 className="h-5 w-5" />
            <h2 className="font-bold text-lg">Dados da Empresa</h2>
          </div>

          <div className="grid gap-3">
            <div>
              <p className="text-sm text-muted-foreground">Nome Fantasia</p>
              <p className="font-semibold">{fiscalizacao.estabelecimento.nomeFantasia}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Razão Social</p>
              <p className="font-medium">{fiscalizacao.estabelecimento.razaoSocial}</p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <p className="text-sm text-muted-foreground">CNPJ</p>
                <p className="font-medium">{fiscalizacao.estabelecimento.cnpj}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Registro CREF</p>
                <p className="font-medium">{fiscalizacao.estabelecimento.registroCREF}</p>
              </div>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Endereço</p>
              <p className="font-medium">
                {fiscalizacao.estabelecimento.endereco}, {fiscalizacao.estabelecimento.bairro}
              </p>
              <p className="font-medium">
                {fiscalizacao.estabelecimento.cidade} - CEP: {fiscalizacao.estabelecimento.cep}
              </p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <p className="text-sm text-muted-foreground">Telefone</p>
                <p className="font-medium">{fiscalizacao.estabelecimento.telefone}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">E-mail</p>
                <p className="font-medium text-sm">{fiscalizacao.estabelecimento.email}</p>
              </div>
            </div>
          </div>
        </Card>

        {/* Dados da Fiscalização */}
        <Card className="p-4 space-y-3">
          <div className="flex items-center gap-2 text-primary mb-2">
            <FileText className="h-5 w-5" />
            <h2 className="font-bold text-lg">Dados da Fiscalização</h2>
          </div>

          <div className="grid gap-3">
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-muted-foreground" />
              <div>
                <p className="text-sm text-muted-foreground">Data e Hora</p>
                <p className="font-medium">
                  {format(new Date(fiscalizacao.dataHora), "dd/MM/yyyy 'às' HH:mm", { locale: ptBR })}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <User className="h-4 w-4 text-muted-foreground" />
              <div>
                <p className="text-sm text-muted-foreground">Fiscal Responsável</p>
                <p className="font-medium">{fiscalizacao.fiscal}</p>
              </div>
            </div>

            {fiscalizacao.dataRetorno && (
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-sm text-muted-foreground">Data de Retorno Agendada</p>
                  <p className="font-medium">
                    {format(new Date(fiscalizacao.dataRetorno), "dd/MM/yyyy 'às' HH:mm", { locale: ptBR })}
                  </p>
                </div>
              </div>
            )}
          </div>
        </Card>

        {/* Relatório */}
        {fiscalizacao.relatorio && (
          <Card className="p-4 space-y-3">
            <h2 className="font-bold text-lg text-primary">Relatório</h2>
            <div className="bg-muted p-3 rounded-md">
              <p className="text-foreground whitespace-pre-wrap">{fiscalizacao.relatorio}</p>
            </div>
          </Card>
        )}

        {/* Histórico de Ações */}
        <Card className="p-4 space-y-3">
          <h2 className="font-bold text-lg text-primary">Histórico de Ações</h2>
          <div className="space-y-2">
            <div className="flex items-start gap-3 pb-2 border-b">
              <div className="w-2 h-2 rounded-full bg-primary mt-2"></div>
              <div className="flex-1">
                <p className="text-sm font-medium">Fiscalização criada</p>
                <p className="text-xs text-muted-foreground">
                  {format(new Date(fiscalizacao.createdAt), "dd/MM/yyyy 'às' HH:mm", { locale: ptBR })}
                </p>
              </div>
            </div>
            {fiscalizacao.createdAt !== fiscalizacao.updatedAt && (
              <div className="flex items-start gap-3 pb-2">
                <div className="w-2 h-2 rounded-full bg-success mt-2"></div>
                <div className="flex-1">
                  <p className="text-sm font-medium">Fiscalização atualizada</p>
                  <p className="text-xs text-muted-foreground">
                    {format(new Date(fiscalizacao.updatedAt), "dd/MM/yyyy 'às' HH:mm", { locale: ptBR })}
                  </p>
                </div>
              </div>
            )}
          </div>
        </Card>
      </main>
    </div>
  );
}
