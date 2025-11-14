/**
 * Card Component
 * カードコンポーネント
 *
 * A flexible card component for displaying content
 * コンテンツを表示するための柔軟なカードコンポーネント
 */

import React from 'react';

export interface CardProps {
  /**
   * Card title タイトル
   */
  title?: string;

  /**
   * Card subtitle サブタイトル
   */
  subtitle?: string;

  /**
   * Card content コンテンツ
   */
  children: React.ReactNode;

  /**
   * Optional footer content フッターコンテンツ（オプション）
   */
  footer?: React.ReactNode;

  /**
   * Card variant バリエーション
   */
  variant?: 'default' | 'bordered' | 'elevated';

  /**
   * Whether the card is clickable クリック可能かどうか
   */
  clickable?: boolean;

  /**
   * Click handler クリックハンドラー
   */
  onClick?: () => void;

  /**
   * Additional CSS classes 追加のCSSクラス
   */
  className?: string;
}

/**
 * Get card classes based on variant
 * バリエーションに基づいてCSSクラスを取得
 */
function getCardClasses(
  variant: CardProps['variant'] = 'default',
  clickable: boolean = false
): string {
  const baseClasses = 'rounded-lg overflow-hidden transition-all';

  const variantClasses = {
    default: 'bg-white',
    bordered: 'bg-white border-2 border-gray-200',
    elevated: 'bg-white shadow-lg',
  };

  const clickableClasses = clickable
    ? 'cursor-pointer hover:shadow-xl hover:scale-[1.02] active:scale-[0.98]'
    : '';

  return [baseClasses, variantClasses[variant], clickableClasses].filter(Boolean).join(' ');
}

export const Card: React.FC<CardProps> = ({
  title,
  subtitle,
  children,
  footer,
  variant = 'default',
  clickable = false,
  onClick,
  className = '',
}) => {
  const handleClick = () => {
    if (clickable && onClick) {
      onClick();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (clickable && onClick && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      onClick();
    }
  };

  return (
    <div
      className={`${getCardClasses(variant, clickable)} ${className}`}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      role={clickable ? 'button' : undefined}
      tabIndex={clickable ? 0 : undefined}
    >
      {/* Header ヘッダー */}
      {(title || subtitle) && (
        <div className="px-6 py-4 border-b border-gray-200">
          {title && <h3 className="text-xl font-semibold text-gray-900">{title}</h3>}
          {subtitle && <p className="mt-1 text-sm text-gray-600">{subtitle}</p>}
        </div>
      )}

      {/* Content コンテンツ */}
      <div className="px-6 py-4">{children}</div>

      {/* Footer フッター */}
      {footer && <div className="px-6 py-4 bg-gray-50 border-t border-gray-200">{footer}</div>}
    </div>
  );
};

Card.displayName = 'Card';

/**
 * CardImage Component
 * カード画像コンポーネント
 *
 * A component for displaying images in cards
 * カード内に画像を表示するコンポーネント
 */
export interface CardImageProps {
  src: string;
  alt: string;
  aspectRatio?: '16:9' | '4:3' | '1:1';
  className?: string;
}

export const CardImage: React.FC<CardImageProps> = ({
  src,
  alt,
  aspectRatio = '16:9',
  className = '',
}) => {
  const aspectRatioClasses = {
    '16:9': 'aspect-video',
    '4:3': 'aspect-4/3',
    '1:1': 'aspect-square',
  };

  return (
    <div className={`w-full overflow-hidden ${aspectRatioClasses[aspectRatio]} ${className}`}>
      <img src={src} alt={alt} className="w-full h-full object-cover" />
    </div>
  );
};

CardImage.displayName = 'CardImage';
