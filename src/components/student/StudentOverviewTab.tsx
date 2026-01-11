import { forwardRef } from 'react';
import { motion } from 'framer-motion';
import { 
  Target, 
  Zap, 
  Clock, 
  CheckCircle2,
  TrendingUp,
  TrendingDown,
  Award
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';

interface StudentStats {
  totalPoints: number;
  accuracy: number;
  avgResponseTime: number;
  questionsAttempted: number;
  correctAnswers: number;
  rank?: number;
  totalStudents?: number;
}

interface StudentOverviewTabProps {
  stats: StudentStats;
  performanceHistory: { session: string; accuracy: number; points: number }[];
}

const StatCard = forwardRef<HTMLDivElement, {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: React.ElementType;
  variant?: 'default' | 'success' | 'warning' | 'danger';
  delay?: number;
}>(({ title, value, subtitle, icon: Icon, variant = 'default', delay = 0 }, ref) => {
  const variantStyles = {
    default: 'text-primary',
    success: 'text-success',
    warning: 'text-warning',
    danger: 'text-destructive',
  };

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

const StudentOverviewTab = ({ stats, performanceHistory }: StudentOverviewTabProps) => {
  const getAccuracyVariant = (accuracy: number): 'success' | 'warning' | 'danger' => {
    if (accuracy >= 70) return 'success';
    if (accuracy >= 40) return 'warning';
    return 'danger';
  };

  const accuracyVariant = getAccuracyVariant(stats.accuracy);

  return (
    <div className="space-y-6">
      {/* Performance Summary */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Points"
          value={stats.totalPoints}
          subtitle={stats.rank ? `Rank #${stats.rank} of ${stats.totalStudents}` : undefined}
          icon={Award}
          variant="default"
          delay={0}
        />
        <StatCard
          title="Accuracy"
          value={`${stats.accuracy}%`}
          subtitle={stats.accuracy < 40 ? 'Needs improvement' : stats.accuracy >= 70 ? 'Great job!' : 'Keep practicing'}
          icon={Target}
          variant={accuracyVariant}
          delay={1}
        />
        <StatCard
          title="Avg Response Time"
          value={`${stats.avgResponseTime}s`}
          subtitle="Per question"
          icon={Clock}
          variant={stats.avgResponseTime > 8 ? 'warning' : 'success'}
          delay={2}
        />
        <StatCard
          title="Questions Attempted"
          value={stats.questionsAttempted}
          subtitle={`${stats.correctAnswers} correct`}
          icon={CheckCircle2}
          variant="default"
          delay={3}
        />
      </div>

      {/* Performance Feedback */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className={cn(
          'glass-card p-6',
          accuracyVariant === 'danger' && 'border-destructive/30',
          accuracyVariant === 'warning' && 'border-warning/30',
          accuracyVariant === 'success' && 'border-success/30',
        )}
      >
        <div className="flex items-start gap-4">
          <div className={cn(
            'p-3 rounded-xl',
            accuracyVariant === 'danger' && 'bg-destructive/10',
            accuracyVariant === 'warning' && 'bg-warning/10',
            accuracyVariant === 'success' && 'bg-success/10',
          )}>
            {accuracyVariant === 'danger' ? (
              <TrendingDown className="w-6 h-6 text-destructive" />
            ) : (
              <TrendingUp className={cn('w-6 h-6', accuracyVariant === 'success' ? 'text-success' : 'text-warning')} />
            )}
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground mb-1">
              {accuracyVariant === 'danger' && "Let's Work on This Together!"}
              {accuracyVariant === 'warning' && "You're Making Progress!"}
              {accuracyVariant === 'success' && "Excellent Performance!"}
            </h3>
            <p className="text-muted-foreground">
              {accuracyVariant === 'danger' && "Don't worry! Check out the Topic Analysis to see which areas need more focus. Small improvements each day lead to big results."}
              {accuracyVariant === 'warning' && "You're on the right track! Focus on the topics with lower accuracy to boost your overall score."}
              {accuracyVariant === 'success' && "You're doing great! Keep up the excellent work and help your classmates who might be struggling."}
            </p>
          </div>
        </div>
      </motion.div>

      {/* Performance History Chart */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="glass-card p-6"
      >
        <h3 className="text-lg font-semibold text-foreground mb-4">Performance History</h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={performanceHistory}>
              <defs>
                <linearGradient id="studentAccuracyGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(var(--accent))" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="hsl(var(--accent))" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis 
                dataKey="session" 
                stroke="hsl(var(--muted-foreground))"
                fontSize={12}
              />
              <YAxis 
                stroke="hsl(var(--muted-foreground))"
                fontSize={12}
                domain={[0, 100]}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'hsl(var(--card))',
                  border: '1px solid hsl(var(--border))',
                  borderRadius: '8px',
                }}
                labelStyle={{ color: 'hsl(var(--foreground))' }}
              />
              <Area
                type="monotone"
                dataKey="accuracy"
                stroke="hsl(var(--accent))"
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#studentAccuracyGradient)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </motion.div>
    </div>
  );
};

export default StudentOverviewTab;
