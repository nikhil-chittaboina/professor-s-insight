import { motion } from 'framer-motion';
import { Star, Clock, TrendingUp, Users, Info } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { cn } from '@/lib/utils';

interface ScoringTabProps {
  scoringRules: {
    basePoints: number;
    timeBonus: boolean;
    timeBonusThreshold: number;
    timePenalty: boolean;
    timePenaltyThreshold: number;
  };
  pointsDistribution: { range: string; count: number }[];
  avgPointsPerStudent: number;
  topScorers: { name: string; points: number }[];
}

const ScoringTab = ({ scoringRules, pointsDistribution, avgPointsPerStudent, topScorers }: ScoringTabProps) => {
  return (
    <div className="space-y-6">
      {/* Scoring Rules Card */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card p-6"
      >
        <div className="flex items-center gap-2 mb-4">
          <Info className="w-5 h-5 text-primary" />
          <h3 className="text-lg font-semibold">Scoring Rules (Read-Only)</h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 rounded-lg bg-secondary/50 border border-border">
            <div className="flex items-center gap-2 mb-2">
              <Star className="w-4 h-4 text-warning" />
              <span className="text-sm text-muted-foreground">Base Points</span>
            </div>
            <p className="text-2xl font-bold font-mono text-foreground">
              {scoringRules.basePoints} pts
            </p>
            <p className="text-xs text-muted-foreground mt-1">Per correct answer</p>
          </div>
          
          <div className={cn(
            'p-4 rounded-lg border',
            scoringRules.timeBonus 
              ? 'bg-success/5 border-success/20' 
              : 'bg-secondary/50 border-border'
          )}>
            <div className="flex items-center gap-2 mb-2">
              <Clock className="w-4 h-4 text-success" />
              <span className="text-sm text-muted-foreground">Time Bonus</span>
            </div>
            {scoringRules.timeBonus ? (
              <>
                <p className="text-2xl font-bold font-mono text-success">+5 pts</p>
                <p className="text-xs text-muted-foreground mt-1">
                  If answered under {scoringRules.timeBonusThreshold}s
                </p>
              </>
            ) : (
              <p className="text-lg font-medium text-muted-foreground">Disabled</p>
            )}
          </div>
          
          <div className={cn(
            'p-4 rounded-lg border',
            scoringRules.timePenalty 
              ? 'bg-destructive/5 border-destructive/20' 
              : 'bg-secondary/50 border-border'
          )}>
            <div className="flex items-center gap-2 mb-2">
              <Clock className="w-4 h-4 text-destructive" />
              <span className="text-sm text-muted-foreground">Time Penalty</span>
            </div>
            {scoringRules.timePenalty ? (
              <>
                <p className="text-2xl font-bold font-mono text-destructive">-2 pts</p>
                <p className="text-xs text-muted-foreground mt-1">
                  If answered after {scoringRules.timePenaltyThreshold}s
                </p>
              </>
            ) : (
              <p className="text-lg font-medium text-muted-foreground">Disabled</p>
            )}
          </div>
        </div>
      </motion.div>

      {/* Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Points Distribution Chart */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-card p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-primary" />
              Points Distribution
            </h3>
            <div className="text-right">
              <p className="text-xs text-muted-foreground">Class Average</p>
              <p className="text-xl font-bold font-mono text-primary">{avgPointsPerStudent} pts</p>
            </div>
          </div>
          
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={pointsDistribution}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(222, 30%, 18%)" />
                <XAxis 
                  dataKey="range" 
                  stroke="hsl(215, 20%, 55%)" 
                  fontSize={11}
                  tickLine={false}
                />
                <YAxis 
                  stroke="hsl(215, 20%, 55%)" 
                  fontSize={11}
                  tickLine={false}
                />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: 'hsl(222, 47%, 10%)',
                    border: '1px solid hsl(222, 30%, 18%)',
                    borderRadius: '8px',
                    color: 'hsl(210, 40%, 98%)',
                  }}
                  formatter={(value: number) => [`${value} students`, 'Count']}
                />
                <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                  {pointsDistribution.map((_, index) => (
                    <Cell 
                      key={`cell-${index}`} 
                      fill={`hsl(187, 85%, ${50 + index * 5}%)`}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Top Scorers */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-card p-6"
        >
          <h3 className="text-lg font-semibold flex items-center gap-2 mb-4">
            <Users className="w-5 h-5 text-warning" />
            Top Scorers
          </h3>
          
          <div className="space-y-3">
            {topScorers.map((scorer, index) => (
              <div 
                key={scorer.name}
                className="flex items-center gap-3 p-3 rounded-lg bg-secondary/30"
              >
                <div className={cn(
                  'w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold',
                  index === 0 && 'bg-warning/20 text-warning',
                  index === 1 && 'bg-muted text-muted-foreground',
                  index === 2 && 'bg-orange-500/20 text-orange-400',
                  index > 2 && 'bg-secondary text-muted-foreground'
                )}>
                  {index + 1}
                </div>
                <div className="flex-1">
                  <p className="font-medium text-foreground">{scorer.name}</p>
                </div>
                <div className="text-right">
                  <p className="font-mono font-bold text-primary">{scorer.points}</p>
                  <p className="text-xs text-muted-foreground">points</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ScoringTab;
