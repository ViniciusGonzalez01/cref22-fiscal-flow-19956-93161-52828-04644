import { useAuth } from '@/contexts/AuthContext';
import { MainLayout } from '@/components/MainLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { mockOrganizations } from '@/data/mockPlans';

export default function MinhaConta() {
  const { user } = useAuth();

  const userOrg = mockOrganizations.find(org => org.id === user?.organizacaoId);

  return (
    <MainLayout>
      <div className="p-6 space-y-6 max-w-4xl mx-auto">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Minha Conta</h1>
          <p className="text-muted-foreground mt-2">
            Informações do seu perfil
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Informações Pessoais</CardTitle>
            <CardDescription>Seus dados de acesso</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center space-x-4">
              <Avatar className="h-20 w-20">
                <AvatarFallback className="bg-primary text-primary-foreground text-2xl">
                  {user?.nome.split(' ').map(n => n[0]).join('').slice(0, 2)}
                </AvatarFallback>
              </Avatar>
              <div>
                <h3 className="text-2xl font-bold">{user?.nome}</h3>
                <p className="text-muted-foreground">{user?.email}</p>
                <Badge className="mt-2">{user?.role}</Badge>
              </div>
            </div>

            {userOrg && (
              <div className="pt-6 border-t">
                <h4 className="font-semibold mb-2">Organização</h4>
                <div className="space-y-2">
                  <p className="text-sm">
                    <span className="text-muted-foreground">Nome:</span>{' '}
                    <span className="font-medium">{userOrg.nome}</span>
                  </p>
                  <p className="text-sm">
                    <span className="text-muted-foreground">Tipo:</span>{' '}
                    <span className="font-medium capitalize">{userOrg.tipo}</span>
                  </p>
                  <p className="text-sm">
                    <span className="text-muted-foreground">Plano Atual:</span>{' '}
                    <Badge variant="outline" className="ml-2">
                      {userOrg.planoAtual === 'basico' && 'Básico'}
                      {userOrg.planoAtual === 'intermediario' && 'Intermediário'}
                      {userOrg.planoAtual === 'avancado' && 'Avançado'}
                    </Badge>
                  </p>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  );
}
