export type StepStatus = 'todo' | 'in-progress' | 'done';

export interface Step {
  id: string;
  title: string;
  status: StepStatus;
}

export interface Feedback {
  id: string;
  type: 'INSIGHT' | 'ACTION RECOMMENDED' | 'OBSERVATION';
  timestamp: string;
  content: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  content: string;
  timestamp: string;
}

export interface SystemConfig {
  personality: string;
  memory: string[];
}

export interface Plot {
  id: string;
  title: string;
  objective: string;
  steps: Step[];
  feedback: Feedback[];
  chatHistory?: ChatMessage[];
}

export interface GrandScheme {
  title: string;
  primaryObjective: string;
  plots: Plot[];
  globalChatHistory?: ChatMessage[];
  systemConfig?: SystemConfig;
}

export const INITIAL_SCHEME: GrandScheme = {
  title: "THE GRAND SCHEME",
  primaryObjective: "$10K MRR",
  plots: [
    {
      id: '1',
      title: 'Launch MVP',
      objective: 'Core product live and functional',
      steps: [
        { id: 's1-1', title: 'Finalize core authentication flow', status: 'done' },
        { id: 's1-2', title: 'Deploy to staging environment', status: 'done' },
        { id: 's1-3', title: 'Run database migration', status: 'done' },
        { id: 's1-4', title: 'Connect analytics dashboard', status: 'done' },
      ],
      feedback: [
        {
          id: 'fb1-1',
          type: 'OBSERVATION',
          timestamp: '2D AGO',
          content: 'MVP architecture is highly scalable. Recommend immediate focus on user onboarding flow to reduce initial bounce rate.',
        }
      ]
    },
    {
      id: '2',
      title: 'Secure First 10 Paying Customers',
      objective: 'Validate willingness to pay',
      steps: [
        { id: 's2-1', title: 'Draft cold outreach template', status: 'done' },
        { id: 's2-2', title: 'Send 50 personalized emails to targeted leads', status: 'in-progress' },
        { id: 's2-3', title: 'Follow up with engaged prospects from Day 1', status: 'todo' },
        { id: 's2-4', title: 'Schedule minimum 3 product demos', status: 'todo' },
      ],
      feedback: [
        {
          id: 'fb2-1',
          type: 'INSIGHT',
          timestamp: 'JUST NOW',
          content: 'Your email open rate is solid, but click-through is low. Suggest revising the CTA in your outreach template to be more direct.',
        },
        {
          id: 'fb2-2',
          type: 'ACTION RECOMMENDED',
          timestamp: '2H AGO',
          content: 'You have 4 prospects who opened the pricing page but didn\'t book a demo. Send a high-priority follow-up offering a quick 10-minute discovery call.',
        }
      ]
    },
    {
      id: '3',
      title: 'Reach $1.5k MRR',
      objective: 'Transition to recurring growth engine',
      steps: [
        { id: 's3-1', title: 'Identify top performing acquisition channel', status: 'in-progress' },
        { id: 's3-2', title: 'Set up automated billing notifications', status: 'todo' },
        { id: 's3-3', title: 'Recruit 2 affiliate partners', status: 'todo' },
      ],
      feedback: [
        {
          id: 'fb3-1',
          type: 'OBSERVATION',
          timestamp: '1D AGO',
          content: 'Plot 3 ($1.5k MRR) is lagging behind projection. Recommend allocating more time to top-of-funnel marketing activities next week.',
        }
      ]
    },
  ]
};

export const OBFUSCATION_SCHEME: GrandScheme = {
  title: "VAPOR_SYSTEM_CORE",
  primaryObjective: "OPTIMIZE_DAILY_FLUX",
  plots: [
    {
      id: 'd1',
      title: 'Initialize Nutrient Cycle',
      objective: 'Maintain biological sustainability',
      steps: [
        { id: 'ds1-1', title: 'Acquire high-protein organic units', status: 'done' },
        { id: 'ds1-2', title: 'Prepare thermal hydration pack', status: 'in-progress' },
        { id: 'ds1-3', title: 'Log caloric intake delta', status: 'todo' },
      ],
      feedback: [
        {
          id: 'dfb1',
          type: 'INSIGHT',
          timestamp: 'NOW',
          content: 'Nutrient synthesis is within acceptable parameters. Proceed with standard metabolic routine.'
        }
      ]
    },
    {
      id: 'd2',
      title: 'Strategic Environmental Reset',
      objective: 'Ensure habitation modularity',
      steps: [
        { id: 'ds2-1', title: 'Execute vertical surface cleaning', status: 'todo' },
        { id: 'ds2-2', title: 'Reorganize physical data archives', status: 'todo' },
      ],
      feedback: []
    }
  ]
};
