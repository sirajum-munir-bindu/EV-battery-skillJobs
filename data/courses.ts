export interface Course {
  id: string;
  name: string;
  description: string;
  link: string;
  image?: string;
  createdAt?: string;
}

// Default courses shown if no courses have been saved to the server store yet.
// You can also add permanent courses directly here so every visitor sees them.
export const INITIAL_COURSES: Course[] = [];
