import { useState } from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, CheckCircle, HelpCircle, BarChart2 } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { cn } from '@/lib/utils';

interface Question {
  id: string;
  questionText: string;
  topic: string;
  correctPercentage: number;
  attempts: number;
  avgResponseTime: number;
}

interface QuestionsTabProps {
  questions: Question[];
}

const QuestionsTab = ({ questions }: QuestionsTabProps) => {
  const [topicFilter, setTopicFilter] = useState<string>('all');

  const topics = [...new Set(questions.map(q => q.topic))];
  
  const filteredQuestions = topicFilter === 'all' 
    ? questions 
    : questions.filter(q => q.topic === topicFilter);

  const getDifficulty = (question: Question) => {
    // High attempts + low accuracy = High Difficulty
    if (question.attempts > 20 && question.correctPercentage < 40) return 'high';
    if (question.correctPercentage < 50) return 'medium';
    return 'low';
  };

  const getDifficultyLabel = (difficulty: string) => {
    switch (difficulty) {
      case 'high': return 'High Difficulty';
      case 'medium': return 'Medium';
      default: return 'Easy';
    }
  };

  const highDifficultyCount = questions.filter(q => getDifficulty(q) === 'high').length;

  return (
    <div className="space-y-6">
      {/* High Difficulty Alert */}
      {highDifficultyCount > 0 && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-4 rounded-xl bg-warning/5 border border-warning/20 flex items-center gap-3"
        >
          <div className="p-2 rounded-lg bg-warning/10">
            <AlertTriangle className="w-5 h-5 text-warning" />
          </div>
          <div>
            <h3 className="font-semibold text-warning">Topic Review Needed</h3>
            <p className="text-sm text-muted-foreground">
              {highDifficultyCount} question{highDifficultyCount > 1 ? 's' : ''} flagged as high difficulty. 
              Consider reviewing these topics in class.
            </p>
          </div>
        </motion.div>
      )}

      {/* Filter */}
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">Question Analytics</h2>
        <Select value={topicFilter} onValueChange={setTopicFilter}>
          <SelectTrigger className="w-[180px] bg-secondary/50 border-border">
            <SelectValue placeholder="Filter by topic" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Topics</SelectItem>
            {topics.map(topic => (
              <SelectItem key={topic} value={topic}>{topic}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Questions Grid */}
      <div className="grid gap-4">
        {filteredQuestions.map((question, index) => {
          const difficulty = getDifficulty(question);
          
          return (
            <motion.div
              key={question.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className={cn(
                'glass-card p-5 transition-all',
                difficulty === 'high' && 'border-warning/30 hover:border-warning/50'
              )}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="px-2 py-0.5 rounded-md bg-secondary text-xs font-medium text-muted-foreground">
                      {question.topic}
                    </span>
                    <span className={cn('difficulty-flag', `difficulty-${difficulty}`)}>
                      {getDifficultyLabel(difficulty)}
                    </span>
                  </div>
                  <p className="text-foreground font-medium mb-4">{question.questionText}</p>
                  
                  <div className="grid grid-cols-3 gap-4">
                    <div className="flex items-center gap-2">
                      <div className={cn(
                        'p-1.5 rounded-md',
                        question.correctPercentage >= 60 ? 'bg-success/10' : 'bg-destructive/10'
                      )}>
                        {question.correctPercentage >= 60 ? (
                          <CheckCircle className="w-4 h-4 text-success" />
                        ) : (
                          <HelpCircle className="w-4 h-4 text-destructive" />
                        )}
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">Correct Rate</p>
                        <p className={cn(
                          'font-mono font-semibold',
                          question.correctPercentage >= 60 ? 'text-success' : 'text-destructive'
                        )}>
                          {question.correctPercentage}%
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <div className="p-1.5 rounded-md bg-primary/10">
                        <BarChart2 className="w-4 h-4 text-primary" />
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">Attempts</p>
                        <p className="font-mono font-semibold text-foreground">{question.attempts}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <div className="p-1.5 rounded-md bg-warning/10">
                        <span className="text-warning text-sm">⏱</span>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">Avg Time</p>
                        <p className="font-mono font-semibold text-foreground">{question.avgResponseTime}s</p>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Visual indicator bar */}
                <div className="w-2 h-full min-h-[100px] rounded-full overflow-hidden bg-secondary">
                  <div 
                    className={cn(
                      'w-full rounded-full transition-all',
                      question.correctPercentage >= 60 ? 'bg-success' : 
                      question.correctPercentage >= 40 ? 'bg-warning' : 'bg-destructive'
                    )}
                    style={{ height: `${question.correctPercentage}%` }}
                  />
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {filteredQuestions.length === 0 && (
        <div className="glass-card p-12 text-center">
          <p className="text-muted-foreground">No questions found for this topic.</p>
        </div>
      )}
    </div>
  );
};

export default QuestionsTab;
