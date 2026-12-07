export interface Persona {
  id: string;
  name: string;
  age: number;
  roleTitle: string;
  goal: string;
  pain: string;
  avatar: string;
}

export interface Lesson {
  id: string;
  courseId: string;
  title: string;
  duration: string;
  videoUrl: string;
  summary: string;
  completed?: boolean;
}

export interface Course {
  id: string;
  title: string;
  slug: string;
  description: string;
  category: string;
  level: string;
  duration: string;
  coverImage: string;
  instructor: string;
  price: number;
  rating: number;
  studentsCount: number;
  progress?: number; // 0 - 100
  lessons: Lesson[];
  featured?: boolean;
}

export interface PricingPlan {
  id: string;
  name: string;
  priceToman: number;
  period: string;
  description: string;
  features: string[];
  recommended?: boolean;
}
