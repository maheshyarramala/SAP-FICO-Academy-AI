import {
  BookOpen, BrainCircuit, BriefcaseBusiness, CalendarDays, ChartNoAxesCombined,
  CircleHelp, GraduationCap, House, Layers3, Library, NotebookPen, PlayCircle,
  Settings2, Sparkles, Target,
} from 'lucide-react'

export const navigationGroups = [
  {
    label: 'LEARN',
    items: [
      { label: 'Dashboard', path: '/', icon: House },
      { label: 'Learning Path', path: '/learning-path', icon: GraduationCap },
      { label: 'Course Library', path: '/courses', icon: Library },
      { label: 'Practice & Quizzes', path: '/practice', icon: Target },
      { label: 'Scenario Lab', path: '/scenario-lab', icon: Layers3 },
    ],
  },
  {
    label: 'GROW',
    items: [
      { label: 'AI Tutor', path: '/ai-tutor', icon: Sparkles },
      { label: 'YouTube Academy', path: '/videos', icon: PlayCircle },
      { label: 'Interview Prep', path: '/interviews', icon: BrainCircuit },
      { label: 'Career Center', path: '/career', icon: BriefcaseBusiness },
    ],
  },
  {
    label: 'YOUR SPACE',
    items: [
      { label: 'My Notes', path: '/notes', icon: NotebookPen },
      { label: 'Study Planner', path: '/planner', icon: CalendarDays },
      { label: 'Progress Analytics', path: '/analytics', icon: ChartNoAxesCombined },
      { label: 'Reference Library', path: '/reference', icon: BookOpen },
      { label: 'Settings', path: '/settings', icon: Settings2 },
    ],
  },
] as const

export const plannedRoutes = new Set(
  navigationGroups.flatMap((group) => group.items.map((item) => item.path)),
)
