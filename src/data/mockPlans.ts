import { Plan, Subscription, User, Organization } from '@/types';

export const mockPlans: Plan[] = [
  {
    id: 'basico',
    nome: 'Plano Básico',
    preco: 99.90,
    recorrencia: 'mensal',
    ferramentas: [
      'Gestão de turmas',
      'Controle de frequência',
      'Relatórios básicos',
      'Suporte por email',
      'Até 100 alunos'
    ]
  },
  {
    id: 'intermediario',
    nome: 'Plano Intermediário',
    preco: 199.90,
    recorrencia: 'mensal',
    destaque: true,
    ferramentas: [
      'Tudo do Plano Básico',
      'Gestão financeira',
      'Relatórios avançados',
      'Comunicação com pais',
      'Suporte prioritário',
      'Até 500 alunos',
      'App mobile'
    ]
  },
  {
    id: 'avancado',
    nome: 'Plano Avançado',
    preco: 399.90,
    recorrencia: 'mensal',
    ferramentas: [
      'Tudo do Plano Intermediário',
      'Multi-unidades',
      'BI e dashboards customizados',
      'API de integração',
      'Suporte dedicado 24/7',
      'Alunos ilimitados',
      'Personalização completa',
      'Treinamento incluso'
    ]
  }
];

export const mockOrganizations: Organization[] = [
  {
    id: 'org-1',
    nome: 'Rede Educacional ABC',
    tipo: 'rede',
    planoAtual: 'intermediario'
  },
  {
    id: 'org-2',
    nome: 'Escola Modelo',
    tipo: 'escola',
    planoAtual: 'basico'
  }
];

export const mockSubscriptions: Subscription[] = [
  {
    id: 'sub-1',
    organizacaoId: 'org-1',
    planoId: 'intermediario',
    status: 'ativo',
    ultimoPagamento: '2025-10-27',
    proximaCobranca: '2025-12-27',
    formaPagamento: 'Cartão final 4532',
    valorMensal: 199.90
  },
  {
    id: 'sub-2',
    organizacaoId: 'org-2',
    planoId: 'basico',
    status: 'pendente',
    proximaCobranca: '2025-12-01',
    valorMensal: 99.90
  }
];

export const mockUsers: User[] = [
  {
    id: '1',
    nome: 'João Silva',
    email: 'gestor.rede@exemplo.com',
    role: 'Gestor de Rede',
    organizacaoId: 'org-1'
  },
  {
    id: '2',
    nome: 'Maria Santos',
    email: 'gestor.escola@exemplo.com',
    role: 'Gestor de Escola',
    organizacaoId: 'org-2'
  },
  {
    id: '3',
    nome: 'Pedro Oliveira',
    email: 'fiscal@exemplo.com',
    role: 'Fiscal'
  }
];
