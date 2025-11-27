export type UserRole = 'Fiscal' | 'Gestor de Rede' | 'Gestor de Escola' | 'Admin';

export type PlanType = 'basico' | 'intermediario' | 'avancado';

export interface User {
  id: string;
  nome: string;
  email: string;
  role: UserRole;
  organizacaoId?: string;
  foto?: string;
}

export interface Plan {
  id: PlanType;
  nome: string;
  preco: number;
  recorrencia: 'mensal' | 'semestral' | 'anual';
  ferramentas: string[];
  destaque?: boolean;
}

export interface Subscription {
  id: string;
  organizacaoId: string;
  planoId: PlanType;
  status: 'ativo' | 'pendente' | 'cancelado';
  ultimoPagamento?: string;
  proximaCobranca: string;
  formaPagamento?: string;
  valorMensal: number;
}

export interface Organization {
  id: string;
  nome: string;
  tipo: 'rede' | 'escola';
  planoAtual: PlanType;
}
