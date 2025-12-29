/**
 * Color utility functions for confidence-based coloring
 */

import { ConfidenceLevel } from '@/types';

export type ConfidenceColor = 'error' | 'warning' | 'success';

/**
 * Get color based on confidence level
 * 1-2: red (error)
 * 3: yellow (warning)
 * 4-5: green (success)
 */
export function getConfidenceColor(confidence: ConfidenceLevel): ConfidenceColor {
  if (confidence <= 2) return 'error';
  if (confidence === 3) return 'warning';
  return 'success';
}

/**
 * Get background color class for confidence level
 */
export function getConfidenceBackgroundClass(confidence: ConfidenceLevel): string {
  const color = getConfidenceColor(confidence);
  if (color === 'error') return 'bg-red-100 dark:bg-red-900';
  if (color === 'warning') return 'bg-yellow-100 dark:bg-yellow-900';
  return 'bg-green-100 dark:bg-green-900';
}

/**
 * Get text color class for confidence level
 */
export function getConfidenceTextClass(confidence: ConfidenceLevel): string {
  const color = getConfidenceColor(confidence);
  if (color === 'error') return 'text-error';
  if (color === 'warning') return 'text-warning';
  return 'text-success';
}

/**
 * Get border color class for confidence level
 */
export function getConfidenceBorderClass(confidence: ConfidenceLevel): string {
  const color = getConfidenceColor(confidence);
  if (color === 'error') return 'border-error';
  if (color === 'warning') return 'border-warning';
  return 'border-success';
}

/**
 * Get hex color value for confidence level
 */
export function getConfidenceHexColor(confidence: ConfidenceLevel, isDark: boolean = false): string {
  const color = getConfidenceColor(confidence);
  
  if (color === 'error') {
    return isDark ? '#F87171' : '#EF4444';
  }
  if (color === 'warning') {
    return isDark ? '#FBBF24' : '#F59E0B';
  }
  return isDark ? '#4ADE80' : '#22C55E';
}
