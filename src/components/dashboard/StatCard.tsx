import { forwardRef } from 'react';
import { motion } from 'framer-motion';
import { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

interface StatCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: LucideIcon;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  variant?: 'default' | 'success' | 'warning' | 'danger';
  delay?: number;
}

const variantStyles = {
  default: 'text-primary',
  success: 'text-success',
  warning: 'text-warning',
  danger: 'text-destructive',
};

const StatCard = forwardRef<HTMLDivElement, StatCardProps>(({ 
  title, 
  value, 
  subtitle, 
  icon: Icon, 
  trend, 
  variant = 'default',
  delay = 0 
}, ref) => {
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: delay * 0.1, duration: 0.4 }}
      className="stat-card group"
    >
      <div className="flex items-start justify-between mb-4">
        <div className={cn(
          'p-2.5 rounded-lg transition-all',
          variant === 'default' && 'bg-primary/10 group-hover:bg-primary/20',
          variant === 'success' && 'bg-success/10 group-hover:bg-success/20',
          variant === 'warning' && 'bg-warning/10 group-hover:bg-warning/20',
          variant === 'danger' && 'bg-destructive/10 group-hover:bg-destructive/20',
        )}>
          <Icon className={cn('w-5 h-5', variantStyles[variant])} />
        </div>
        {trend && (
          <span className={cn(
            'text-xs font-medium px-2 py-1 rounded-full',
            trend.isPositive 
              ? 'bg-success/10 text-success' 
              : 'bg-destructive/10 text-destructive'
          )}>
            {trend.isPositive ? '+' : ''}{trend.value}%
          </span>
        )}
      </div>
      
      <h3 className="text-sm text-muted-foreground mb-1">{title}</h3>
      <p className={cn('text-3xl font-bold font-mono', variantStyles[variant])}>
        {value}
      </p>
      {subtitle && (
        <p className="text-xs text-muted-foreground mt-2">{subtitle}</p>
      )}
    </motion.div>
  );
});

StatCard.displayName = 'StatCard';

export default StatCard;
