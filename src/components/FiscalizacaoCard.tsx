import { Calendar, MapPin, User, FileText } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Fiscalizacao } from '@/types/fiscalizacao';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';

interface FiscalizacaoCardProps {
  fiscalizacao: Fiscalizacao;
  onClick?: () => void;
}

const statusVariants = {
  'Agendada': 'default',
  'Concluída': 'default',
  'Retorno Agendado': 'default',
  'Autuada': 'destructive',
} as const;

const statusColors = {
  'Agendada': 'bg-warning text-warning-foreground',
  'Concluída': 'bg-success text-success-foreground',
  'Retorno Agendado': 'bg-accent text-accent-foreground',
  'Autuada': 'bg-destructive text-destructive-foreground',
};

export function FiscalizacaoCard({ fiscalizacao, onClick }: FiscalizacaoCardProps) {
  return (
    <Card 
      className="p-4 cursor-pointer transition-all hover:shadow-md"
      onClick={onClick}
      style={{ boxShadow: 'var(--shadow-card)' }}
    >
      <div className="flex justify-between items-start mb-3">
        <h3 className="font-semibold text-foreground line-clamp-2 flex-1">
          {fiscalizacao.estabelecimento.nomeFantasia}
        </h3>
        <Badge className={statusColors[fiscalizacao.status]}>
          {fiscalizacao.status}
        </Badge>
      </div>
      
      <div className="space-y-2 text-sm text-muted-foreground">
        <div className="flex items-center gap-2">
          <Calendar className="h-4 w-4" />
          <span>
            {format(new Date(fiscalizacao.dataHora), "dd/MM/yyyy 'às' HH:mm", { locale: ptBR })}
          </span>
        </div>
        
        <div className="flex items-center gap-2">
          <MapPin className="h-4 w-4" />
          <span>{fiscalizacao.estabelecimento.cidade}</span>
        </div>
        
        <div className="flex items-center gap-2">
          <FileText className="h-4 w-4" />
          <span>{fiscalizacao.tipoFiscalizacao}</span>
        </div>
        
        <div className="flex items-center gap-2">
          <User className="h-4 w-4" />
          <span>Fiscal: {fiscalizacao.fiscal}</span>
        </div>
      </div>
    </Card>
  );
}
