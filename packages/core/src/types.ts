/**
 * Gappy Core Types
 * Gappyのコアドメイン型定義
 */

/**
 * Activity / Thing To Do
 * 訪日客向けのミニ体験（15〜120分）を表す型
 * Represents a short activity experience for inbound travelers (15-120 minutes)
 */
export interface Activity {
  id: string;
  title: string;
  titleJa?: string; // Japanese title タイトル（日本語）
  description: string;
  descriptionJa?: string; // Japanese description 説明（日本語）
  durationMinutes: number; // Duration in minutes 所要時間（分）
  category: ActivityCategory;
  location: Location;
  priceYen: number; // Price in Japanese Yen 価格（円）
  imageUrl?: string;
  tags: string[];
  difficulty: 'easy' | 'moderate' | 'hard'; // 難易度
  minParticipants: number; // Minimum participants 最小参加人数
  maxParticipants: number; // Maximum participants 最大参加人数
  availableLanguages: string[]; // e.g., ['en', 'ja', 'zh'] 対応言語
  isActive: boolean; // Whether activity is currently available アクティブ状態
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Activity Category
 * アクティビティカテゴリー
 */
export type ActivityCategory =
  | 'culture' // Cultural experiences 文化体験
  | 'food' // Food & dining 食事・グルメ
  | 'nature' // Nature & outdoors 自然・アウトドア
  | 'shopping' // Shopping ショッピング
  | 'entertainment' // Entertainment エンターテインメント
  | 'wellness' // Wellness & relaxation ウェルネス・リラクゼーション
  | 'workshop' // Workshops & classes ワークショップ・教室
  | 'sightseeing'; // Sightseeing 観光

/**
 * Location
 * 場所情報
 */
export interface Location {
  name: string;
  nameJa?: string; // Japanese name 名前（日本語）
  address: string;
  addressJa?: string; // Japanese address 住所（日本語）
  city: string;
  prefecture: string; // 都道府県
  postalCode?: string;
  latitude: number;
  longitude: number;
  accessInfo?: string; // How to get there アクセス情報
  accessInfoJa?: string;
}

/**
 * Gap Time Session
 * ギャップタイムセッション - ユーザーの空き時間を表す型
 * Represents a user's available time slot for activities
 */
export interface GapTimeSession {
  id: string;
  userId: string;
  startTime: Date; // Start of gap time 開始時刻
  endTime: Date; // End of gap time 終了時刻
  location: Location; // Where the user is ユーザーの現在地
  preferences: UserPreferences;
  status: 'pending' | 'matched' | 'booked' | 'completed' | 'cancelled';
  matchedActivities?: Activity[]; // AI-recommended activities AI推奨アクティビティ
  bookedActivityId?: string;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * User Preferences
 * ユーザーの好み・設定
 */
export interface UserPreferences {
  preferredCategories: ActivityCategory[];
  budgetYen?: number; // Maximum budget 予算上限
  language: string; // Preferred language 希望言語
  difficultyLevel?: 'easy' | 'moderate' | 'hard';
  groupSize: number; // Number of people in the group グループ人数
  interests: string[]; // Free-form interests タグ形式の興味
}

/**
 * User (Traveler)
 * ユーザー（訪日旅行者）
 */
export interface User {
  id: string;
  email: string;
  name: string;
  country: string; // Country of origin 出身国
  language: string; // Preferred language 希望言語
  avatar?: string;
  preferences: UserPreferences;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Booking
 * 予約情報
 */
export interface Booking {
  id: string;
  userId: string;
  activityId: string;
  gapTimeSessionId: string;
  participantCount: number; // Number of participants 参加人数
  totalPriceYen: number; // Total price 合計金額
  status: 'pending' | 'confirmed' | 'cancelled' | 'completed';
  bookingDate: Date; // When the activity is scheduled アクティビティ実施日時
  paymentStatus: 'pending' | 'paid' | 'refunded';
  specialRequests?: string; // Special requests from user ユーザーからの特記事項
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Partner (Activity Provider)
 * パートナー（アクティビティ提供者）
 */
export interface Partner {
  id: string;
  businessName: string;
  businessNameJa?: string;
  email: string;
  phone: string;
  address: string;
  addressJa?: string;
  category: ActivityCategory;
  description?: string;
  descriptionJa?: string;
  websiteUrl?: string;
  logoUrl?: string;
  isVerified: boolean; // Whether partner is verified 認証済みかどうか
  rating?: number; // Average rating 平均評価
  activities: Activity[]; // Activities offered by this partner このパートナーが提供するアクティビティ
  createdAt: Date;
  updatedAt: Date;
}
