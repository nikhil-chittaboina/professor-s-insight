import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '@/hooks/useAuth';
import { supabase } from '@/integrations/supabase/client';
import Sidebar from '@/components/dashboard/Sidebar';
import OverviewTab from '@/components/dashboard/OverviewTab';
import StudentsTab from '@/components/dashboard/StudentsTab';
import QuestionsTab from '@/components/dashboard/QuestionsTab';
import ScoringTab from '@/components/dashboard/ScoringTab';
import AchievementsTab from '@/components/dashboard/AchievementsTab';
import { Loader2, ShieldAlert } from 'lucide-react';
import { Button } from '@/components/ui/button';

// Demo data for the dashboard
const demoStudents = [
  { id: '1', name: 'Sandeep Kumar', email: 'sandeep@university.edu', totalPoints: 145, accuracy: 32, avgResponseTime: 8.2, questionsAttempted: 20 },
  { id: '2', name: 'Priya Sharma', email: 'priya@university.edu', totalPoints: 420, accuracy: 84, avgResponseTime: 4.1, questionsAttempted: 25 },
  { id: '3', name: 'Rahul Verma', email: 'rahul@university.edu', totalPoints: 280, accuracy: 56, avgResponseTime: 6.5, questionsAttempted: 25 },
  { id: '4', name: 'Anita Desai', email: 'anita@university.edu', totalPoints: 395, accuracy: 79, avgResponseTime: 3.8, questionsAttempted: 25 },
  { id: '5', name: 'Vikram Singh', email: 'vikram@university.edu', totalPoints: 175, accuracy: 35, avgResponseTime: 9.1, questionsAttempted: 25 },
  { id: '6', name: 'Neha Patel', email: 'neha@university.edu', totalPoints: 450, accuracy: 90, avgResponseTime: 3.2, questionsAttempted: 25 },
  { id: '7', name: 'Arjun Reddy', email: 'arjun@university.edu', totalPoints: 310, accuracy: 62, avgResponseTime: 5.4, questionsAttempted: 25 },
  { id: '8', name: 'Kavitha Nair', email: 'kavitha@university.edu', totalPoints: 195, accuracy: 39, avgResponseTime: 7.8, questionsAttempted: 25 },
  { id: '9', name: 'Deepak Joshi', email: 'deepak@university.edu', totalPoints: 365, accuracy: 73, avgResponseTime: 4.5, questionsAttempted: 25 },
  { id: '10', name: 'Meera Iyer', email: 'meera@university.edu', totalPoints: 440, accuracy: 88, avgResponseTime: 3.5, questionsAttempted: 25 },
];

const demoQuestions = [
  { id: '1', questionText: 'What is the correct way to create a new Node.js project?', topic: 'Node.js', correctPercentage: 78, attempts: 50, avgResponseTime: 4.2 },
  { id: '2', questionText: 'Which hook is used for managing state in React?', topic: 'State Management', correctPercentage: 35, attempts: 50, avgResponseTime: 6.8 },
  { id: '3', questionText: 'What does npm stand for?', topic: 'Node.js', correctPercentage: 92, attempts: 50, avgResponseTime: 2.1 },
  { id: '4', questionText: 'How do you handle side effects in React?', topic: 'State Management', correctPercentage: 28, attempts: 48, avgResponseTime: 8.5 },
  { id: '5', questionText: 'What is the purpose of package.json?', topic: 'Node.js', correctPercentage: 85, attempts: 50, avgResponseTime: 3.4 },
  { id: '6', questionText: 'Explain the concept of Virtual DOM', topic: 'React Basics', correctPercentage: 45, attempts: 50, avgResponseTime: 7.2 },
  { id: '7', questionText: 'What is the difference between for and forEach loops?', topic: 'Loops', correctPercentage: 72, attempts: 50, avgResponseTime: 4.8 },
  { id: '8', questionText: 'How does Redux differ from Context API?', topic: 'State Management', correctPercentage: 22, attempts: 45, avgResponseTime: 9.3 },
];

const demoAchievements = [
  { id: '1', name: 'Fastest Finger', description: 'Answered correctly in under 3 seconds', icon: '⚡', earnedCount: 12 },
  { id: '2', name: 'Perfect Score', description: 'Got 100% accuracy in a session', icon: '🏆', earnedCount: 3 },
  { id: '3', name: 'Quick Learner', description: 'Improved score by 20% between sessions', icon: '📈', earnedCount: 8 },
  { id: '4', name: 'Consistent Performer', description: 'Maintained 80%+ accuracy for 5 sessions', icon: '🎯', earnedCount: 5 },
  { id: '5', name: 'Loop Master', description: 'Answered all Loops questions correctly', icon: '🔄', earnedCount: 15 },
  { id: '6', name: 'Node Ninja', description: 'Answered all Node.js questions correctly', icon: '💚', earnedCount: 7 },
  { id: '7', name: 'State Expert', description: 'Answered all State Management questions correctly', icon: '🧠', earnedCount: 2 },
];

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const { user, isLoading, isTeacher, signOut } = useAuth();
  const navigate = useNavigate();

  // Redirect if not authenticated
  useEffect(() => {
    if (!isLoading && !user) {
      navigate('/auth');
    }
  }, [user, isLoading, navigate]);

  // Access denied for non-teachers
  if (!isLoading && user && !isTeacher) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass-card p-8 max-w-md text-center"
        >
          <div className="p-4 rounded-full bg-destructive/10 w-fit mx-auto mb-4">
            <ShieldAlert className="w-12 h-12 text-destructive" />
          </div>
          <h1 className="text-2xl font-bold text-foreground mb-2">Access Denied</h1>
          <p className="text-muted-foreground mb-6">
            This dashboard is only accessible to teachers. Students cannot view class analytics.
          </p>
          <Button onClick={signOut} variant="outline">
            Sign Out
          </Button>
        </motion.div>
      </div>
    );
  }

  // Loading state
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  // Demo stats
  const stats = {
    totalStudents: demoStudents.length,
    avgAccuracy: Math.round(demoStudents.reduce((acc, s) => acc + s.accuracy, 0) / demoStudents.length),
    avgResponseTime: Number((demoStudents.reduce((acc, s) => acc + s.avgResponseTime, 0) / demoStudents.length).toFixed(1)),
    totalResponses: demoStudents.reduce((acc, s) => acc + s.questionsAttempted, 0),
    isLive: true,
  };

  const accuracyData = [
    { name: 'Q1', accuracy: 75 },
    { name: 'Q2', accuracy: 82 },
    { name: 'Q3', accuracy: 68 },
    { name: 'Q4', accuracy: 71 },
    { name: 'Q5', accuracy: 58 },
    { name: 'Q6', accuracy: 64 },
    { name: 'Q7', accuracy: 78 },
    { name: 'Q8', accuracy: 45 },
  ];

  const topicDistribution = [
    { name: 'Node.js', value: 35 },
    { name: 'State Management', value: 25 },
    { name: 'React Basics', value: 20 },
    { name: 'Loops', value: 12 },
    { name: 'Other', value: 8 },
  ];

  const scoringRules = {
    basePoints: 10,
    timeBonus: true,
    timeBonusThreshold: 5,
    timePenalty: true,
    timePenaltyThreshold: 15,
  };

  const pointsDistribution = [
    { range: '0-100', count: 2 },
    { range: '101-200', count: 2 },
    { range: '201-300', count: 1 },
    { range: '301-400', count: 3 },
    { range: '401-500', count: 2 },
  ];

  const avgPointsPerStudent = Math.round(demoStudents.reduce((acc, s) => acc + s.totalPoints, 0) / demoStudents.length);

  const topScorers = [...demoStudents]
    .sort((a, b) => b.totalPoints - a.totalPoints)
    .slice(0, 5)
    .map(s => ({ name: s.name, points: s.totalPoints }));

  const renderTab = () => {
    switch (activeTab) {
      case 'overview':
        return <OverviewTab stats={stats} accuracyData={accuracyData} topicDistribution={topicDistribution} />;
      case 'students':
        return <StudentsTab students={demoStudents} />;
      case 'questions':
        return <QuestionsTab questions={demoQuestions} />;
      case 'scoring':
        return <ScoringTab 
          scoringRules={scoringRules} 
          pointsDistribution={pointsDistribution}
          avgPointsPerStudent={avgPointsPerStudent}
          topScorers={topScorers}
        />;
      case 'achievements':
        return <AchievementsTab achievements={demoAchievements} totalStudents={stats.totalStudents} />;
      default:
        return null;
    }
  };

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="flex-1 overflow-auto">
        <div className="p-8">
          {/* Header */}
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <h1 className="text-3xl font-bold text-foreground capitalize">{activeTab}</h1>
            <p className="text-muted-foreground mt-1">
              {activeTab === 'overview' && 'Real-time quiz session analytics at a glance'}
              {activeTab === 'students' && 'Track individual student performance and identify struggling learners'}
              {activeTab === 'questions' && 'Analyze question difficulty and topic comprehension'}
              {activeTab === 'scoring' && 'View point distribution and scoring rules'}
              {activeTab === 'achievements' && 'Track badges and achievements earned by students'}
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

export default Dashboard;
