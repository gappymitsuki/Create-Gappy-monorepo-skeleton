/**
 * Gappy Core Utilities
 * Gappyのコアユーティリティ関数
 */

/**
 * Format duration in minutes to human-readable string
 * 所要時間（分）を人間が読みやすい形式に変換
 *
 * @param minutes - Duration in minutes
 * @returns Formatted duration string (e.g., "1h 30m", "45m")
 *
 * @example
 * formatDuration(45) // "45m"
 * formatDuration(90) // "1h 30m"
 * formatDuration(120) // "2h"
 */
export function formatDuration(minutes: number): string {
  if (minutes < 60) {
    return `${minutes}m`;
  }

  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;

  if (remainingMinutes === 0) {
    return `${hours}h`;
  }

  return `${hours}h ${remainingMinutes}m`;
}

/**
 * Format price in Japanese Yen
 * 日本円の価格をフォーマット
 *
 * @param priceYen - Price in Japanese Yen
 * @param locale - Locale for formatting (default: 'ja-JP')
 * @returns Formatted price string (e.g., "¥1,500")
 *
 * @example
 * formatPrice(1500) // "¥1,500"
 * formatPrice(1500, 'en-US') // "¥1,500"
 */
export function formatPrice(priceYen: number, locale: string = 'ja-JP'): string {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: 'JPY',
    minimumFractionDigits: 0,
  }).format(priceYen);
}

/**
 * Calculate total gap time in minutes
 * ギャップタイムの合計時間を計算（分単位）
 *
 * @param startTime - Start time
 * @param endTime - End time
 * @returns Duration in minutes
 *
 * @example
 * const start = new Date('2025-01-15T10:00:00');
 * const end = new Date('2025-01-15T12:30:00');
 * calculateGapTimeMinutes(start, end) // 150
 */
export function calculateGapTimeMinutes(startTime: Date, endTime: Date): number {
  const diffMs = endTime.getTime() - startTime.getTime();
  return Math.floor(diffMs / (1000 * 60));
}

/**
 * Check if an activity fits within a gap time session
 * アクティビティがギャップタイムに収まるかチェック
 *
 * @param activityDurationMinutes - Activity duration in minutes
 * @param gapTimeMinutes - Available gap time in minutes
 * @param bufferMinutes - Buffer time to add (default: 15 minutes for travel/preparation)
 * @returns Whether the activity fits
 *
 * @example
 * canFitActivity(60, 90, 15) // true (60 + 15 = 75 <= 90)
 * canFitActivity(60, 70, 15) // false (60 + 15 = 75 > 70)
 */
export function canFitActivity(
  activityDurationMinutes: number,
  gapTimeMinutes: number,
  bufferMinutes: number = 15
): boolean {
  return activityDurationMinutes + bufferMinutes <= gapTimeMinutes;
}

/**
 * Calculate distance between two points using Haversine formula
 * 2地点間の距離を計算（ハバーサイン式）
 *
 * @param lat1 - Latitude of point 1
 * @param lon1 - Longitude of point 1
 * @param lat2 - Latitude of point 2
 * @param lon2 - Longitude of point 2
 * @returns Distance in kilometers
 *
 * @example
 * // Distance from Tokyo Station to Shibuya Station
 * calculateDistance(35.6812, 139.7671, 35.6580, 139.7016) // ~6.5 km
 */
export function calculateDistance(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  const R = 6371; // Earth's radius in kilometers 地球の半径（km）
  const dLat = toRadians(lat2 - lat1);
  const dLon = toRadians(lon2 - lon1);

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRadians(lat1)) *
      Math.cos(toRadians(lat2)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const distance = R * c;

  return Math.round(distance * 10) / 10; // Round to 1 decimal place
}

/**
 * Convert degrees to radians
 * 度数をラジアンに変換
 *
 * @param degrees - Angle in degrees
 * @returns Angle in radians
 */
function toRadians(degrees: number): number {
  return degrees * (Math.PI / 180);
}

/**
 * Generate a user-friendly activity ID
 * ユーザーフレンドリーなアクティビティIDを生成
 *
 * @param prefix - Prefix for the ID (e.g., 'act', 'booking')
 * @returns Generated ID
 *
 * @example
 * generateId('act') // "act_1705311234567_abc123"
 */
export function generateId(prefix: string): string {
  const timestamp = Date.now();
  const random = Math.random().toString(36).substring(2, 8);
  return `${prefix}_${timestamp}_${random}`;
}

/**
 * Validate email format
 * メールアドレスの形式を検証
 *
 * @param email - Email address to validate
 * @returns Whether the email is valid
 *
 * @example
 * isValidEmail('user@example.com') // true
 * isValidEmail('invalid-email') // false
 */
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}
