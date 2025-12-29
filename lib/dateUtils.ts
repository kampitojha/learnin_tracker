/**
 * Date utility functions for the app
 */

/**
 * Format a date string (YYYY-MM-DD) to readable format
 * Example: "2025-01-15" -> "Jan 15, 2025"
 */
export function formatDate(dateStr: string): string {
  try {
    const date = new Date(dateStr + 'T00:00:00');
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  } catch {
    return dateStr;
  }
}

/**
 * Get today's date in YYYY-MM-DD format
 */
export function getTodayDate(): string {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, '0');
  const day = String(today.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Calculate days since a given date
 */
export function daysSinceDate(dateStr: string): number {
  try {
    const date = new Date(dateStr + 'T00:00:00');
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const diffTime = today.getTime() - date.getTime();
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  } catch {
    return 0;
  }
}

/**
 * Get revision recommendation based on confidence level
 * Returns number of days before next revision is recommended
 */
export function getRevisionDays(confidenceLevel: number): number {
  switch (confidenceLevel) {
    case 1:
      return 3; // Very weak - revise in 3 days
    case 2:
      return 5; // Weak - revise in 5 days
    case 3:
      return 7; // Medium - revise in 7 days
    case 4:
      return 10; // Strong - revise in 10 days
    case 5:
      return 15; // Very strong - revise in 15 days
    default:
      return 7;
  }
}

/**
 * Check if a topic needs revision
 */
export function needsRevision(lastStudiedDate: string, confidenceLevel: number): boolean {
  const daysSince = daysSinceDate(lastStudiedDate);
  const revisionDays = getRevisionDays(confidenceLevel);
  return daysSince >= revisionDays;
}

/**
 * Get revision status message
 */
export function getRevisionStatus(lastStudiedDate: string, confidenceLevel: number): string {
  const daysSince = daysSinceDate(lastStudiedDate);
  const revisionDays = getRevisionDays(confidenceLevel);

  if (daysSince === 0) {
    return 'Revised today';
  } else if (daysSince === 1) {
    return 'Revised 1 day ago';
  } else if (daysSince < revisionDays) {
    const daysLeft = revisionDays - daysSince;
    return `Revise in ${daysLeft} day${daysLeft > 1 ? 's' : ''}`;
  } else {
    const daysOverdue = daysSince - revisionDays;
    return `Overdue by ${daysOverdue} day${daysOverdue > 1 ? 's' : ''}`;
  }
}
