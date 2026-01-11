import { motion } from 'framer-motion';
import { useAuth } from '@/hooks/useAuth';
import { 
  LayoutDashboard, 
  Target, 
  Trophy,
  TrendingUp,
  LogOut,
  User
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface StudentSidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const menuItems = [
  { id: 'overview', label: 'My Performance', icon: LayoutDashboard },
  { id: 'topics', label: 'Topic Analysis', icon: Target },
  { id: 'progress', label: 'Progress', icon: TrendingUp },
  { id: 'achievements', label: 'My Badges', icon: Trophy },
];

const StudentSidebar = ({ activeTab, setActiveTab }: StudentSidebarProps) => {
  const { user, signOut } = useAuth();

  return (
    <aside className="w-64 h-screen bg-sidebar border-r border-sidebar-border flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b border-sidebar-border">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-accent/10 border border-accent/20">
            <User className="w-6 h-6 text-accent" />
          </div>
          <div>
            <h1 className="font-bold text-sidebar-foreground">Student Portal</h1>
            <p className="text-xs text-muted-foreground">QuizAnalytics</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-1">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          
          return (
            <motion.button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              whileHover={{ x: 4 }}
              whileTap={{ scale: 0.98 }}
              className={cn(
                'w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left transition-all',
                isActive
                  ? 'bg-accent/10 text-accent border border-accent/20'
                  : 'text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-foreground'
              )}
            >
              <Icon className="w-5 h-5" />
              <span className="font-medium text-sm">{item.label}</span>
              {isActive && (
                <motion.div
                  layoutId="studentActiveIndicator"
                  className="ml-auto w-1.5 h-1.5 rounded-full bg-accent"
                />
              )}
            </motion.button>
          );
        })}
      </nav>

      {/* User & Logout */}
      <div className="p-4 border-t border-sidebar-border">
        <div className="flex items-center gap-3 mb-3 px-3">
          <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center">
            <span className="text-sm font-medium text-accent">
              {user?.email?.charAt(0).toUpperCase()}
            </span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-sidebar-foreground truncate">
              {user?.user_metadata?.full_name || user?.email}
            </p>
            <p className="text-xs text-muted-foreground">Student</p>
          </div>
        </div>
        <button
          onClick={signOut}
          className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors"
        >
          <LogOut className="w-4 h-4" />
          <span className="text-sm">Sign Out</span>
        </button>
      </div>
    </aside>
  );
};

export default StudentSidebar;
