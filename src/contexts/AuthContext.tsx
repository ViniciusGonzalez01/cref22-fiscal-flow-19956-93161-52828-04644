import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Usuario } from '@/types/fiscalizacao';
import { mockUsuarios } from '@/data/mockData';

interface AuthContextType {
  usuario: Usuario | null;
  login: (email: string, senha: string) => Promise<boolean>;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [usuario, setUsuario] = useState<Usuario | null>(null);

  const login = async (email: string, senha: string): Promise<boolean> => {
    // Simulação de autenticação
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const user = mockUsuarios.find(u => u.email === email);
    
    if (user && senha === 'Teste@123') {
      setUsuario(user);
      localStorage.setItem('usuario', JSON.stringify(user));
      return true;
    }
    
    return false;
  };

  const logout = () => {
    setUsuario(null);
    localStorage.removeItem('usuario');
  };

  React.useEffect(() => {
    const savedUser = localStorage.getItem('usuario');
    if (savedUser) {
      setUsuario(JSON.parse(savedUser));
    }
  }, []);

  return (
    <AuthContext.Provider value={{
      usuario,
      login,
      logout,
      isAuthenticated: !!usuario,
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
