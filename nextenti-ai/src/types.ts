export interface UserProfile {
  userId: string;
  fullName: string;
  email: string;
  phoneNumber?: string;
  photoURL?: string;
  createdAt: string;
  updatedAt: string;
  // Onboarding profile metrics
  age?: number;
  stream?: string;
  interests?: string;
  favoriteSubjects?: string;
  careerGoals?: string;
  skills?: string;
  strengths?: string;
  weaknesses?: string;
  completedOnboarding?: boolean;
  // Assessment scoring metrics
  assessmentCompleted?: boolean;
  assessmentAnswers?: Record<string, string>;
  compatibilityScores?: Record<string, number>;
  recommendedPath?: string;
  roadmapProgress?: Record<string, boolean>;
  savedBranches?: string[];
}

export type AuthView = 'LOGIN' | 'REGISTER' | 'FORGOT_PASSWORD' | 'DASHBOARD';

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}
