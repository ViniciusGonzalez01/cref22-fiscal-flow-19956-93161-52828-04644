import { Plan } from '@/types';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Check } from 'lucide-react';

interface PlanCardProps {
  plan: Plan;
  isCurrentPlan: boolean;
  canUpgrade: boolean;
  onChangePlan: (planId: string) => void;
}

export function PlanCard({ plan, isCurrentPlan, canUpgrade, onChangePlan }: PlanCardProps) {
  return (
    <Card className={`relative ${plan.destaque ? 'border-primary shadow-lg' : ''} ${isCurrentPlan ? 'bg-muted/50' : ''}`}>
      {plan.destaque && (
        <Badge className="absolute -top-3 left-1/2 -translate-x-1/2">
          Mais Popular
        </Badge>
      )}
      
      <CardHeader>
        <CardTitle className="text-2xl">{plan.nome}</CardTitle>
        <CardDescription>
          <span className="text-3xl font-bold text-foreground">
            R$ {plan.preco.toFixed(2)}
          </span>
          <span className="text-muted-foreground">/{plan.recorrencia}</span>
        </CardDescription>
      </CardHeader>

      <CardContent>
        <ul className="space-y-3">
          {plan.ferramentas.map((ferramenta, index) => (
            <li key={index} className="flex items-start">
              <Check className="h-5 w-5 text-primary mr-2 mt-0.5 flex-shrink-0" />
              <span className="text-sm text-muted-foreground">{ferramenta}</span>
            </li>
          ))}
        </ul>
      </CardContent>

      <CardFooter>
        {isCurrentPlan ? (
          <Button className="w-full" disabled>
            Plano Atual
          </Button>
        ) : canUpgrade ? (
          <Button className="w-full" onClick={() => onChangePlan(plan.id)}>
            Alterar Plano
          </Button>
        ) : (
          <Button className="w-full" variant="outline" disabled>
            Não Disponível
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}
