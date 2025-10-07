import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Map as MapIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { MapRotaFiscalizacao } from '@/components/MapRotaFiscalizacao';
import { mockFiscalizacoes } from '@/data/mockData';

export default function RotaFiscalizacoes() {
  const navigate = useNavigate();
  
  const fiscalizacoesAgendadas = mockFiscalizacoes.filter(f => f.status === 'Agendada');

  return (
    <div className="container mx-auto px-4 py-6">
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-2">
          <Button variant="ghost" size="icon" onClick={() => navigate('/dashboard')}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <MapIcon className="h-6 w-6 text-primary" />
          <h1 className="text-2xl font-bold text-foreground">Rota de Fiscalizações</h1>
        </div>
        <p className="text-muted-foreground ml-14">
          {fiscalizacoesAgendadas.length} fiscalizações agendadas
        </p>
      </div>

      <MapRotaFiscalizacao
        fiscalizacoes={fiscalizacoesAgendadas}
        onFiscalizacaoClick={(fisc) => navigate(`/fiscalizacao/${fisc.id}`)}
      />
    </div>
  );
}
