import { motion } from 'framer-motion';
import { 
  Trophy, 
  Lock,
  Star,
  Clock
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  earned: boolean;
  earnedAt?: string;
}

interface StudentAchievementsTabProps {
  achievements: Achievement[];
}

const StudentAchievementsTab = ({ achievements }: StudentAchievementsTabProps) => {
  const earnedAchievements = achievements.filter(a => a.earned);
  const lockedAchievements = achievements.filter(a => !a.earned);

  return (
    <div className="space-y-6">
      {/* Summary */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card p-6"
      >
        <div className="flex items-center gap-4">
          <div className="p-4 rounded-xl bg-accent/10 border border-accent/20">
            <Trophy className="w-8 h-8 text-accent" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-foreground">
              {earnedAchievements.length} / {achievements.length}
            </h2>
            <p className="text-muted-foreground">Achievements Earned</p>
          </div>
          <div className="ml-auto flex items-center gap-2">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={cn(
                  'w-6 h-6',
                  i < Math.ceil(earnedAchievements.length / (achievements.length / 5))
                    ? 'text-accent fill-accent'
                    : 'text-muted-foreground/30'
                )}
              />
            ))}
          </div>
        </div>
      </motion.div>

      {/* Earned Achievements */}
      {earnedAchievements.length > 0 && (
        <div>
          <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
            <Trophy className="w-5 h-5 text-accent" />
            Your Badges ({earnedAchievements.length})
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {earnedAchievements.map((achievement, index) => (
              <motion.div
                key={achievement.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                className="glass-card p-5 border-accent/20 hover:border-accent/40 transition-colors group"
              >
                <div className="flex items-start gap-4">
                  <div className="text-4xl group-hover:scale-110 transition-transform">
                    {achievement.icon}
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-foreground mb-1">{achievement.name}</h4>
                    <p className="text-sm text-muted-foreground mb-2">{achievement.description}</p>
                    {achievement.earnedAt && (
                      <div className="flex items-center gap-1 text-xs text-accent">
                        <Clock className="w-3 h-3" />
                        Earned {achievement.earnedAt}
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* Locked Achievements */}
      {lockedAchievements.length > 0 && (
        <div>
          <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
            <Lock className="w-5 h-5 text-muted-foreground" />
            Locked Badges ({lockedAchievements.length})
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {lockedAchievements.map((achievement, index) => (
              <motion.div
                key={achievement.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: earnedAchievements.length * 0.1 + index * 0.1 }}
                className="glass-card p-5 opacity-60 hover:opacity-80 transition-opacity"
              >
                <div className="flex items-start gap-4">
                  <div className="text-4xl grayscale">
                    {achievement.icon}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-semibold text-muted-foreground">{achievement.name}</h4>
                      <Lock className="w-3 h-3 text-muted-foreground" />
                    </div>
                    <p className="text-sm text-muted-foreground">{achievement.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* Tips to Earn More */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="glass-card p-6 border-primary/20"
      >
        <h3 className="text-lg font-semibold text-foreground mb-3">Tips to Earn More Badges</h3>
        <ul className="space-y-2 text-muted-foreground">
          <li className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-primary" />
            Answer questions quickly and correctly to earn speed badges
          </li>
          <li className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-primary" />
            Focus on specific topics to master them and earn topic badges
          </li>
          <li className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-primary" />
            Improve your accuracy over time to earn progress badges
          </li>
          <li className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-primary" />
            Participate consistently to earn participation badges
          </li>
        </ul>
      </motion.div>
    </div>
  );
};

export default StudentAchievementsTab;
