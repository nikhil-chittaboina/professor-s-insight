import { motion } from 'framer-motion';
import { Users, Target, Clock, Trophy, TrendingUp, Radio } from 'lucide-react';
import StatCard from './StatCard';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

interface OverviewTabProps {
  stats: {
    totalStudents: number;
    avgAccuracy: number;
    avgResponseTime: number;
    totalResponses: number;
    isLive: boolean;
  };
  accuracyData: { name: string; accuracy: number }[];
  topicDistribution: { name: string; value: number }[];
}

const COLORS = ['hsl(187, 85%, 53%)', 'hsl(142, 76%, 45%)', 'hsl(38, 92%, 55%)', 'hsl(270, 70%, 55%)', 'hsl(0, 72%, 51%)'];

const OverviewTab = ({ stats, accuracyData, topicDistribution }: OverviewTabProps) => {
  return (
    <div className="space-y-6">
      {/* Session Status Banner */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className={`p-4 rounded-xl border flex items-center justify-between ${
          stats.isLive 
            ? 'bg-success/5 border-success/20' 
            : 'bg-muted/50 border-border'
        }`}
      >
        <div className="flex items-center gap-3">
          <div className={`relative p-2 rounded-lg ${stats.isLive ? 'bg-success/10' : 'bg-muted'}`}>
            <Radio className={`w-5 h-5 ${stats.isLive ? 'text-success' : 'text-muted-foreground'}`} />
            {stats.isLive && (
              <span className="absolute top-1 right-1 w-2 h-2 bg-success rounded-full animate-pulse" />
            )}
          </div>
          <div>
            <h3 className={`font-semibold ${stats.isLive ? 'text-success' : 'text-muted-foreground'}`}>
              {stats.isLive ? 'Session Live' : 'Session Completed'}
            </h3>
            <p className="text-sm text-muted-foreground">
              {stats.isLive 
                ? 'Real-time updates enabled. Data refreshes automatically.' 
                : 'Final results are now available.'}
            </p>
          </div>
        </div>
        {stats.isLive && (
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">Auto-refresh</span>
            <div className="w-2 h-2 rounded-full bg-success animate-pulse" />
          </div>
        )}
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Students"
          value={stats.totalStudents}
          icon={Users}
          variant="default"
          delay={0}
        />
        <StatCard
          title="Average Accuracy"
          value={`${stats.avgAccuracy}%`}
          icon={Target}
          variant={stats.avgAccuracy >= 60 ? 'success' : stats.avgAccuracy >= 40 ? 'warning' : 'danger'}
          trend={{ value: 5, isPositive: true }}
          delay={1}
        />
        <StatCard
          title="Avg Response Time"
          value={`${stats.avgResponseTime}s`}
          icon={Clock}
          variant="warning"
          delay={2}
        />
        <StatCard
          title="Total Responses"
          value={stats.totalResponses}
          icon={TrendingUp}
          variant="success"
          delay={3}
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Accuracy Trend Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="lg:col-span-2 glass-card p-6"
        >
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-primary" />
            Accuracy Trend
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={accuracyData}>
                <defs>
                  <linearGradient id="accuracyGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(187, 85%, 53%)" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="hsl(187, 85%, 53%)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(222, 30%, 18%)" />
                <XAxis 
                  dataKey="name" 
                  stroke="hsl(215, 20%, 55%)" 
                  fontSize={12}
                  tickLine={false}
                />
                <YAxis 
                  stroke="hsl(215, 20%, 55%)" 
                  fontSize={12}
                  tickLine={false}
                  domain={[0, 100]}
                />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: 'hsl(222, 47%, 10%)',
                    border: '1px solid hsl(222, 30%, 18%)',
                    borderRadius: '8px',
                    color: 'hsl(210, 40%, 98%)',
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="accuracy"
                  stroke="hsl(187, 85%, 53%)"
                  strokeWidth={2}
                  fill="url(#accuracyGradient)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Topic Distribution */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="glass-card p-6"
        >
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <Trophy className="w-5 h-5 text-warning" />
            Topic Distribution
          </h3>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={topicDistribution}
                  cx="50%"
                  cy="50%"
                  innerRadius={40}
                  outerRadius={70}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {topicDistribution.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{
                    backgroundColor: 'hsl(222, 47%, 10%)',
                    border: '1px solid hsl(222, 30%, 18%)',
                    borderRadius: '8px',
                    color: 'hsl(210, 40%, 98%)',
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 space-y-2">
            {topicDistribution.slice(0, 4).map((topic, index) => (
              <div key={topic.name} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <div 
                    className="w-3 h-3 rounded-full" 
                    style={{ backgroundColor: COLORS[index % COLORS.length] }}
                  />
                  <span className="text-muted-foreground">{topic.name}</span>
                </div>
                <span className="font-mono text-foreground">{topic.value}%</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default OverviewTab;
