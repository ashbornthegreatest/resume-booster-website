// Defines the shape of our user data stored in memory
export interface User {
  email: string;
  password?: string; // stored plainly for this demo
  profileString: string; // The single string containing structured data
  generatedResumes: string[]; // History of generated resumes
}

// In-memory database structure
export interface UserDatabase {
  [email: string]: User;
}

// Auth context state
export interface AuthState {
  user: User | null;
  login: (email: string) => void;
  logout: () => void;
  updateProfileString: (newString: string) => void;
  saveGeneratedResume: (resume: string) => void;
}

export enum AppRoute {
  LOGIN = '/',
  DASHBOARD = '/dashboard',
  PROFILE = '/profile',
  GENERATE = '/generate',
  IMPROVE = '/improve',
}
