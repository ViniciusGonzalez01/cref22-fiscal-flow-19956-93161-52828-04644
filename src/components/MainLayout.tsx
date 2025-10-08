import { ReactNode } from "react";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/AppSidebar";
import { Menu } from "lucide-react";

interface MainLayoutProps {
  children: ReactNode;
}

export function MainLayout({ children }: MainLayoutProps) {
  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full">
        <AppSidebar />
        
        <div className="flex-1 flex flex-col">
          {/* Header com trigger */}
          <header className="h-14 border-b bg-card flex items-center px-4 sticky top-0 z-40">
            <SidebarTrigger className="hover:bg-muted rounded-md p-2 transition-colors">
              <Menu className="h-5 w-5" />
            </SidebarTrigger>
            <div className="ml-4">
              <h2 className="text-lg font-semibold text-foreground">Sistema de Fiscalização</h2>
            </div>
          </header>

          {/* Conteúdo principal */}
          <main className="flex-1 bg-background">
            {children}
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
