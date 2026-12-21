export interface PortfolioData {
  schemaVersion: string;
  lastUpdated: string;
  profileImage?: string | null;
  resume?: {
    file: string | null;
    label?: string | null;
  };
  identity: {
    name: string;
    displayName: string;
    headline: string;
    location: string;
    academicStatus: string;
    positioning: string;
    personalStatement: string;
    engineeringPhilosophy: string[];
  };
  contact: {
    email: string;
    profiles: {
      linkedin: string | null;
      github: string | null;
      leetcode: string | null;
      hackerrank: string | null;
      x: string | null;
    };
  };
  education: {
    undergraduate: {
      institution: string;
      location: string;
      degree: string;
      department: string;
      currentYear: string;
      expectedGraduation: number;
      cgpa: number | string | null;
    };
    school: {
      name: string;
      board: string;
      results: Array<{
        level: string;
        marks: string;
        percentage: number;
      }>;
    };
    recognition: Array<{
      title: string;
      amountINR: number;
      eligibilityNote?: string | null;
    }>;
  };
  interests: {
    primaryProblemAreas: string[];
    technicalInterests: string[];
  };
  skills: {
    note: string;
    programming: SkillEntry[];
    webDevelopment: SkillEntry[];
    databasesAndData: SkillEntry[];
    aiAndEmerging: SkillEntry[];
    networkingAndHardware: SkillEntry[];
    devTools: string[];
    aiToolsExplored: string[];
  };
  projects: ProjectItem[];
  credentials: CredentialItem[];
  events: EventItem[];
}

export interface SkillEntry {
  name: string;
  level: string;
  notes?: string;
}

export type ProjectBucket = 'featured' | 'experiments' | 'challenges' | 'hackathons';

export interface ProjectItem {
  id: string;
  title: string;
  category: string[];
  bucket: ProjectBucket;
  event: string | null;
  team?: string;
  teamSize?: number;
  date: string | null;
  duration?: string;
  status: string;
  aiAssisted?: boolean;
  problem?: string;
  role?: string[];
  techUsed?: string[];
  workingFeatures?: string[];
  incompleteFeatures?: string[];
  challenges?: string[];
  conceptExplored?: string[];
  engineeringDecisions?: Array<{
    from: string;
    to: string;
    reason: string;
  }>;
  repoUrl: string | null;
  demoUrl: string | null;
  localAssets?: {
    photos?: string[];
    screenshots?: string[];
    poster?: string;
    docs?: string[];
    screenshotsDir?: string;
    docsDir?: string;
  };
  presentationRule?: string;
}

export interface CredentialItem {
  title: string;
  provider: string;
  label: string;
  date: string | null;
  dateNote?: string;
  credentialId?: string | null;
  idVerificationNote?: string;
  verificationUrl?: string | null;
  localFile: string | null;
  previewImage?: string | null;
  notes?: string;
}

export interface EventItem {
  name: string;
  project: string | null;
  date: string | null;
  dateNote?: string;
  outcome: string;
  localFile?: string | null;
  previewImage?: string | null;
  posterImage?: string | null;
}
