import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Search, User, Phone, Mail, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card } from '@/components/ui/card';

interface Profissional {
  id: string;
  nome: string;
  registroCREF: string;
  cpf: string;
  telefone: string;
  email: string;
  endereco: string;
  cidade: string;
  especialidade: string;
  situacao: 'Ativo' | 'Inativo';
}

const mockProfissionais: Profissional[] = [
  {
    id: 'prof-001',
    nome: 'João Silva Santos',
    registroCREF: '012345-G/ES',
    cpf: '123.456.789-00',
    telefone: '(27) 99999-1111',
    email: 'joao.silva@email.com',
    endereco: 'Rua das Palmeiras, 100',
    cidade: 'Vitória',
    especialidade: 'Musculação',
    situacao: 'Ativo',
  },
  {
    id: 'prof-002',
    nome: 'Maria Oliveira Costa',
    registroCREF: '023456-G/ES',
    cpf: '234.567.890-11',
    telefone: '(27) 99888-2222',
    email: 'maria.oliveira@email.com',
    endereco: 'Av. Leitão da Silva, 200',
    cidade: 'Vila Velha',
    especialidade: 'Pilates',
    situacao: 'Ativo',
  },
];

export default function PesquisarProfissional() {
  const navigate = useNavigate();
  const [busca, setBusca] = useState('');
  const [resultados, setResultados] = useState<Profissional[]>([]);
  const [buscaRealizada, setBuscaRealizada] = useState(false);

  const handleBuscar = () => {
    setBuscaRealizada(true);
    const filtrados = mockProfissionais.filter(prof =>
      prof.nome.toLowerCase().includes(busca.toLowerCase()) ||
      prof.registroCREF.toLowerCase().includes(busca.toLowerCase()) ||
      prof.cpf.includes(busca)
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
            <h1 className="font-bold text-foreground">Pesquisar Profissional</h1>
            <p className="text-xs text-muted-foreground">Busque por nome, CREF ou CPF</p>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="container mx-auto px-4 py-6 max-w-4xl space-y-6">
        {/* Busca */}
        <Card className="p-4">
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="busca">Nome, CREF ou CPF</Label>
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

            {resultados.map((prof) => (
              <Card key={prof.id} className="p-4">
                <div className="space-y-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-bold text-lg">{prof.nome}</h3>
                      <p className="text-sm text-muted-foreground">CREF: {prof.registroCREF}</p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      prof.situacao === 'Ativo' 
                        ? 'bg-success text-success-foreground' 
                        : 'bg-muted text-muted-foreground'
                    }`}>
                      {prof.situacao}
                    </span>
                  </div>

                  <div className="grid md:grid-cols-2 gap-3 text-sm">
                    <div className="flex items-center gap-2">
                      <User className="h-4 w-4 text-muted-foreground" />
                      <span>CPF: {prof.cpf}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Phone className="h-4 w-4 text-muted-foreground" />
                      <span>{prof.telefone}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Mail className="h-4 w-4 text-muted-foreground" />
                      <span>{prof.email}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-muted-foreground" />
                      <span>{prof.cidade}</span>
                    </div>
                  </div>

                  <div className="pt-2 border-t">
                    <p className="text-sm">
                      <span className="text-muted-foreground">Especialidade:</span>{' '}
                      <span className="font-medium">{prof.especialidade}</span>
                    </p>
                    <p className="text-sm">
                      <span className="text-muted-foreground">Endereço:</span>{' '}
                      <span>{prof.endereco}</span>
                    </p>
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
