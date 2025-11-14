/**
 * @gappy/core
 * Gappy Core Package - Domain types and utilities
 * Gappyコアパッケージ - ドメイン型とユーティリティ
 */

// Export all types
export type {
  Activity,
  ActivityCategory,
  Location,
  GapTimeSession,
  UserPreferences,
  User,
  Booking,
  Partner,
} from './types';

// Export all utilities
export {
  formatDuration,
  formatPrice,
  calculateGapTimeMinutes,
  canFitActivity,
  calculateDistance,
  generateId,
  isValidEmail,
} from './utils';
