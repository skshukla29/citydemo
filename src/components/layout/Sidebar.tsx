import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import {
  Home,
  FileText,
  Shield,
  Map,
  Gift,
  Info,
  Briefcase,
  BookOpen,
  Phone,
  HelpCircle,
  User,
  History,
  Bell,
  HeadphonesIcon,
  ChevronLeft,
  Building2,
  LogIn,
  UserPlus,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface SidebarProps {
  isCollapsed: boolean;
  onToggle: () => void;
}

const menuSections = [
  {
    title: 'Main Sections',
    items: [
      { icon: Home, label: 'Home', path: '/' },
      { icon: FileText, label: 'Citizen Dashboard', path: '/citizen' },
      { icon: Shield, label: 'Admin Panel', path: '/admin' },
      { icon: Map, label: 'Live Tracking', path: '/tracking' },
      { icon: Gift, label: 'Rewards Hub', path: '/rewards' },
    ]
  },
  {
    title: 'Essential Pages',
    items: [
      { icon: Info, label: 'About Us', path: '/about' },
      { icon: Briefcase, label: 'Services', path: '/services' },
      { icon: BookOpen, label: 'Blog/Updates', path: '/blog' },
      { icon: Phone, label: 'Contact Us', path: '/contact' },
      { icon: HelpCircle, label: 'FAQs', path: '/faqs' },
    ]
  },
  {
    title: 'Authentication',
    items: [
      { icon: LogIn, label: 'Login', path: '/login' },
      { icon: UserPlus, label: 'Register', path: '/register' },
    ]
  },
  {
    title: 'User Features',
    items: [
      { icon: User, label: 'Profile Settings', path: '/profile' },
      { icon: History, label: 'My Complaints', path: '/complaints' },
      { icon: Bell, label: 'Notifications', path: '/notifications' },
      { icon: HeadphonesIcon, label: 'Help & Support', path: '/support' },
    ]
  }
];

export const Sidebar: React.FC<SidebarProps> = ({ isCollapsed, onToggle }) => {
  const location = useLocation();

  return (
    <div className={cn(
      "fixed left-0 top-0 z-40 h-full bg-card border-r border-border transition-all duration-300 shadow-government-lg",
      isCollapsed ? "w-16" : "w-64"
    )}>
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        {!isCollapsed && (
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center">
              <Building2 className="w-5 h-5 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-foreground">CitySorter</h1>
              <p className="text-xs text-muted-foreground">Report • Track • Impact</p>
            </div>
          </div>
        )}
        <Button
          variant="ghost"
          size="sm"
          onClick={onToggle}
          className="p-2 hover:bg-secondary"
        >
          <ChevronLeft className={cn(
            "h-4 w-4 transition-transform",
            isCollapsed && "rotate-180"
          )} />
        </Button>
      </div>

      {/* Navigation */}
      <nav className="p-2 space-y-6 overflow-y-auto h-[calc(100vh-80px)]">
        {menuSections.map((section, sectionIndex) => (
          <div key={sectionIndex}>
            {!isCollapsed && (
              <h3 className="px-3 mb-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                {section.title}
              </h3>
            )}
            <div className="space-y-1">
              {section.items.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path;
                
                return (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    className={cn(
                      "flex items-center px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200",
                      "hover:bg-secondary hover:text-foreground",
                      isActive 
                        ? "bg-primary text-primary-foreground shadow-government-sm" 
                        : "text-muted-foreground",
                      isCollapsed && "justify-center px-2"
                    )}
                  >
                    <Icon className={cn("h-4 w-4", !isCollapsed && "mr-3")} />
                    {!isCollapsed && <span>{item.label}</span>}
                  </NavLink>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* Government Badge */}
      {!isCollapsed && (
        <div className="absolute bottom-4 left-4 right-4">
          <div className="bg-gradient-primary p-3 rounded-lg text-center">
            <p className="text-xs text-primary-foreground font-medium">
              Government of India
            </p>
            <p className="text-xs text-primary-foreground/80">
              Smart Cities Mission
            </p>
          </div>
        </div>
      )}
    </div>
  );
};