import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "@/contexts/AuthContext";
import { MainLayout } from "@/components/MainLayout";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import HomeGestor from "./pages/HomeGestor";
import NovaFiscalizacao from "./pages/NovaFiscalizacao";
import Fiscalizacoes from "./pages/Fiscalizacoes";
import DetalhesFiscalizacao from "./pages/DetalhesFiscalizacao";
import RotaFiscalizacoes from "./pages/RotaFiscalizacoes";
import AgendaFiscalizacoes from "./pages/AgendaFiscalizacoes";
import MinhaConta from "./pages/MinhaConta";
import PesquisarProfissional from "./pages/PesquisarProfissional";
import PesquisarEstabelecimento from "./pages/PesquisarEstabelecimento";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? <MainLayout>{children}</MainLayout> : <Navigate to="/" replace />;
}

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AuthProvider>
          <Routes>
            <Route path="/" element={<Login />} />
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/home-gestor"
              element={
                <ProtectedRoute>
                  <HomeGestor />
                </ProtectedRoute>
              }
            />
            <Route
              path="/nova-fiscalizacao"
              element={
                <ProtectedRoute>
                  <NovaFiscalizacao />
                </ProtectedRoute>
              }
            />
            <Route
              path="/fiscalizacoes"
              element={
                <ProtectedRoute>
                  <Fiscalizacoes />
                </ProtectedRoute>
              }
            />
            <Route
              path="/fiscalizacao/:id"
              element={
                <ProtectedRoute>
                  <DetalhesFiscalizacao />
                </ProtectedRoute>
              }
            />
            <Route
              path="/rota-fiscalizacoes"
              element={
                <ProtectedRoute>
                  <RotaFiscalizacoes />
                </ProtectedRoute>
              }
            />
            <Route
              path="/agenda"
              element={
                <ProtectedRoute>
                  <AgendaFiscalizacoes />
                </ProtectedRoute>
              }
            />
            <Route
              path="/minha-conta"
              element={
                <ProtectedRoute>
                  <MinhaConta />
                </ProtectedRoute>
              }
            />
            <Route
              path="/pesquisar-profissional"
              element={
                <ProtectedRoute>
                  <PesquisarProfissional />
                </ProtectedRoute>
              }
            />
            <Route
              path="/pesquisar-estabelecimento"
              element={
                <ProtectedRoute>
                  <PesquisarEstabelecimento />
                </ProtectedRoute>
              }
            />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </AuthProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
