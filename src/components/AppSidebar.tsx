import { NavLink, useLocation } from "react-router-dom";
import { LayoutDashboard, FileText, Calendar, Map, Search, Building2, User, ClipboardList, LogOut } from "lucide-react";
import { Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent, SidebarGroupLabel, SidebarMenu, SidebarMenuButton, SidebarMenuItem, useSidebar } from "@/components/ui/sidebar";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useAuth } from "@/contexts/AuthContext";
import logoCref from "@/assets/logo-cref.png";
const menuItems = [{
  title: "Dashboard",
  url: "/dashboard",
  icon: LayoutDashboard
}, {
  title: "Nova Fiscalização",
  url: "/nova-fiscalizacao",
  icon: ClipboardList
}, {
  title: "Fiscalizações",
  url: "/fiscalizacoes",
  icon: FileText
}, {
  title: "Agenda",
  url: "/agenda",
  icon: Calendar
}, {
  title: "Rota",
  url: "/rota-fiscalizacoes",
  icon: Map
}];
const searchItems = [{
  title: "Pesquisar Profissional",
  url: "/pesquisar-profissional",
  icon: User
}, {
  title: "Pesquisar Estabelecimento",
  url: "/pesquisar-estabelecimento",
  icon: Building2
}];
export function AppSidebar() {
  const {
    state
  } = useSidebar();
  const location = useLocation();
  const {
    usuario,
    logout
  } = useAuth();
  const collapsed = state === "collapsed";
  const isActive = (path: string) => location.pathname === path;
  const getNavCls = ({
    isActive
  }: {
    isActive: boolean;
  }) => `transition-all text-[#cbd5e1] ${isActive ? "bg-sidebar-accent font-medium" : "hover:bg-sidebar-accent/50"}`;
  return <Sidebar className={`border-r transition-all ${collapsed ? "w-14 md:w-16" : "w-56 md:w-64"}`} collapsible="icon">
      <SidebarContent className="bg-sidebar">
        {/* Logo e Perfil */}
        <div className={`p-3 md:p-4 border-b ${collapsed ? "flex justify-center" : ""}`}>
          {collapsed ? <img src={logoCref} alt="CREF" className="h-8 w-8 md:h-10 md:w-10 object-contain rounded-lg" /> : <>
              <div className="flex justify-center mb-3 md:mb-4">
                
              </div>
              <div className="flex flex-col items-center gap-2">
                <Avatar className="h-16 w-16 md:h-20 md:w-20 border-4 border-primary/20">
                  <AvatarImage src="" alt={usuario?.nome || "Usuário"} />
                  <AvatarFallback className="bg-primary text-primary-foreground text-base md:text-lg">
                    {usuario?.nome?.charAt(0).toUpperCase() || "U"}
                  </AvatarFallback>
                </Avatar>
                <div className="text-center">
                  <p className="font-semibold text-xs md:text-sm">{usuario?.nome || "Usuário"}</p>
                  <p className="text-[10px] md:text-xs text-muted-foreground">{usuario?.perfil || "Fiscal"}</p>
                </div>
              </div>
            </>}
        </div>

        {/* Menu Principal */}
        <SidebarGroup>
          {!collapsed && <SidebarGroupLabel className="text-[10px] md:text-xs font-semibold uppercase tracking-wide">Navegação</SidebarGroupLabel>}
          <SidebarGroupContent>
            <SidebarMenu>
              {menuItems.map(item => <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <NavLink to={item.url} end className={getNavCls}>
                      <item.icon className={`${collapsed ? "" : "mr-2 md:mr-3"} h-4 w-4 md:h-5 md:w-5`} />
                      {!collapsed && <span className="text-slate-300 text-xs md:text-sm">{item.title}</span>}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>)}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {/* Menu de Pesquisa */}
        <SidebarGroup>
          {!collapsed && <SidebarGroupLabel className="text-[10px] md:text-xs font-semibold uppercase tracking-wide">Pesquisar</SidebarGroupLabel>}
          <SidebarGroupContent>
            <SidebarMenu>
              {searchItems.map(item => <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <NavLink to={item.url} end className={getNavCls}>
                      <item.icon className={`${collapsed ? "" : "mr-2 md:mr-3"} h-4 w-4 md:h-5 md:w-5`} />
                      {!collapsed && <span className="text-slate-300 text-xs md:text-sm">{item.title}</span>}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>)}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {/* Minha Conta e Logout */}
        <div className="mt-auto border-t">
          <SidebarGroup>
            <SidebarGroupContent>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton asChild>
                    <NavLink to="/minha-conta" end className={getNavCls}>
                      <User className={`${collapsed ? "" : "mr-2 md:mr-3"} h-4 w-4 md:h-5 md:w-5`} />
                      {!collapsed && <span className="text-slate-400 text-xs md:text-sm">Minha Conta</span>}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton onClick={logout} className="text-sidebar-foreground hover:bg-destructive/10 hover:text-destructive">
                    <LogOut className={`${collapsed ? "" : "mr-2 md:mr-3"} h-4 w-4 md:h-5 md:w-5`} />
                    {!collapsed && <span className="text-xs md:text-sm">Sair</span>}
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </div>
      </SidebarContent>
    </Sidebar>;
}