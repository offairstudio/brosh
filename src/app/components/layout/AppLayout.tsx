import React from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router';
import svgPaths from '../../../imports/Sidebar-4/svg-3sndz4co0x';
import {
  Home,
  FileText,
  Settings,
  LogOut,
  Menu,
  Users
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useAuth } from '@/app/context/AuthContext';

import { AgentSettingsPanel } from '@/app/components/loan/AgentSettings';
import {
  Dialog,
  DialogContent,
  DialogTrigger,
  DialogTitle,
  DialogDescription,
} from "@/app/components/ui/dialog";


interface SidebarItemProps {
  icon?: React.ElementType;
  label: string;
  active?: boolean;
  onClick?: () => void;
  collapsed?: boolean;
}

const SidebarItem = ({ icon: Icon, label, active, onClick, collapsed }: SidebarItemProps) => (
  <button
    onClick={onClick}
    className={cn(
      "w-full flex items-center gap-[12px] rounded-[12px] transition-all duration-200 group h-[44px]",
      active ? "bg-[#f1f3f4] text-[#002817]" : "text-[#002817] hover:bg-[#f5f5f7]",
      collapsed ? "px-0 justify-center" : "px-[12px] justify-start"
    )}
    title={collapsed ? label : undefined}
  >
    {Icon && <Icon size={20} className={cn(active ? "text-[#2457F5]" : "text-[#002817]")} />}
    {!collapsed && <span className="text-[13px] font-medium leading-[19.5px] text-right">{label}</span>}
  </button>
);

/* Map pathname → sidebar active key */
const getActiveKey = (pathname: string): string => {
  if (pathname === '/' || pathname.startsWith('/dashboard')) return 'home';
  if (pathname.startsWith('/documents')) return 'documents';
  if (pathname.startsWith('/customers')) return 'clients';
  return 'home';
};

/* Brosh Logo Components */
const BroshLogoText = () => {
  return (
    <div className="h-[13.553px] relative shrink-0 w-[48.881px]">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 48.8806 13.5533">
        <g>
          <path d={svgPaths.p3aa7c580} fill="#1D1D1F" />
          <path d={svgPaths.p38239e00} fill="#1D1D1F" />
          <path d={svgPaths.pabde980} fill="#1D1D1F" />
          <path d={svgPaths.pab93100} fill="#1D1D1F" />
        </g>
      </svg>
    </div>
  );
};

const BroshLogoIcon = () => {
  return (
    <div className="h-[29px] relative shrink-0 w-[18px]">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 29">
        <g clipPath="url(#clip0_496_3038)">
          <path d={svgPaths.p30f93b00} fill="black" />
        </g>
        <defs>
          <clipPath id="clip0_496_3038">
            <rect fill="white" height="29" width="18" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
};

const BroshLogoPill = () => {
  return (
    <div className="content-stretch flex h-[37px] items-center justify-center px-[9.906px] relative rounded-[4px] shrink-0 w-[36px]">
      <BroshLogoIcon />
    </div>
  );
};

const BroshLogo = ({ collapsed = false }: { collapsed?: boolean }) => (
  <div className="relative shrink-0">
    <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center relative size-full">
      <BroshLogoPill />
      {!collapsed && <BroshLogoText />}
    </div>
  </div>
);

export const AppLayout = () => {
  const [collapsed, setCollapsed] = React.useState(true);
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { logout } = useAuth();

  const activePage = getActiveKey(location.pathname);

  // Close mobile sidebar on navigation
  React.useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="flex h-screen bg-white overflow-hidden gap-[24px] pl-[24px] pr-[12px] py-[0px]" dir="rtl">
      {/* Mobile top bar */}
      <div className="fixed top-0 right-0 left-0 z-40 bg-white h-[52px] flex items-center px-4 md:hidden border-b border-[#f0f0f0]">
        <button onClick={() => setMobileOpen(true)} className="w-9 h-9 rounded-lg flex items-center justify-center hover:bg-[#f5f5f7] transition-colors">
          <Menu size={20} className="text-[#002817]" />
        </button>
        <div className="flex-1 flex justify-center">
          <div className="flex items-center justify-center w-[36px] h-[37px] rounded-[4px]">
            <BroshLogoIcon />
          </div>
        </div>
        <div className="w-9" /> {/* spacer for symmetry */}
      </div>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 bg-black/40 z-40 md:hidden" onClick={() => setMobileOpen(false)} />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "bg-white flex flex-col z-50 transition-all duration-300 rounded-[16px]",
          // Desktop
          "hidden md:flex",
          collapsed ? "md:w-[72px]" : "md:w-[200px]"
        )}
      >
        {/* Logo */}
        <div className="h-[64px] flex items-center justify-start px-[16px]">
          <BroshLogo collapsed={collapsed} />
        </div>

        {/* Nav Items */}
        <div className="flex-1 px-[12px] pt-[24px]">
          <div className="flex flex-col gap-[4px]">
            <SidebarItem icon={Home} label="דף הבית" active={activePage === 'home'} onClick={() => navigate('/')} collapsed={collapsed} />
            <SidebarItem icon={FileText} label="מסמכים" active={activePage === 'documents'} onClick={() => navigate('/documents')} collapsed={collapsed} />
            <SidebarItem icon={Users} label="לקוחות" active={activePage === 'clients'} onClick={() => navigate('/customers')} collapsed={collapsed} />
          </div>
        </div>

        {/* Bottom Section */}
        <div className="flex flex-col gap-[4px] px-[12px] pt-[13px] pb-[24px]">
          <Dialog>
            <DialogTrigger asChild>
              <button
                className={cn(
                  "w-full flex items-center gap-[12px] rounded-[12px] transition-all duration-200 h-[44px] hover:bg-[#f5f5f7]",
                  collapsed ? "px-0 justify-center" : "px-[12px] justify-start"
                )}
                title={collapsed ? "הגדרות" : undefined}
              >
                <Settings size={20} className="text-[#002817]" />
                {!collapsed && <span className="text-[13px] font-medium text-[#002817] leading-[19.5px] text-right">הגדרות</span>}
              </button>
            </DialogTrigger>
            <DialogContent className="max-w-[700px] p-0 border-0 bg-transparent" dir="rtl">
                <DialogTitle className="sr-only">הגדרות סוכן ומערכת</DialogTitle>
                <DialogDescription className="sr-only">הגדרות תצוגה, שליחה ושידור</DialogDescription>
                <AgentSettingsPanel />
            </DialogContent>
          </Dialog>
          <button
            onClick={handleLogout}
            className={cn(
              "w-full flex items-center gap-[12px] rounded-[12px] transition-all duration-200 h-[44px] hover:bg-[#f5f5f7]",
              collapsed ? "px-0 justify-center" : "px-[12px] justify-start"
            )}
            title={collapsed ? "יציאה" : undefined}
          >
            <LogOut size={20} className="text-[#002817]" />
            {!collapsed && <span className="text-[13px] font-medium text-[#002817] leading-[19.5px] text-right">יציאה</span>}
          </button>
          <button onClick={() => setCollapsed(!collapsed)}
            className={cn(
              "w-full flex items-center h-[44px] hover:bg-[#f5f5f7] rounded-[12px] transition-colors",
              collapsed ? "justify-center" : "justify-start px-[12px] gap-[12px]"
            )}>
             <Menu size={16} className="text-[#002817]" />
             {!collapsed && <span className="text-[13px] font-medium text-[#002817] leading-[19.5px] text-right">כווץ תפריט</span>}
          </button>
        </div>
      </aside>

      {/* Mobile sidebar drawer */}
      <aside
        className={cn(
          "fixed top-0 right-0 h-full w-[260px] bg-white flex flex-col z-50 transition-transform duration-300 md:hidden",
          mobileOpen ? "translate-x-0" : "translate-x-full"
        )}
      >
        {/* Logo */}
        <div className="h-[64px] flex items-center px-4 border-b border-[#f0f0f0] justify-end gap-4">
          <button onClick={() => setMobileOpen(false)} className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-[#f5f5f7]">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M12 4L4 12M4 4L12 12" stroke="#002817" strokeWidth="1.5" strokeLinecap="round" /></svg>
          </button>
          <BroshLogo collapsed={false} />
        </div>
        <div className="flex-1 px-[12px] pt-[24px]">
          <div className="flex flex-col gap-[4px]">
            <SidebarItem icon={Home} label="דף הבית" active={activePage === 'home'} onClick={() => navigate('/')} collapsed={false} />
            <SidebarItem icon={FileText} label="מסמכים" active={activePage === 'documents'} onClick={() => navigate('/documents')} collapsed={false} />
            <SidebarItem icon={Users} label="לקוחות" active={activePage === 'clients'} onClick={() => navigate('/customers')} collapsed={false} />
          </div>
        </div>
        <div className="flex flex-col gap-[4px] px-[12px] pt-[13px] pb-[24px]">
          <Dialog>
            <DialogTrigger asChild>
              <button className="w-full flex items-center gap-[12px] rounded-[12px] transition-all duration-200 h-[44px] hover:bg-[#f5f5f7] px-[12px] justify-start">
                <Settings size={20} className="text-[#002817]" />
                <span className="text-[13px] font-medium text-[#002817] leading-[19.5px] text-right">הגדרות</span>
              </button>
            </DialogTrigger>
            <DialogContent className="max-w-[700px] p-0 border-0 bg-transparent" dir="rtl">
              <DialogTitle className="sr-only">הגדרות סוכן ומערכת</DialogTitle>
              <DialogDescription className="sr-only">הגדרות תצוגה, שליחה ושידור</DialogDescription>
              <AgentSettingsPanel />
            </DialogContent>
          </Dialog>
          <button onClick={handleLogout} className="w-full flex items-center gap-[12px] rounded-[12px] transition-all duration-200 h-[44px] hover:bg-[#f5f5f7] px-[12px] justify-start">
            <LogOut size={20} className="text-[#002817]" />
            <span className="text-[13px] font-medium text-[#002817] leading-[19.5px] text-right">יציאה</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col h-full overflow-hidden pt-[52px] md:pt-0">
        <main className="flex-1 overflow-auto bg-white relative">
          <Outlet />
        </main>
      </div>
    </div>
  );
};