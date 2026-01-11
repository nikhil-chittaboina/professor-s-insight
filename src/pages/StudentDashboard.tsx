import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '@/hooks/useAuth';
import StudentSidebar from '@/components/student/StudentSidebar';
import StudentOverviewTab from '@/components/student/StudentOverviewTab';
import StudentTopicsTab from '@/components/student/StudentTopicsTab';
import StudentProgressTab from '@/components/student/StudentProgressTab';
import StudentAchievementsTab from '@/components/student/StudentAchievementsTab';
import { Loader2, ShieldAlert } from 'lucide-react';
import { Button } from '@/components/ui/button';

// Demo data for Sandeep (struggling student)
const demoStudentStats = {
  totalPoints: 145,
  accuracy: 32,
  avgResponseTime: 8.2,
  questionsAttempted: 20,
  correctAnswers: 6,
  rank: 8,
  totalStudents: 10,
};

const demoPerformanceHistory = [
  { session: 'Quiz 1', accuracy: 25, points: 20 },
  { session: 'Quiz 2', accuracy: 30, points: 25 },
  { session: 'Quiz 3', accuracy: 28, points: 22 },
  { session: 'Quiz 4', accuracy: 35, points: 30 },
  { session: 'Quiz 5', accuracy: 40, points: 48 },
];

const demoTopicPerformance = [
  { topic: 'Node.js', accuracy: 55, questionsAttempted: 5, correctAnswers: 3, avgResponseTime: 6.5 },
  { topic: 'State Management', accuracy: 15, questionsAttempted: 6, correctAnswers: 1, avgResponseTime: 10.2 },
  { topic: 'React Basics', accuracy: 40, questionsAttempted: 4, correctAnswers: 2, avgResponseTime: 8.0 },
  { topic: 'Loops', accuracy: 60, questionsAttempted: 5, correctAnswers: 3, avgResponseTime: 5.5 },
];

const demoSessionHistory = [
  { session: 'Quiz 5', date: 'Jan 10, 2026', accuracy: 40, points: 48, questionsAttempted: 5, avgResponseTime: 7.5 },
  { session: 'Quiz 4', date: 'Jan 8, 2026', accuracy: 35, points: 30, questionsAttempted: 4, avgResponseTime: 8.0 },
  { session: 'Quiz 3', date: 'Jan 5, 2026', accuracy: 28, points: 22, questionsAttempted: 4, avgResponseTime: 9.2 },
  { session: 'Quiz 2', date: 'Jan 3, 2026', accuracy: 30, points: 25, questionsAttempted: 4, avgResponseTime: 8.5 },
  { session: 'Quiz 1', date: 'Jan 1, 2026', accuracy: 25, points: 20, questionsAttempted: 3, avgResponseTime: 9.0 },
];

const demoImprovementStats = {
  accuracyChange: 15, // Improved from 25% to 40%
  pointsChange: 28, // Average points increase
  speedChange: -1.5, // Getting faster (negative is good)
};

const demoAchievements = [
  { id: '1', name: 'First Steps', description: 'Complete your first quiz', icon: '🎯', earned: true, earnedAt: 'Jan 1, 2026' },
  { id: '2', name: 'Loop Master', description: 'Answer all Loops questions correctly', icon: '🔄', earned: true, earnedAt: 'Jan 5, 2026' },
  { id: '3', name: 'Quick Learner', description: 'Improve score by 20% between sessions', icon: '📈', earned: false },
  { id: '4', name: 'Fastest Finger', description: 'Answer correctly in under 3 seconds', icon: '⚡', earned: false },
  { id: '5', name: 'Perfect Score', description: 'Get 100% accuracy in a session', icon: '🏆', earned: false },
  { id: '6', name: 'State Expert', description: 'Answer all State Management questions correctly', icon: '🧠', earned: false },
  { id: '7', name: 'Node Ninja', description: 'Answer all Node.js questions correctly', icon: '💚', earned: false },
];

const StudentDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const { user, isLoading, isTeacher, signOut } = useAuth();
  const navigate = useNavigate();

  // Redirect if not authenticated
  useEffect(() => {
    if (!isLoading && !user) {
      navigate('/auth');
    }
  }, [user, isLoading, navigate]);

  // Redirect teachers to teacher dashboard
  useEffect(() => {
    if (!isLoading && user && isTeacher) {
      navigate('/dashboard');
    }
  }, [user, isLoading, isTeacher, navigate]);

  // Loading state
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-accent" />
      </div>
    );
  }

  // Access denied for teachers
  if (!isLoading && user && isTeacher) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass-card p-8 max-w-md text-center"
        >
          <div className="p-4 rounded-full bg-warning/10 w-fit mx-auto mb-4">
            <ShieldAlert className="w-12 h-12 text-warning" />
          </div>
          <h1 className="text-2xl font-bold text-foreground mb-2">Teacher Account</h1>
          <p className="text-muted-foreground mb-6">
            This is the student portal. Please use the teacher dashboard instead.
          </p>
          <Button onClick={() => navigate('/dashboard')}>
            Go to Teacher Dashboard
          </Button>
        </motion.div>
      </div>
    );
  }

  const renderTab = () => {
    switch (activeTab) {
      case 'overview':
        return <StudentOverviewTab stats={demoStudentStats} performanceHistory={demoPerformanceHistory} />;
      case 'topics':
        return <StudentTopicsTab topics={demoTopicPerformance} />;
      case 'progress':
        return <StudentProgressTab sessionHistory={demoSessionHistory} improvementStats={demoImprovementStats} />;
      case 'achievements':
        return <StudentAchievementsTab achievements={demoAchievements} />;
      default:
        return null;
    }
  };

  return (
    <div className="flex min-h-screen bg-background">
      <StudentSidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="flex-1 overflow-auto">
        <div className="p-8">
          {/* Header */}
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <h1 className="text-3xl font-bold text-foreground">
              {activeTab === 'overview' && 'My Performance'}
              {activeTab === 'topics' && 'Topic Analysis'}
              {activeTab === 'progress' && 'My Progress'}
              {activeTab === 'achievements' && 'My Badges'}
            </h1>
            <p className="text-muted-foreground mt-1">
              {activeTab === 'overview' && 'See how you\'re doing in your quizzes'}
              {activeTab === 'topics' && 'Find out which topics need more attention'}
              {activeTab === 'progress' && 'Track your improvement over time'}
              {activeTab === 'achievements' && 'View your earned badges and unlock more'}
            </p>
          </motion.div>

          {/* Content */}
          <motion.div
            key={activeTab + '-content'}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
          >
            {renderTab()}
          </motion.div>
        </div>
      </main>
    </div>
  );
};

export default StudentDashboard;
