-- Create enum for user roles
CREATE TYPE public.app_role AS ENUM ('teacher', 'student');

-- Create user_roles table for access control
CREATE TABLE public.user_roles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  role app_role NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  UNIQUE (user_id, role)
);

-- Create profiles table
CREATE TABLE public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT,
  full_name TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Create quiz_sessions table
CREATE TABLE public.quiz_sessions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  host_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  status TEXT NOT NULL DEFAULT 'live' CHECK (status IN ('live', 'completed')),
  total_questions INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  ended_at TIMESTAMP WITH TIME ZONE
);

-- Create questions table
CREATE TABLE public.questions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id UUID REFERENCES public.quiz_sessions(id) ON DELETE CASCADE NOT NULL,
  question_text TEXT NOT NULL,
  correct_option TEXT NOT NULL,
  topic TEXT,
  points INTEGER DEFAULT 10,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Create student_responses table for real-time tracking
CREATE TABLE public.student_responses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id UUID REFERENCES public.quiz_sessions(id) ON DELETE CASCADE NOT NULL,
  question_id UUID REFERENCES public.questions(id) ON DELETE CASCADE NOT NULL,
  student_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  selected_option TEXT NOT NULL,
  is_correct BOOLEAN NOT NULL,
  response_time_ms INTEGER NOT NULL,
  points_earned INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  UNIQUE(question_id, student_id)
);

-- Create achievements table
CREATE TABLE public.achievements (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL UNIQUE,
  description TEXT,
  icon TEXT,
  criteria JSONB
);

-- Create student_achievements table
CREATE TABLE public.student_achievements (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  achievement_id UUID REFERENCES public.achievements(id) ON DELETE CASCADE NOT NULL,
  session_id UUID REFERENCES public.quiz_sessions(id) ON DELETE CASCADE,
  earned_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  UNIQUE(student_id, achievement_id, session_id)
);

-- Enable RLS on all tables
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.quiz_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.questions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.student_responses ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.achievements ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.student_achievements ENABLE ROW LEVEL SECURITY;

-- Security definer function to check roles
CREATE OR REPLACE FUNCTION public.has_role(_user_id UUID, _role app_role)
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.user_roles
    WHERE user_id = _user_id
      AND role = _role
  )
$$;

-- Function to handle new user creation
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name)
  VALUES (NEW.id, NEW.email, NEW.raw_user_meta_data ->> 'full_name');
  RETURN NEW;
END;
$$;

-- Trigger for new user
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- RLS Policies for user_roles
CREATE POLICY "Users can view their own roles"
  ON public.user_roles FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Teachers can view all roles"
  ON public.user_roles FOR SELECT
  USING (public.has_role(auth.uid(), 'teacher'));

-- RLS Policies for profiles
CREATE POLICY "Users can view own profile"
  ON public.profiles FOR SELECT
  USING (auth.uid() = id);

CREATE POLICY "Teachers can view all profiles"
  ON public.profiles FOR SELECT
  USING (public.has_role(auth.uid(), 'teacher'));

CREATE POLICY "Users can update own profile"
  ON public.profiles FOR UPDATE
  USING (auth.uid() = id);

-- RLS Policies for quiz_sessions
CREATE POLICY "Teachers can create sessions"
  ON public.quiz_sessions FOR INSERT
  WITH CHECK (public.has_role(auth.uid(), 'teacher'));

CREATE POLICY "Teachers can view all sessions"
  ON public.quiz_sessions FOR SELECT
  USING (public.has_role(auth.uid(), 'teacher'));

CREATE POLICY "Students can view sessions they participated in"
  ON public.quiz_sessions FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.student_responses sr
      WHERE sr.session_id = id AND sr.student_id = auth.uid()
    )
  );

CREATE POLICY "Teachers can update their sessions"
  ON public.quiz_sessions FOR UPDATE
  USING (host_id = auth.uid() AND public.has_role(auth.uid(), 'teacher'));

-- RLS Policies for questions
CREATE POLICY "Teachers can manage questions"
  ON public.questions FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM public.quiz_sessions qs
      WHERE qs.id = session_id AND qs.host_id = auth.uid()
    )
  );

CREATE POLICY "Teachers can view all questions"
  ON public.questions FOR SELECT
  USING (public.has_role(auth.uid(), 'teacher'));

-- RLS Policies for student_responses
CREATE POLICY "Students can insert their responses"
  ON public.student_responses FOR INSERT
  WITH CHECK (auth.uid() = student_id);

CREATE POLICY "Students can view their own responses"
  ON public.student_responses FOR SELECT
  USING (auth.uid() = student_id);

CREATE POLICY "Teachers can view all responses"
  ON public.student_responses FOR SELECT
  USING (public.has_role(auth.uid(), 'teacher'));

-- RLS Policies for achievements
CREATE POLICY "Everyone can view achievements"
  ON public.achievements FOR SELECT
  USING (true);

-- RLS Policies for student_achievements
CREATE POLICY "Students can view their achievements"
  ON public.student_achievements FOR SELECT
  USING (auth.uid() = student_id);

CREATE POLICY "Teachers can view all student achievements"
  ON public.student_achievements FOR SELECT
  USING (public.has_role(auth.uid(), 'teacher'));

CREATE POLICY "Teachers can award achievements"
  ON public.student_achievements FOR INSERT
  WITH CHECK (public.has_role(auth.uid(), 'teacher'));

-- Enable realtime for responses
ALTER PUBLICATION supabase_realtime ADD TABLE public.student_responses;

-- Insert default achievements
INSERT INTO public.achievements (name, description, icon) VALUES
  ('Fastest Finger', 'Answered correctly in under 3 seconds', '⚡'),
  ('Perfect Score', 'Got 100% accuracy in a session', '🏆'),
  ('Quick Learner', 'Improved score by 20% between sessions', '📈'),
  ('Consistent Performer', 'Maintained 80%+ accuracy for 5 sessions', '🎯'),
  ('Loop Master', 'Answered all Loops questions correctly', '🔄'),
  ('State Expert', 'Answered all State Management questions correctly', '🧠'),
  ('Node Ninja', 'Answered all Node.js questions correctly', '💚');