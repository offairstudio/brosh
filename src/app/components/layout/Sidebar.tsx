import React from 'react';
import { useNavigate, useLocation } from 'react-router';
import { Home, FileText, Users, Settings, LogOut, Menu } from 'lucide-react';
import { cn } from '@/lib/utils';
import svgPaths from '@/imports/CarLoanManagementPrototype-1-1/svg-2e6ab1xs23';

/* ─── Logo Components ─── */
function BroshLogoText() {
  return (
    <svg className="h-[13.553px] w-[48.881px]" fill="none" preserveAspectRatio="none" viewBox="0 0 48.8806 13.5533">
      <g>
        <path d={svgPaths.p3aa7c580} fill="#1D1D1F" />
        <path d={svgPaths.p38239e00} fill="#1D1D1F" />
        <path d={svgPaths.pabde980} fill="#1D1D1F" />
        <path d={svgPaths.pab93100} fill="#1D1D1F" />
      </g>
    </svg>
  );
}

function BroshLogoPill() {
  return (
    <div className="flex h-[37px] w-[36px] items-center justify-center rounded-[4px] px-[9.906px]">
      <svg className="h-[29px] w-[18px]" fill="none" preserveAspectRatio="none" viewBox="0 0 18 29">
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
}

interface NavItem {
  id: string;
  label: string;
  icon: React.ElementType;
  path: string;
}

const mainNavItems: NavItem[] = [
  { id: 'home', label: 'דף הבית', icon: Home, path: '/' },
  { id: 'documents', label: 'מסמכים', icon: FileText, path: '/documents' },
  { id: 'clients', label: 'לקוחות', icon: Users, path: '/clients' },
];

interface SidebarProps {
  className?: string;
}

export const Sidebar: React.FC<SidebarProps> = ({ className }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [collapsed, setCollapsed] = React.useState(false);

  const handleNavigate = (path: string) => {
    navigate(path);
  };

  const handleLogout = () => {
    // Clear any auth state and navigate to login
    navigate('/login');
  };

  return (
    <div
      className={cn(
        'flex flex-col bg-white h-full rounded-[16px] transition-all duration-300',
        collapsed ? 'w-[72px]' : 'w-[183px]',
        className
      )}
      dir="rtl"
    >
      {/* Logo Section */}
      <div className="flex h-[64px] items-center justify-end px-[16px]">
        {!collapsed && (
          <div className="flex items-center gap-0">
            <BroshLogoPill />
            <BroshLogoText />
          </div>
        )}
        {collapsed && <BroshLogoPill />}
      </div>

      {/* Main Navigation */}
      <div className="flex-1 px-[12px] pt-[24px]">
        <div className="flex flex-col gap-[4px]">
          {mainNavItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;

            return (
              <button
                key={item.id}
                onClick={() => handleNavigate(item.path)}
                className={cn(
                  'flex h-[44px] items-center justify-end gap-[12px] rounded-[12px] px-[12px] transition-all',
                  isActive
                    ? 'bg-[#f1f3f4] text-[#002817]'
                    : 'text-[#002817] hover:bg-[#f5f5f7]'
                )}
              >
                {!collapsed && (
                  <span className="font-['Heebo'] text-[13px] font-medium leading-[19.5px]">
                    {item.label}
                  </span>
                )}
                <Icon
                  size={20}
                  className={cn(
                    isActive ? 'text-[#2457F5]' : 'text-[#002817]'
                  )}
                />
              </button>
            );
          })}
        </div>
      </div>

      {/* Bottom Section */}
      <div className="flex flex-col gap-[4px] px-[24px] pt-[13px] pb-[24px]">
        {/* Settings */}
        <button
          onClick={() => handleNavigate('/settings')}
          className="flex h-[44px] items-center justify-end gap-[12px] rounded-[10px] transition-all hover:bg-[#f5f5f7]"
        >
          {!collapsed && (
            <span className="font-['Heebo'] text-[13px] font-medium leading-[19.5px] text-black">
              הגדרות
            </span>
          )}
          <Settings size={20} className="text-black" />
        </button>

        {/* Logout */}
        <button
          onClick={handleLogout}
          className="flex h-[44px] items-center justify-end gap-[12px] rounded-[10px] transition-all hover:bg-[#f5f5f7]"
        >
          {!collapsed && (
            <span className="font-['Heebo'] text-[13px] font-medium leading-[19.5px] text-black">
              יציאה
            </span>
          )}
          <LogOut size={20} className="text-black" />
        </button>

        {/* Collapse Toggle */}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="flex h-[44px] items-center justify-end gap-[12px] rounded-[10px] transition-all hover:bg-[#f5f5f7]"
        >
          {!collapsed && (
            <span className="font-['Heebo'] text-[13px] font-medium leading-[19.5px] text-black">
              כווץ תפריט
            </span>
          )}
          <Menu size={16} className="text-black" />
        </button>
      </div>
    </div>
  );
};
