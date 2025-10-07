import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Save, CheckCircle, Calendar as CalendarIcon, Upload, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card } from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { toast } from 'sonner';
import { TipoVisita, TipoFiscalizacao, StatusFiscalizacao } from '@/types/fiscalizacao';

export default function NovaFiscalizacao() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const [fotos, setFotos] = useState<File[]>([]);

  // Form state
  const [tipoVisita, setTipoVisita] = useState<TipoVisita>('Empresa');
  const [razaoSocial, setRazaoSocial] = useState('');
  const [nomeFantasia, setNomeFantasia] = useState('');
  const [cnpj, setCnpj] = useState('');
  const [registroCREF, setRegistroCREF] = useState('');
  const [endereco, setEndereco] = useState('');
  const [bairro, setBairro] = useState('');
  const [cidade, setCidade] = useState('');
  const [cep, setCep] = useState('');
  const [telefone, setTelefone] = useState('');
  const [email, setEmail] = useState('');
  const [responsavelNome, setResponsavelNome] = useState('');
  const [responsavelDoc, setResponsavelDoc] = useState('');
  const [responsavelTel, setResponsavelTel] = useState('');
  const [dataHora, setDataHora] = useState('');
  const [tipoFiscalizacao, setTipoFiscalizacao] = useState<TipoFiscalizacao>('Orientação');
  const [status, setStatus] = useState<StatusFiscalizacao>('Agendada');
  const [relatorio, setRelatorio] = useState('');

  const handleFotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const newFiles = Array.from(e.target.files);
      setFotos([...fotos, ...newFiles]);
      toast.success(`${newFiles.length} foto(s) adicionada(s)`);
    }
  };

  const removeFoto = (index: number) => {
    setFotos(fotos.filter((_, i) => i !== index));
  };

  const handleSalvarRascunho = () => {
    setLoading(true);
    setTimeout(() => {
      toast.success('Rascunho salvo com sucesso!');
      setLoading(false);
      navigate('/dashboard');
    }, 1000);
  };

  const handleConcluir = () => {
    if (!razaoSocial || !nomeFantasia || !tipoFiscalizacao || !relatorio) {
      toast.error('Preencha todos os campos obrigatórios');
      return;
    }
    setShowConfirmDialog(true);
  };

  const confirmarConclusao = () => {
    setLoading(true);
    setTimeout(() => {
      toast.success('Fiscalização concluída com sucesso!');
      setShowConfirmDialog(false);
      setLoading(false);
      navigate('/dashboard');
    }, 1500);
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
            <h1 className="font-bold text-foreground">Registro de Visita</h1>
            <p className="text-xs text-muted-foreground">Preencha os dados da fiscalização</p>
          </div>
        </div>
      </header>

      {/* Form */}
      <main className="container mx-auto px-4 py-6 max-w-2xl">
        <form className="space-y-6">
          {/* Tipo de Visita */}
          <Card className="p-4">
            <div className="space-y-3">
              <Label htmlFor="tipoVisita">Tipo de Visita *</Label>
              <Select value={tipoVisita} onValueChange={(v) => setTipoVisita(v as TipoVisita)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-popover z-50">
                  <SelectItem value="Empresa">Empresa</SelectItem>
                  <SelectItem value="Local">Local</SelectItem>
                  <SelectItem value="Denúncia">Denúncia</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </Card>

          {/* Dados da Empresa */}
          <Card className="p-4 space-y-4">
            <h3 className="font-semibold text-foreground">Dados da Empresa</h3>
            
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="razaoSocial">Razão Social *</Label>
                <Input
                  id="razaoSocial"
                  value={razaoSocial}
                  onChange={(e) => setRazaoSocial(e.target.value)}
                  placeholder="Razão social da empresa"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="nomeFantasia">Nome Fantasia *</Label>
                <Input
                  id="nomeFantasia"
                  value={nomeFantasia}
                  onChange={(e) => setNomeFantasia(e.target.value)}
                  placeholder="Nome fantasia"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="cnpj">CNPJ/CPF</Label>
                <Input
                  id="cnpj"
                  value={cnpj}
                  onChange={(e) => setCnpj(e.target.value)}
                  placeholder="00.000.000/0000-00"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="registroCREF">Registro CREF</Label>
                <Input
                  id="registroCREF"
                  value={registroCREF}
                  onChange={(e) => setRegistroCREF(e.target.value)}
                  placeholder="000.000.000"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="endereco">Endereço</Label>
              <Input
                id="endereco"
                value={endereco}
                onChange={(e) => setEndereco(e.target.value)}
                placeholder="Rua, número, complemento"
              />
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              <div className="space-y-2">
                <Label htmlFor="bairro">Bairro</Label>
                <Input
                  id="bairro"
                  value={bairro}
                  onChange={(e) => setBairro(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="cidade">Cidade</Label>
                <Input
                  id="cidade"
                  value={cidade}
                  onChange={(e) => setCidade(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="cep">CEP</Label>
                <Input
                  id="cep"
                  value={cep}
                  onChange={(e) => setCep(e.target.value)}
                  placeholder="00000-000"
                />
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="telefone">Telefone</Label>
                <Input
                  id="telefone"
                  value={telefone}
                  onChange={(e) => setTelefone(e.target.value)}
                  placeholder="(00) 0000-0000"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">E-mail</Label>
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="contato@empresa.com"
                />
              </div>
            </div>
          </Card>

          {/* Dados do Responsável */}
          <Card className="p-4 space-y-4">
            <h3 className="font-semibold text-foreground">Dados do Responsável</h3>
            
            <div className="grid gap-4 md:grid-cols-3">
              <div className="space-y-2">
                <Label htmlFor="responsavelNome">Nome</Label>
                <Input
                  id="responsavelNome"
                  value={responsavelNome}
                  onChange={(e) => setResponsavelNome(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="responsavelDoc">Documento</Label>
                <Input
                  id="responsavelDoc"
                  value={responsavelDoc}
                  onChange={(e) => setResponsavelDoc(e.target.value)}
                  placeholder="CPF/RG"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="responsavelTel">Telefone</Label>
                <Input
                  id="responsavelTel"
                  value={responsavelTel}
                  onChange={(e) => setResponsavelTel(e.target.value)}
                />
              </div>
            </div>
          </Card>

          {/* Dados da Fiscalização */}
          <Card className="p-4 space-y-4">
            <h3 className="font-semibold text-foreground">Dados da Fiscalização</h3>
            
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="dataHora">Data e Hora da Visita</Label>
                <Input
                  id="dataHora"
                  type="datetime-local"
                  value={dataHora}
                  onChange={(e) => setDataHora(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="tipoFiscalizacao">Tipo da Fiscalização *</Label>
                <Select value={tipoFiscalizacao} onValueChange={(v) => setTipoFiscalizacao(v as TipoFiscalizacao)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-popover z-50">
                    <SelectItem value="Postura">Postura</SelectItem>
                    <SelectItem value="Orientação">Orientação</SelectItem>
                    <SelectItem value="Outros">Outros</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="status">Status</Label>
              <Select value={status} onValueChange={(v) => setStatus(v as StatusFiscalizacao)}>
                <SelectTrigger>
                  <SelectValue />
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
              <Label htmlFor="relatorio">Relatório de Fiscalização *</Label>
              <Textarea
                id="relatorio"
                value={relatorio}
                onChange={(e) => setRelatorio(e.target.value)}
                placeholder="Descreva os detalhes da fiscalização..."
                rows={6}
              />
            </div>

            {/* Upload de Fotos */}
            <div className="space-y-2">
              <Label>Fotos</Label>
              <div className="border-2 border-dashed border-border rounded-lg p-4">
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleFotoUpload}
                  className="hidden"
                  id="foto-upload"
                />
                <label
                  htmlFor="foto-upload"
                  className="flex flex-col items-center gap-2 cursor-pointer"
                >
                  <Upload className="h-8 w-8 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">
                    Clique para adicionar fotos
                  </span>
                </label>

                {fotos.length > 0 && (
                  <div className="mt-4 grid grid-cols-3 gap-2">
                    {fotos.map((foto, index) => (
                      <div key={index} className="relative group">
                        <img
                          src={URL.createObjectURL(foto)}
                          alt={`Foto ${index + 1}`}
                          className="w-full h-24 object-cover rounded"
                        />
                        <button
                          type="button"
                          onClick={() => removeFoto(index)}
                          className="absolute top-1 right-1 bg-destructive text-destructive-foreground rounded-full p-1 opacity-0 group-hover:opacity-100 transition"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </Card>

          {/* Buttons */}
          <div className="flex flex-col gap-3 sticky bottom-0 bg-background pb-4">
            <Button
              type="button"
              onClick={handleConcluir}
              disabled={loading}
              className="w-full"
            >
              <CheckCircle className="mr-2 h-4 w-4" />
              Concluir Visita
            </Button>
            <div className="grid grid-cols-2 gap-3">
              <Button
                type="button"
                variant="outline"
                onClick={handleSalvarRascunho}
                disabled={loading}
              >
                <Save className="mr-2 h-4 w-4" />
                Salvar Rascunho
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => navigate('/dashboard')}
                disabled={loading}
              >
                Cancelar
              </Button>
            </div>
          </div>
        </form>
      </main>

      {/* Confirmation Dialog */}
      <Dialog open={showConfirmDialog} onOpenChange={setShowConfirmDialog}>
        <DialogContent className="bg-popover">
          <DialogHeader>
            <DialogTitle>Confirmar Conclusão</DialogTitle>
            <DialogDescription>
              Tem certeza que deseja concluir esta fiscalização? Esta ação não poderá ser desfeita.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowConfirmDialog(false)}>
              Cancelar
            </Button>
            <Button onClick={confirmarConclusao} disabled={loading}>
              {loading ? 'Salvando...' : 'Confirmar'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
