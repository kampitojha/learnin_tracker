/**
 * Filtering and sorting utilities for topics
 */

import { Topic, Category, ConfidenceLevel, SortOption } from '@/types';
import { daysSinceDate, getRevisionDays } from './dateUtils';

export interface FilterCriteria {
  category?: Category;
  minConfidence?: ConfidenceLevel;
  needsRevision?: boolean;
}

/**
 * Filter topics based on criteria
 */
export function filterTopics(topics: Topic[], criteria: FilterCriteria): Topic[] {
  return topics.filter((topic) => {
    if (criteria.category && topic.category !== criteria.category) {
      return false;
    }

    if (criteria.minConfidence && topic.confidenceLevel < criteria.minConfidence) {
      return false;
    }

    if (criteria.needsRevision) {
      const daysSince = daysSinceDate(topic.lastStudiedDate);
      const revisionDays = getRevisionDays(topic.confidenceLevel);
      if (daysSince < revisionDays) {
        return false;
      }
    }

    return true;
  });
}

/**
 * Sort topics based on option
 */
export function sortTopics(topics: Topic[], sortBy: SortOption): Topic[] {
  const sorted = [...topics];

  switch (sortBy) {
    case 'name':
      sorted.sort((a, b) => a.name.localeCompare(b.name));
      break;

    case 'confidence':
      sorted.sort((a, b) => a.confidenceLevel - b.confidenceLevel);
      break;

    case 'lastStudied':
      sorted.sort((a, b) => {
        const dateA = new Date(a.lastStudiedDate).getTime();
        const dateB = new Date(b.lastStudiedDate).getTime();
        return dateA - dateB;
      });
      break;

    case 'created':
      sorted.sort((a, b) => {
        const dateA = new Date(a.createdAt).getTime();
        const dateB = new Date(b.createdAt).getTime();
        return dateB - dateA;
      });
      break;

    default:
      break;
  }

  return sorted;
}

/**
 * Get all unique categories from topics
 */
export function getCategories(topics: Topic[]): Category[] {
  const categories = new Set<Category>();
  topics.forEach((topic) => {
    categories.add(topic.category);
  });
  return Array.from(categories).sort();
}

/**
 * Count topics needing revision
 */
export function countNeedingRevision(topics: Topic[]): number {
  return topics.filter((topic) => {
    const daysSince = daysSinceDate(topic.lastStudiedDate);
    const revisionDays = getRevisionDays(topic.confidenceLevel);
    return daysSince >= revisionDays;
  }).length;
}

/**
 * Get statistics about topics
 */
export function getTopicsStats(topics: Topic[]) {
  const total = topics.length;
  const needingRevision = countNeedingRevision(topics);
  const byConfidence = {
    low: topics.filter((t) => t.confidenceLevel <= 2).length,
    medium: topics.filter((t) => t.confidenceLevel === 3).length,
    high: topics.filter((t) => t.confidenceLevel >= 4).length,
  };
  const byCategory: Record<string, number> = {};
  topics.forEach((topic) => {
    byCategory[topic.category] = (byCategory[topic.category] || 0) + 1;
  });

  return {
    total,
    needingRevision,
    byConfidence,
    byCategory,
  };
}
