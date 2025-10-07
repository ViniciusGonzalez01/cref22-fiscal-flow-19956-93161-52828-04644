export type TipoVisita = 'Empresa' | 'Local' | 'Denúncia';
export type TipoFiscalizacao = 'Postura' | 'Orientação' | 'Outros';
export type StatusFiscalizacao = 'Agendada' | 'Concluída' | 'Retorno Agendado' | 'Autuada';

export interface Estabelecimento {
  razaoSocial: string;
  nomeFantasia: string;
  cnpj: string;
  registroCREF: string;
  endereco: string;
  bairro: string;
  cidade: string;
  cep: string;
  telefone: string;
  email: string;
}

export interface Responsavel {
  nome: string;
  documento: string;
  telefone: string;
}

export interface Fiscalizacao {
  id: string;
  tipoVisita: TipoVisita;
  estabelecimento: Estabelecimento;
  responsavel?: Responsavel;
  dataHora: string;
  fiscal: string;
  tipoFiscalizacao: TipoFiscalizacao;
  status: StatusFiscalizacao;
  relatorio?: string;
  fotos?: string[];
  observacoes?: string;
  dataRetorno?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Usuario {
  id: string;
  nome: string;
  email: string;
  perfil: 'Fiscal' | 'Gestor' | 'Admin';
  foto?: string;
}

export interface DashboardStats {
  totalFiscalizacoes: number;
  agendadas: number;
  autuacoes: number;
  empresasAtivas: number;
}
