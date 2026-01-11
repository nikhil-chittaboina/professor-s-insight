import { motion } from 'framer-motion';
import { 
  Target, 
  AlertTriangle,
  CheckCircle,
  TrendingUp,
  BookOpen
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Cell
} from 'recharts';

interface TopicPerformance {
  topic: string;
  accuracy: number;
  questionsAttempted: number;
  correctAnswers: number;
  avgResponseTime: number;
}

interface StudentTopicsTabProps {
  topics: TopicPerformance[];
}

const StudentTopicsTab = ({ topics }: StudentTopicsTabProps) => {
  const sortedTopics = [...topics].sort((a, b) => a.accuracy - b.accuracy);
  const weakTopics = sortedTopics.filter(t => t.accuracy < 50);
  const strongTopics = sortedTopics.filter(t => t.accuracy >= 70);

  const getBarColor = (accuracy: number) => {
    if (accuracy >= 70) return 'hsl(var(--success))';
    if (accuracy >= 50) return 'hsl(var(--warning))';
    return 'hsl(var(--destructive))';
  };

  return (
    <div className="space-y-6">
      {/* Weak Topics Alert */}
      {weakTopics.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card p-6 border-destructive/30"
        >
          <div className="flex items-start gap-4">
            <div className="p-3 rounded-xl bg-destructive/10">
              <AlertTriangle className="w-6 h-6 text-destructive" />
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-foreground mb-2">
                Topics That Need Attention
              </h3>
              <p className="text-muted-foreground mb-4">
                Focus on these topics to improve your overall score:
              </p>
              <div className="flex flex-wrap gap-2">
                {weakTopics.map((topic) => (
                  <span
                    key={topic.topic}
                    className="px-3 py-1.5 rounded-full bg-destructive/10 text-destructive text-sm font-medium border border-destructive/20"
                  >
                    {topic.topic} ({topic.accuracy}%)
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* Strong Topics */}
      {strongTopics.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-card p-6 border-success/30"
        >
          <div className="flex items-start gap-4">
            <div className="p-3 rounded-xl bg-success/10">
              <CheckCircle className="w-6 h-6 text-success" />
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-foreground mb-2">
                Your Strong Topics
              </h3>
              <p className="text-muted-foreground mb-4">
                Great job on these topics! Keep it up:
              </p>
              <div className="flex flex-wrap gap-2">
                {strongTopics.map((topic) => (
                  <span
                    key={topic.topic}
                    className="px-3 py-1.5 rounded-full bg-success/10 text-success text-sm font-medium border border-success/20"
                  >
                    {topic.topic} ({topic.accuracy}%)
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* Topic Performance Chart */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="glass-card p-6"
      >
        <h3 className="text-lg font-semibold text-foreground mb-4">Accuracy by Topic</h3>
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={topics} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis 
                type="number" 
                domain={[0, 100]} 
                stroke="hsl(var(--muted-foreground))"
                fontSize={12}
              />
              <YAxis 
                type="category" 
                dataKey="topic" 
                stroke="hsl(var(--muted-foreground))"
                fontSize={12}
                width={120}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'hsl(var(--card))',
                  border: '1px solid hsl(var(--border))',
                  borderRadius: '8px',
                }}
                labelStyle={{ color: 'hsl(var(--foreground))' }}
                formatter={(value: number) => [`${value}%`, 'Accuracy']}
              />
              <Bar dataKey="accuracy" radius={[0, 4, 4, 0]}>
                {topics.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={getBarColor(entry.accuracy)} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </motion.div>

      {/* Detailed Topic Breakdown */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="glass-card overflow-hidden"
      >
        <div className="p-4 border-b border-border">
          <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-primary" />
            Detailed Topic Breakdown
          </h3>
        </div>
        <div className="divide-y divide-border">
          {sortedTopics.map((topic, index) => (
            <motion.div
              key={topic.topic}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 + index * 0.05 }}
              className="p-4 hover:bg-secondary/30 transition-colors"
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-3">
                  <div className={cn(
                    'p-2 rounded-lg',
                    topic.accuracy >= 70 && 'bg-success/10',
                    topic.accuracy >= 50 && topic.accuracy < 70 && 'bg-warning/10',
                    topic.accuracy < 50 && 'bg-destructive/10',
                  )}>
                    <Target className={cn(
                      'w-4 h-4',
                      topic.accuracy >= 70 && 'text-success',
                      topic.accuracy >= 50 && topic.accuracy < 70 && 'text-warning',
                      topic.accuracy < 50 && 'text-destructive',
                    )} />
                  </div>
                  <span className="font-medium text-foreground">{topic.topic}</span>
                </div>
                <span className={cn(
                  'text-lg font-bold font-mono',
                  topic.accuracy >= 70 && 'text-success',
                  topic.accuracy >= 50 && topic.accuracy < 70 && 'text-warning',
                  topic.accuracy < 50 && 'text-destructive',
                )}>
                  {topic.accuracy}%
                </span>
              </div>
              
              {/* Progress bar */}
              <div className="w-full h-2 bg-secondary rounded-full overflow-hidden mb-3">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${topic.accuracy}%` }}
                  transition={{ delay: 0.5 + index * 0.05, duration: 0.5 }}
                  className={cn(
                    'h-full rounded-full',
                    topic.accuracy >= 70 && 'bg-success',
                    topic.accuracy >= 50 && topic.accuracy < 70 && 'bg-warning',
                    topic.accuracy < 50 && 'bg-destructive',
                  )}
                />
              </div>

              <div className="flex gap-6 text-sm text-muted-foreground">
                <span>{topic.correctAnswers}/{topic.questionsAttempted} correct</span>
                <span>Avg time: {topic.avgResponseTime}s</span>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default StudentTopicsTab;
