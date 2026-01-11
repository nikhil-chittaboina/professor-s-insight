import { motion } from 'framer-motion';
import { Trophy, Users } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  earnedCount: number;
}

interface AchievementsTabProps {
  achievements: Achievement[];
  totalStudents: number;
}

const COLORS = [
  'hsl(38, 92%, 55%)',   // Gold
  'hsl(187, 85%, 53%)',  // Cyan
  'hsl(142, 76%, 45%)',  // Green
  'hsl(270, 70%, 55%)',  // Purple
  'hsl(0, 72%, 51%)',    // Red
  'hsl(200, 90%, 45%)',  // Blue
  'hsl(160, 80%, 40%)',  // Teal
];

const AchievementsTab = ({ achievements, totalStudents }: AchievementsTabProps) => {
  const chartData = achievements.map(a => ({
    name: a.name,
    count: a.earnedCount,
  }));

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold flex items-center gap-2">
          <Trophy className="w-5 h-5 text-warning" />
          Badge Distribution
        </h2>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Users className="w-4 h-4" />
          <span>{totalStudents} students in class</span>
        </div>
      </div>

      {/* Distribution Chart */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card p-6"
      >
        <h3 className="text-md font-medium text-muted-foreground mb-4">Badges Earned by Class</h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(222, 30%, 18%)" horizontal={false} />
              <XAxis 
                type="number"
                stroke="hsl(215, 20%, 55%)" 
                fontSize={11}
                tickLine={false}
              />
              <YAxis 
                type="category"
                dataKey="name"
                stroke="hsl(215, 20%, 55%)" 
                fontSize={11}
                tickLine={false}
                width={120}
              />
              <Tooltip 
                contentStyle={{
                  backgroundColor: 'hsl(222, 47%, 10%)',
                  border: '1px solid hsl(222, 30%, 18%)',
                  borderRadius: '8px',
                  color: 'hsl(210, 40%, 98%)',
                }}
                formatter={(value: number) => [`${value} students`, 'Earned by']}
              />
              <Bar dataKey="count" radius={[0, 4, 4, 0]}>
                {chartData.map((_, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </motion.div>

      {/* Achievements Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {achievements.map((achievement, index) => (
          <motion.div
            key={achievement.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.05 }}
            className="glass-card p-5 group hover:border-primary/30 transition-all"
          >
            <div className="flex items-start gap-4">
              <div className="text-4xl">{achievement.icon}</div>
              <div className="flex-1">
                <h4 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                  {achievement.name}
                </h4>
                <p className="text-sm text-muted-foreground mt-1">{achievement.description}</p>
                <div className="mt-3 flex items-center gap-2">
                  <div className="flex -space-x-2">
                    {[...Array(Math.min(3, achievement.earnedCount))].map((_, i) => (
                      <div 
                        key={i}
                        className="w-6 h-6 rounded-full bg-primary/20 border-2 border-card flex items-center justify-center"
                      >
                        <span className="text-xs text-primary">
                          {String.fromCharCode(65 + i)}
                        </span>
                      </div>
                    ))}
                    {achievement.earnedCount > 3 && (
                      <div className="w-6 h-6 rounded-full bg-muted border-2 border-card flex items-center justify-center">
                        <span className="text-xs text-muted-foreground">
                          +{achievement.earnedCount - 3}
                        </span>
                      </div>
                    )}
                  </div>
                  <span className="text-sm text-muted-foreground">
                    {achievement.earnedCount} earned
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default AchievementsTab;
