/**
 * Gappy Web App - Home Page
 * Gappyウェブアプリ - ホームページ
 */

'use client';

import { Button, Card } from '@gappy/ui';
import { formatDuration, formatPrice, type Activity } from '@gappy/core';

// Sample activity data for demonstration
// デモ用のサンプルアクティビティデータ
const sampleActivities: Activity[] = [
  {
    id: 'act_001',
    title: 'Traditional Tea Ceremony Experience',
    titleJa: '伝統的な茶道体験',
    description: 'Learn the art of Japanese tea ceremony in a peaceful traditional setting',
    descriptionJa: '静かな伝統的な環境で日本の茶道の芸術を学ぶ',
    durationMinutes: 90,
    category: 'culture',
    location: {
      name: 'Urasenke Tea House',
      nameJa: '裏千家茶室',
      address: '123 Chado Street, Kyoto',
      addressJa: '京都市茶道通り123',
      city: 'Kyoto',
      prefecture: '京都府',
      latitude: 35.0116,
      longitude: 135.7681,
    },
    priceYen: 5000,
    tags: ['cultural', 'traditional', 'zen', 'tea'],
    difficulty: 'easy',
    minParticipants: 1,
    maxParticipants: 6,
    availableLanguages: ['en', 'ja'],
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: 'act_002',
    title: 'Sushi Making Workshop',
    titleJa: '寿司作り体験',
    description: 'Create your own sushi under the guidance of a professional chef',
    descriptionJa: 'プロのシェフの指導の下、自分で寿司を作る',
    durationMinutes: 120,
    category: 'food',
    location: {
      name: 'Tokyo Sushi Academy',
      nameJa: '東京寿司アカデミー',
      address: '456 Sushi Avenue, Tokyo',
      addressJa: '東京都寿司通り456',
      city: 'Tokyo',
      prefecture: '東京都',
      latitude: 35.6762,
      longitude: 139.6503,
    },
    priceYen: 8000,
    tags: ['food', 'cooking', 'sushi', 'hands-on'],
    difficulty: 'moderate',
    minParticipants: 2,
    maxParticipants: 8,
    availableLanguages: ['en', 'ja', 'zh'],
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16 text-center">
        <h1 className="text-5xl font-bold text-gray-900 mb-4">
          Welcome to <span className="text-blue-600">Gappy</span>
        </h1>
        <p className="text-xl text-gray-600 mb-2">Gappyへようこそ</p>
        <p className="text-lg text-gray-700 max-w-2xl mx-auto mb-8">
          AI-powered gap-time activities for inbound travelers in Japan. Make every moment of
          your trip memorable!
        </p>
        <p className="text-base text-gray-600 max-w-2xl mx-auto mb-12">
          日本での隙間時間を有効活用。AIがあなたにぴったりのアクティビティをご提案します！
        </p>

        <div className="flex gap-4 justify-center flex-wrap">
          <Button variant="primary" size="lg">
            Find Activities
          </Button>
          <Button variant="outline" size="lg">
            Learn More
          </Button>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center mb-12 text-gray-900">
          Why Choose Gappy?
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <Card
            title="AI-Powered Matching"
            subtitle="AI マッチング"
            variant="bordered"
          >
            <p className="text-gray-700">
              Our AI analyzes your preferences, location, and available time to recommend the
              perfect activities for you.
            </p>
          </Card>

          <Card
            title="Short & Sweet"
            subtitle="短時間で充実"
            variant="bordered"
          >
            <p className="text-gray-700">
              All activities are designed for 15-120 minute time slots, perfect for filling
              gaps in your travel schedule.
            </p>
          </Card>

          <Card
            title="Local Experiences"
            subtitle="本格的な体験"
            variant="bordered"
          >
            <p className="text-gray-700">
              Authentic Japanese experiences curated by local partners who are passionate about
              sharing their culture.
            </p>
          </Card>
        </div>
      </section>

      {/* Sample Activities Section */}
      <section className="container mx-auto px-4 py-16 bg-white rounded-lg shadow-lg my-8">
        <h2 className="text-3xl font-bold text-center mb-4 text-gray-900">
          Popular Activities
        </h2>
        <p className="text-center text-gray-600 mb-12">人気のアクティビティ</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {sampleActivities.map((activity) => (
            <Card
              key={activity.id}
              title={activity.title}
              subtitle={activity.titleJa}
              variant="elevated"
              clickable
              onClick={() => alert(`View details for: ${activity.title}`)}
              footer={
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">
                    Duration: {formatDuration(activity.durationMinutes)}
                  </span>
                  <span className="text-2xl font-bold text-blue-600">
                    {formatPrice(activity.priceYen)}
                  </span>
                </div>
              }
            >
              <p className="text-gray-700 mb-4">{activity.description}</p>
              <div className="flex flex-wrap gap-2">
                {activity.tags.slice(0, 4).map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button variant="primary" size="lg">
            View All Activities
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 mt-16">
        <div className="container mx-auto px-4 text-center">
          <h3 className="text-2xl font-bold mb-2">Gappy</h3>
          <p className="text-gray-400 mb-4">
            Making every moment of your Japan trip unforgettable
          </p>
          <p className="text-sm text-gray-500">
            © 2025 Gappy. All rights reserved. | Built with Next.js & TypeScript
          </p>
        </div>
      </footer>
    </main>
  );
}
