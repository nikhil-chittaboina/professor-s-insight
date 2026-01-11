import { motion } from 'framer-motion';
import { 
  TrendingUp, 
  Calendar,
  Clock,
  Zap,
  Award
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Legend
} from 'recharts';

interface SessionHistory {
  session: string;
  date: string;
  accuracy: number;
  points: number;
  questionsAttempted: number;
  avgResponseTime: number;
}

interface StudentProgressTabProps {
  sessionHistory: SessionHistory[];
  improvementStats: {
    accuracyChange: number;
    pointsChange: number;
    speedChange: number;
  };
}

const StudentProgressTab = ({ sessionHistory, improvementStats }: StudentProgressTabProps) => {
  const isImproving = improvementStats.accuracyChange > 0;

  return (
    <div className="space-y-6">
      {/* Improvement Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className={cn(
            'stat-card',
            improvementStats.accuracyChange > 0 ? 'border-success/20' : 'border-destructive/20'
          )}
        >
          <div className="flex items-center justify-between mb-4">
            <div className={cn(
              'p-2.5 rounded-lg',
              improvementStats.accuracyChange > 0 ? 'bg-success/10' : 'bg-destructive/10'
            )}>
              <TrendingUp className={cn(
                'w-5 h-5',
                improvementStats.accuracyChange > 0 ? 'text-success' : 'text-destructive'
              )} />
            </div>
            <span className={cn(
              'text-sm font-medium px-2 py-1 rounded-full',
              improvementStats.accuracyChange > 0 
                ? 'bg-success/10 text-success' 
                : 'bg-destructive/10 text-destructive'
            )}>
              {improvementStats.accuracyChange > 0 ? '+' : ''}{improvementStats.accuracyChange}%
            </span>
          </div>
          <h3 className="text-sm text-muted-foreground mb-1">Accuracy Trend</h3>
          <p className={cn(
            'text-lg font-semibold',
            improvementStats.accuracyChange > 0 ? 'text-success' : 'text-destructive'
          )}>
            {improvementStats.accuracyChange > 0 ? 'Improving' : 'Needs Work'}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className={cn(
            'stat-card',
            improvementStats.pointsChange > 0 ? 'border-primary/20' : 'border-warning/20'
          )}
        >
          <div className="flex items-center justify-between mb-4">
            <div className={cn(
              'p-2.5 rounded-lg',
              improvementStats.pointsChange > 0 ? 'bg-primary/10' : 'bg-warning/10'
            )}>
              <Award className={cn(
                'w-5 h-5',
                improvementStats.pointsChange > 0 ? 'text-primary' : 'text-warning'
              )} />
            </div>
            <span className={cn(
              'text-sm font-medium px-2 py-1 rounded-full',
              improvementStats.pointsChange > 0 
                ? 'bg-primary/10 text-primary' 
                : 'bg-warning/10 text-warning'
            )}>
              {improvementStats.pointsChange > 0 ? '+' : ''}{improvementStats.pointsChange}
            </span>
          </div>
          <h3 className="text-sm text-muted-foreground mb-1">Points Trend</h3>
          <p className="text-lg font-semibold text-foreground">
            Per Session
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className={cn(
            'stat-card',
            improvementStats.speedChange < 0 ? 'border-success/20' : 'border-warning/20'
          )}
        >
          <div className="flex items-center justify-between mb-4">
            <div className={cn(
              'p-2.5 rounded-lg',
              improvementStats.speedChange < 0 ? 'bg-success/10' : 'bg-warning/10'
            )}>
              <Zap className={cn(
                'w-5 h-5',
                improvementStats.speedChange < 0 ? 'text-success' : 'text-warning'
              )} />
            </div>
            <span className={cn(
              'text-sm font-medium px-2 py-1 rounded-full',
              improvementStats.speedChange < 0 
                ? 'bg-success/10 text-success' 
                : 'bg-warning/10 text-warning'
            )}>
              {improvementStats.speedChange < 0 ? '' : '+'}{improvementStats.speedChange}s
            </span>
          </div>
          <h3 className="text-sm text-muted-foreground mb-1">Response Speed</h3>
          <p className={cn(
            'text-lg font-semibold',
            improvementStats.speedChange < 0 ? 'text-success' : 'text-warning'
          )}>
            {improvementStats.speedChange < 0 ? 'Getting Faster' : 'Take Your Time'}
          </p>
        </motion.div>
      </div>

      {/* Progress Chart */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="glass-card p-6"
      >
        <h3 className="text-lg font-semibold text-foreground mb-4">Performance Over Time</h3>
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={sessionHistory}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis 
                dataKey="session" 
                stroke="hsl(var(--muted-foreground))"
                fontSize={12}
              />
              <YAxis 
                yAxisId="left"
                stroke="hsl(var(--muted-foreground))"
                fontSize={12}
                domain={[0, 100]}
              />
              <YAxis 
                yAxisId="right"
                orientation="right"
                stroke="hsl(var(--muted-foreground))"
                fontSize={12}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'hsl(var(--card))',
                  border: '1px solid hsl(var(--border))',
                  borderRadius: '8px',
                }}
                labelStyle={{ color: 'hsl(var(--foreground))' }}
              />
              <Legend />
              <Line
                yAxisId="left"
                type="monotone"
                dataKey="accuracy"
                name="Accuracy %"
                stroke="hsl(var(--accent))"
                strokeWidth={2}
                dot={{ fill: 'hsl(var(--accent))', strokeWidth: 2 }}
                activeDot={{ r: 6 }}
              />
              <Line
                yAxisId="right"
                type="monotone"
                dataKey="points"
                name="Points"
                stroke="hsl(var(--primary))"
                strokeWidth={2}
                dot={{ fill: 'hsl(var(--primary))', strokeWidth: 2 }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </motion.div>

      {/* Session History */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="glass-card overflow-hidden"
      >
        <div className="p-4 border-b border-border">
          <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
            <Calendar className="w-5 h-5 text-primary" />
            Session History
          </h3>
        </div>
        <div className="divide-y divide-border">
          {sessionHistory.map((session, index) => (
            <motion.div
              key={session.session}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 + index * 0.05 }}
              className="p-4 hover:bg-secondary/30 transition-colors"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-medium text-foreground">{session.session}</h4>
                  <p className="text-sm text-muted-foreground">{session.date}</p>
                </div>
                <div className="flex items-center gap-6">
                  <div className="text-center">
                    <p className={cn(
                      'text-lg font-bold font-mono',
                      session.accuracy >= 70 ? 'text-success' : session.accuracy >= 50 ? 'text-warning' : 'text-destructive'
                    )}>
                      {session.accuracy}%
                    </p>
                    <p className="text-xs text-muted-foreground">Accuracy</p>
                  </div>
                  <div className="text-center">
                    <p className="text-lg font-bold font-mono text-primary">{session.points}</p>
                    <p className="text-xs text-muted-foreground">Points</p>
                  </div>
                  <div className="text-center">
                    <p className="text-lg font-bold font-mono text-foreground">{session.avgResponseTime}s</p>
                    <p className="text-xs text-muted-foreground">Avg Time</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default StudentProgressTab;
