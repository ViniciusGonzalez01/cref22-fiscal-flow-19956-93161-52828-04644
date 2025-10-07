import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Search, Building2, Phone, Mail, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card } from '@/components/ui/card';
import { mockFiscalizacoes } from '@/data/mockData';

export default function PesquisarEstabelecimento() {
  const navigate = useNavigate();
  const [busca, setBusca] = useState('');
  const [resultados, setResultados] = useState<typeof mockFiscalizacoes>([]);
  const [buscaRealizada, setBuscaRealizada] = useState(false);

  const handleBuscar = () => {
    setBuscaRealizada(true);
    const estabelecimentos = mockFiscalizacoes.filter((fisc, index, self) =>
      index === self.findIndex(f => f.estabelecimento.cnpj === fisc.estabelecimento.cnpj)
    );

    const filtrados = estabelecimentos.filter(fisc =>
      fisc.estabelecimento.nomeFantasia.toLowerCase().includes(busca.toLowerCase()) ||
      fisc.estabelecimento.razaoSocial.toLowerCase().includes(busca.toLowerCase()) ||
      fisc.estabelecimento.cnpj.includes(busca) ||
      fisc.estabelecimento.registroCREF.includes(busca)
    );
    setResultados(filtrados);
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
            <h1 className="font-bold text-foreground">Pesquisar Estabelecimento</h1>
            <p className="text-xs text-muted-foreground">Busque por nome, CNPJ ou registro CREF</p>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="container mx-auto px-4 py-6 max-w-4xl space-y-6">
        {/* Busca */}
        <Card className="p-4">
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="busca">Nome, CNPJ ou Registro CREF</Label>
              <div className="flex gap-2">
                <Input
                  id="busca"
                  placeholder="Digite para buscar..."
                  value={busca}
                  onChange={(e) => setBusca(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleBuscar()}
                />
                <Button onClick={handleBuscar}>
                  <Search className="h-4 w-4 mr-2" />
                  Buscar
                </Button>
              </div>
            </div>
          </div>
        </Card>

        {/* Resultados */}
        {buscaRealizada && (
          <div className="space-y-3">
            <h2 className="text-lg font-semibold">
              {resultados.length} resultado(s) encontrado(s)
            </h2>

            {resultados.map((fisc) => (
              <Card 
                key={fisc.estabelecimento.cnpj} 
                className="p-4 cursor-pointer hover:shadow-md transition"
                onClick={() => navigate(`/editar-estabelecimento/${fisc.id}`)}
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-bold text-lg">{fisc.estabelecimento.nomeFantasia}</h3>
                      <p className="text-sm text-muted-foreground">{fisc.estabelecimento.razaoSocial}</p>
                    </div>
                    <Building2 className="h-6 w-6 text-primary" />
                  </div>

                  <div className="grid md:grid-cols-2 gap-3 text-sm">
                    <div>
                      <p className="text-muted-foreground">CNPJ</p>
                      <p className="font-medium">{fisc.estabelecimento.cnpj}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Registro CREF</p>
                      <p className="font-medium">{fisc.estabelecimento.registroCREF}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Phone className="h-4 w-4 text-muted-foreground" />
                      <span>{fisc.estabelecimento.telefone}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Mail className="h-4 w-4 text-muted-foreground" />
                      <span className="text-xs">{fisc.estabelecimento.email}</span>
                    </div>
                  </div>

                  <div className="pt-2 border-t">
                    <div className="flex items-start gap-2 text-sm">
                      <MapPin className="h-4 w-4 text-muted-foreground mt-0.5" />
                      <div>
                        <p>{fisc.estabelecimento.endereco}, {fisc.estabelecimento.bairro}</p>
                        <p>{fisc.estabelecimento.cidade} - CEP: {fisc.estabelecimento.cep}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            ))}

            {resultados.length === 0 && (
              <Card className="p-8 text-center">
                <Search className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">Nenhum resultado encontrado</h3>
                <p className="text-muted-foreground">
                  Tente buscar com outros termos
                </p>
              </Card>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
