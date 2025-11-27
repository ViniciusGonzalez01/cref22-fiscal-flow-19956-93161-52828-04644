import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { MainLayout } from '@/components/MainLayout';
import { PlanCard } from '@/components/PlanCard';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { mockPlans, mockSubscriptions, mockOrganizations } from '@/data/mockPlans';
import { PlanType } from '@/types';
import { toast } from 'sonner';
import { AlertCircle, Calendar, CreditCard, CheckCircle2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Planos() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [processingPayment, setProcessingPayment] = useState(false);

  // Busca a organização do usuário
  const userOrg = mockOrganizations.find(org => org.id === user?.organizacaoId);
  const currentPlanId = userOrg?.planoAtual || 'basico';

  // Busca a assinatura atual
  const subscription = mockSubscriptions.find(sub => sub.organizacaoId === user?.organizacaoId);

  // Define a ordem dos planos para comparação
  const planOrder: PlanType[] = ['basico', 'intermediario', 'avancado'];
  const currentPlanIndex = planOrder.indexOf(currentPlanId);

  const handleChangePlan = async (planId: string) => {
    setProcessingPayment(true);
    
    // Simula processamento de pagamento
    await new Promise(resolve => setTimeout(resolve, 2000));

    // Simula 80% de sucesso
    const success = Math.random() > 0.2;

    if (success) {
      toast.success('Plano alterado com sucesso!', {
        description: 'Suas novas funcionalidades já estão disponíveis.'
      });
      
      // Aqui seria atualizado o plano no backend
      setTimeout(() => {
        navigate('/dashboard');
      }, 1500);
    } else {
      toast.error('Falha no pagamento', {
        description: 'Não foi possível processar o pagamento. Tente novamente.'
      });
    }

    setProcessingPayment(false);
  };

  const handleRegularizePayment = () => {
    toast.info('Redirecionando para pagamento...');
    // Aqui seria redirecionado para o gateway de pagamento
  };

  if (!user || (user.role !== 'Gestor de Rede' && user.role !== 'Gestor de Escola')) {
    return (
      <MainLayout>
        <div className="p-6">
          <Alert>
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>Acesso Negado</AlertTitle>
            <AlertDescription>
              Você não tem permissão para acessar esta página.
            </AlertDescription>
          </Alert>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <div className="p-6 space-y-6 max-w-7xl mx-auto">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Planos e Assinaturas</h1>
          <p className="text-muted-foreground mt-2">
            Gerencie seu plano e veja todas as opções disponíveis
          </p>
        </div>

        {subscription && subscription.status === 'pendente' && (
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>Pagamento Pendente</AlertTitle>
            <AlertDescription className="flex items-center justify-between">
              <span>Há um pagamento pendente para o seu plano. Por favor, regularize para continuar usando os serviços.</span>
              <Button variant="outline" size="sm" onClick={handleRegularizePayment}>
                Regularizar Pagamento
              </Button>
            </AlertDescription>
          </Alert>
        )}

        {subscription && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                Informações da Assinatura
                <Badge variant={subscription.status === 'ativo' ? 'default' : 'destructive'}>
                  {subscription.status === 'ativo' ? 'Ativo' : subscription.status === 'pendente' ? 'Pendente' : 'Cancelado'}
                </Badge>
              </CardTitle>
              <CardDescription>Detalhes da sua cobrança atual</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {subscription.ultimoPagamento && (
                  <div className="flex items-start space-x-3">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-0.5" />
                    <div>
                      <p className="text-sm font-medium">Último Pagamento</p>
                      <p className="text-sm text-muted-foreground">
                        {new Date(subscription.ultimoPagamento).toLocaleDateString('pt-BR')}
                      </p>
                    </div>
                  </div>
                )}

                <div className="flex items-start space-x-3">
                  <Calendar className="h-5 w-5 text-primary mt-0.5" />
                  <div>
                    <p className="text-sm font-medium">Próxima Cobrança</p>
                    <p className="text-sm text-muted-foreground">
                      {new Date(subscription.proximaCobranca).toLocaleDateString('pt-BR')}
                    </p>
                  </div>
                </div>

                {subscription.formaPagamento && (
                  <div className="flex items-start space-x-3">
                    <CreditCard className="h-5 w-5 text-primary mt-0.5" />
                    <div>
                      <p className="text-sm font-medium">Forma de Pagamento</p>
                      <p className="text-sm text-muted-foreground">
                        {subscription.formaPagamento}
                      </p>
                    </div>
                  </div>
                )}
              </div>

              <div className="mt-4 pt-4 border-t">
                <p className="text-sm text-muted-foreground">
                  Valor mensal: <span className="font-bold text-foreground">R$ {subscription.valorMensal.toFixed(2)}</span>
                </p>
              </div>
            </CardContent>
          </Card>
        )}

        <div>
          <h2 className="text-2xl font-bold text-foreground mb-4">Compare os Planos</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {mockPlans.map((plan, index) => (
              <PlanCard
                key={plan.id}
                plan={plan}
                isCurrentPlan={plan.id === currentPlanId}
                canUpgrade={index > currentPlanIndex}
                onChangePlan={handleChangePlan}
              />
            ))}
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
