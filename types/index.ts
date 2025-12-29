/**
 * Core types for Developer Learning Tracker app
 */

export type Category = 'DSA' | 'React' | 'Backend' | 'CS' | 'Other';

export type ConfidenceLevel = 1 | 2 | 3 | 4 | 5;

export interface Topic {
  id: string;
  name: string;
  category: Category;
  confidenceLevel: ConfidenceLevel;
  lastStudiedDate: string; // ISO date string (YYYY-MM-DD)
  createdAt: string; // ISO timestamp
  updatedAt: string; // ISO timestamp
}

export interface TopicFormData {
  name: string;
  category: Category;
  confidenceLevel: ConfidenceLevel;
  lastStudiedDate: string;
}

export type SortOption = 'name' | 'confidence' | 'lastStudied' | 'created';

export type FilterOption = {
  category?: Category;
  minConfidence?: ConfidenceLevel;
};
