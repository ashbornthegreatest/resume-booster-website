import { User, UserDatabase } from '../types';

/**
 * SIMULATED SERVER MEMORY
 * This object acts as our database. Data is lost on page refresh in a real browser 
 * environment if we don't use localStorage, but for the purpose of this architecture 
 * demonstration, it represents the persistent server process memory.
 */
const users: UserDatabase = {
  // Pre-seed a demo user for testing ease
  "demo@example.com": {
    email: "demo@example.com",
    profileString: `Name: Jordan Smith
Summary: Creative Marketing Specialist with 5 years of experience in digital campaigns and social media strategy.
Skills: SEO, Content Marketing, Google Analytics, Adobe Creative Suite, Copywriting.
Experience:
- Marketing Manager at GrowthCo (2021-Present): Increased web traffic by 40% YoY.
- Junior Specialist at Creative Agency (2018-2021): Managed social media accounts for 10+ clients.
Education: BA Marketing, State University.`,
    generatedResumes: [
      `JORDAN SMITH
Marketing Specialist

SUMMARY
Creative Marketing Specialist with 5 years of experience...
      `
    ]
  }
};

// Simulate API delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const backend = {
  async login(email: string): Promise<User> {
    await delay(600); // Fake network latency

    if (!users[email]) {
      // Create new user if not exists
      console.log(`Creating new user: ${email}`);
      users[email] = {
        email,
        profileString: "",
        generatedResumes: []
      };
    } else {
      console.log(`Logging in existing user: ${email}`);
    }

    return users[email];
  },

  async updateUserProfile(email: string, profileString: string): Promise<User> {
    await delay(400);
    if (users[email]) {
      users[email].profileString = profileString;
      return users[email];
    }
    throw new Error("User not found");
  },

  async saveResume(email: string, resumeContent: string): Promise<User> {
    await delay(400);
    if (users[email]) {
      users[email].generatedResumes.push(resumeContent);
      return users[email];
    }
    throw new Error("User not found");
  },

  // Helper to get current state (for debugging or UI updates)
  getUser(email: string): User | undefined {
    return users[email];
  }
};