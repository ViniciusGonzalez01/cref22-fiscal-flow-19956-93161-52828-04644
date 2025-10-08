import { ReactNode, useEffect } from "react";
import { SidebarProvider, SidebarTrigger, useSidebar } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/AppSidebar";
import { Menu } from "lucide-react";
import { useIsMobile } from "@/hooks/use-mobile";

interface MainLayoutProps {
  children: ReactNode;
}

function MainLayoutContent({ children }: MainLayoutProps) {
  const isMobile = useIsMobile();
  const { setOpen } = useSidebar();

  useEffect(() => {
    // Auto-collapse sidebar on mobile and tablet
    if (isMobile || window.innerWidth <= 1280) {
      setOpen(false);
    } else {
      setOpen(true);
    }
  }, [isMobile, setOpen]);

  return (
    <div className="min-h-screen flex w-full">
      <AppSidebar />
      
      <div className="flex-1 flex flex-col">
        {/* Header com trigger */}
        <header className="h-12 md:h-14 border-b bg-card flex items-center px-3 md:px-4 sticky top-0 z-40">
          <SidebarTrigger className="hover:bg-muted rounded-md p-2 transition-colors">
            <Menu className="h-5 w-5" />
          </SidebarTrigger>
          <div className="ml-2 md:ml-4">
            <h2 className="text-sm md:text-lg font-semibold text-foreground">Sistema de Fiscalização</h2>
          </div>
        </header>

        {/* Conteúdo principal */}
        <main className="flex-1 bg-background overflow-x-hidden">
          {children}
        </main>
      </div>
    </div>
  );
}

export function MainLayout({ children }: MainLayoutProps) {
  return (
    <SidebarProvider>
      <MainLayoutContent>{children}</MainLayoutContent>
    </SidebarProvider>
  );
}
