import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Search, Filter, ArrowUpDown, AlertTriangle, TrendingUp, Clock } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { cn } from '@/lib/utils';

interface Student {
  id: string;
  name: string;
  email: string;
  totalPoints: number;
  accuracy: number;
  avgResponseTime: number;
  questionsAttempted: number;
}

interface StudentsTabProps {
  students: Student[];
}

const StudentsTab = ({ students }: StudentsTabProps) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [accuracyFilter, setAccuracyFilter] = useState<string>('all');
  const [sortBy, setSortBy] = useState<keyof Student>('accuracy');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');

  const filteredAndSortedStudents = useMemo(() => {
    let filtered = students.filter(student => 
      student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      student.email.toLowerCase().includes(searchQuery.toLowerCase())
    );

    // Apply accuracy filter
    if (accuracyFilter === 'below40') {
      filtered = filtered.filter(s => s.accuracy < 40);
    } else if (accuracyFilter === 'below60') {
      filtered = filtered.filter(s => s.accuracy < 60);
    } else if (accuracyFilter === 'above80') {
      filtered = filtered.filter(s => s.accuracy >= 80);
    }

    // Sort
    filtered.sort((a, b) => {
      const aVal = a[sortBy];
      const bVal = b[sortBy];
      if (sortOrder === 'asc') {
        return aVal > bVal ? 1 : -1;
      }
      return aVal < bVal ? 1 : -1;
    });

    return filtered;
  }, [students, searchQuery, accuracyFilter, sortBy, sortOrder]);

  const strugglingCount = students.filter(s => s.accuracy < 40).length;

  const toggleSort = (field: keyof Student) => {
    if (sortBy === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(field);
      setSortOrder('asc');
    }
  };

  const getAccuracyColor = (accuracy: number) => {
    if (accuracy >= 80) return 'text-success';
    if (accuracy >= 60) return 'text-primary';
    if (accuracy >= 40) return 'text-warning';
    return 'text-destructive';
  };

  const getAccuracyBg = (accuracy: number) => {
    if (accuracy >= 80) return 'bg-success/10';
    if (accuracy >= 60) return 'bg-primary/10';
    if (accuracy >= 40) return 'bg-warning/10';
    return 'bg-destructive/10';
  };

  return (
    <div className="space-y-6">
      {/* Struggling Students Alert */}
      {strugglingCount > 0 && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-4 rounded-xl bg-destructive/5 border border-destructive/20 flex items-center gap-3"
        >
          <div className="p-2 rounded-lg bg-destructive/10">
            <AlertTriangle className="w-5 h-5 text-destructive" />
          </div>
          <div>
            <h3 className="font-semibold text-destructive">Attention Required</h3>
            <p className="text-sm text-muted-foreground">
              {strugglingCount} student{strugglingCount > 1 ? 's' : ''} with accuracy below 40% need intervention.
            </p>
          </div>
          <Button 
            variant="outline" 
            size="sm" 
            className="ml-auto border-destructive/30 text-destructive hover:bg-destructive/10"
            onClick={() => setAccuracyFilter('below40')}
          >
            Show Struggling Students
          </Button>
        </motion.div>
      )}

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search students by name or email..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 bg-secondary/50 border-border focus:border-primary"
          />
        </div>
        <div className="flex gap-3">
          <Select value={accuracyFilter} onValueChange={setAccuracyFilter}>
            <SelectTrigger className="w-[180px] bg-secondary/50 border-border">
              <Filter className="w-4 h-4 mr-2 text-muted-foreground" />
              <SelectValue placeholder="Filter by accuracy" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Students</SelectItem>
              <SelectItem value="below40">Below 40%</SelectItem>
              <SelectItem value="below60">Below 60%</SelectItem>
              <SelectItem value="above80">Above 80%</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          Showing {filteredAndSortedStudents.length} of {students.length} students
        </p>
      </div>

      {/* Table */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="glass-card overflow-hidden"
      >
        <div className="overflow-x-auto scrollbar-thin">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left p-4 text-sm font-medium text-muted-foreground">Student</th>
                <th className="text-left p-4">
                  <button 
                    onClick={() => toggleSort('totalPoints')}
                    className="flex items-center gap-1 text-sm font-medium text-muted-foreground hover:text-foreground"
                  >
                    Points
                    <ArrowUpDown className="w-3 h-3" />
                  </button>
                </th>
                <th className="text-left p-4">
                  <button 
                    onClick={() => toggleSort('accuracy')}
                    className="flex items-center gap-1 text-sm font-medium text-muted-foreground hover:text-foreground"
                  >
                    Accuracy
                    <ArrowUpDown className="w-3 h-3" />
                  </button>
                </th>
                <th className="text-left p-4">
                  <button 
                    onClick={() => toggleSort('avgResponseTime')}
                    className="flex items-center gap-1 text-sm font-medium text-muted-foreground hover:text-foreground"
                  >
                    Avg Time
                    <ArrowUpDown className="w-3 h-3" />
                  </button>
                </th>
                <th className="text-left p-4 text-sm font-medium text-muted-foreground">Attempts</th>
                <th className="text-left p-4 text-sm font-medium text-muted-foreground">Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredAndSortedStudents.map((student, index) => (
                <motion.tr
                  key={student.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.03 }}
                  className="border-b border-border/50 hover:bg-secondary/30 transition-colors"
                >
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                        <span className="text-sm font-medium text-primary">
                          {student.name.charAt(0).toUpperCase()}
                        </span>
                      </div>
                      <div>
                        <p className="font-medium text-foreground">{student.name}</p>
                        <p className="text-sm text-muted-foreground">{student.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="p-4">
                    <span className="font-mono text-lg font-semibold text-primary">
                      {student.totalPoints}
                    </span>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-2">
                      <div className="w-24 h-2 bg-secondary rounded-full overflow-hidden">
                        <div 
                          className={cn('h-full rounded-full transition-all', getAccuracyBg(student.accuracy))}
                          style={{ width: `${student.accuracy}%`, backgroundColor: student.accuracy >= 80 ? 'hsl(142, 76%, 45%)' : student.accuracy >= 60 ? 'hsl(187, 85%, 53%)' : student.accuracy >= 40 ? 'hsl(38, 92%, 55%)' : 'hsl(0, 72%, 51%)' }}
                        />
                      </div>
                      <span className={cn('font-mono font-medium', getAccuracyColor(student.accuracy))}>
                        {student.accuracy}%
                      </span>
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-1 text-muted-foreground">
                      <Clock className="w-4 h-4" />
                      <span className="font-mono">{student.avgResponseTime}s</span>
                    </div>
                  </td>
                  <td className="p-4">
                    <span className="text-muted-foreground">{student.questionsAttempted}</span>
                  </td>
                  <td className="p-4">
                    {student.accuracy < 40 ? (
                      <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-destructive/10 text-destructive text-xs font-medium">
                        <AlertTriangle className="w-3 h-3" />
                        Needs Help
                      </span>
                    ) : student.accuracy >= 80 ? (
                      <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-success/10 text-success text-xs font-medium">
                        <TrendingUp className="w-3 h-3" />
                        Excellent
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium">
                        On Track
                      </span>
                    )}
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredAndSortedStudents.length === 0 && (
          <div className="p-12 text-center">
            <p className="text-muted-foreground">No students match your filters.</p>
          </div>
        )}
      </motion.div>
    </div>
  );
};

export default StudentsTab;
