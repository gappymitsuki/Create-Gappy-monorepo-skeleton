/**
 * Gappy Admin Dashboard - Home Page
 * Gappy管理画面 - ホームページ
 */

'use client';

import { Button, Card } from '@gappy/ui';
import { formatPrice, type Activity } from '@gappy/core';

// Sample dashboard stats
// ダッシュボード統計サンプル
const dashboardStats = {
  totalActivities: 127,
  totalBookings: 1543,
  totalRevenue: 15430000, // in Yen
  activePartners: 43,
  pendingApprovals: 8,
};

export default function AdminDashboard() {
  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar サイドバー */}
      <aside className="sidebar p-6">
        <div className="mb-8">
          <h1 className="text-2xl font-bold">Gappy Admin</h1>
          <p className="text-gray-400 text-sm">管理画面</p>
        </div>

        <nav className="space-y-2">
          <a
            href="#"
            className="block px-4 py-2 rounded-lg bg-indigo-600 text-white font-medium"
          >
            Dashboard
          </a>
          <a
            href="#"
            className="block px-4 py-2 rounded-lg hover:bg-gray-800 text-gray-300 hover:text-white transition"
          >
            Activities
          </a>
          <a
            href="#"
            className="block px-4 py-2 rounded-lg hover:bg-gray-800 text-gray-300 hover:text-white transition"
          >
            Bookings
          </a>
          <a
            href="#"
            className="block px-4 py-2 rounded-lg hover:bg-gray-800 text-gray-300 hover:text-white transition"
          >
            Partners
          </a>
          <a
            href="#"
            className="block px-4 py-2 rounded-lg hover:bg-gray-800 text-gray-300 hover:text-white transition"
          >
            Users
          </a>
          <a
            href="#"
            className="block px-4 py-2 rounded-lg hover:bg-gray-800 text-gray-300 hover:text-white transition"
          >
            Analytics
          </a>
          <a
            href="#"
            className="block px-4 py-2 rounded-lg hover:bg-gray-800 text-gray-300 hover:text-white transition"
          >
            Settings
          </a>
        </nav>

        <div className="mt-auto pt-8">
          <Button variant="ghost" size="sm" fullWidth>
            Logout
          </Button>
        </div>
      </aside>

      {/* Main Content メインコンテンツ */}
      <main className="main-content flex-1">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900">Dashboard</h2>
          <p className="text-gray-600">Welcome to Gappy admin dashboard</p>
        </div>

        {/* Stats Grid 統計グリッド */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card variant="bordered">
            <div className="text-center">
              <p className="text-sm text-gray-600 mb-2">Total Activities</p>
              <p className="text-3xl font-bold text-indigo-600">
                {dashboardStats.totalActivities}
              </p>
              <p className="text-xs text-gray-500 mt-1">アクティビティ数</p>
            </div>
          </Card>

          <Card variant="bordered">
            <div className="text-center">
              <p className="text-sm text-gray-600 mb-2">Total Bookings</p>
              <p className="text-3xl font-bold text-green-600">
                {dashboardStats.totalBookings.toLocaleString()}
              </p>
              <p className="text-xs text-gray-500 mt-1">予約総数</p>
            </div>
          </Card>

          <Card variant="bordered">
            <div className="text-center">
              <p className="text-sm text-gray-600 mb-2">Total Revenue</p>
              <p className="text-3xl font-bold text-blue-600">
                {formatPrice(dashboardStats.totalRevenue)}
              </p>
              <p className="text-xs text-gray-500 mt-1">売上総額</p>
            </div>
          </Card>

          <Card variant="bordered">
            <div className="text-center">
              <p className="text-sm text-gray-600 mb-2">Active Partners</p>
              <p className="text-3xl font-bold text-purple-600">
                {dashboardStats.activePartners}
              </p>
              <p className="text-xs text-gray-500 mt-1">パートナー数</p>
            </div>
          </Card>
        </div>

        {/* Quick Actions クイックアクション */}
        <div className="mb-8">
          <h3 className="text-xl font-semibold mb-4 text-gray-900">Quick Actions</h3>
          <div className="flex gap-4 flex-wrap">
            <Button variant="primary">Add New Activity</Button>
            <Button variant="secondary">Review Bookings</Button>
            <Button variant="outline">Manage Partners</Button>
          </div>
        </div>

        {/* Pending Approvals 承認待ち */}
        <div className="mb-8">
          <Card
            title="Pending Approvals"
            subtitle={`${dashboardStats.pendingApprovals} items requiring your attention`}
            variant="elevated"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-yellow-50 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900">New Partner Application</p>
                  <p className="text-sm text-gray-600">Tokyo Traditional Crafts Workshop</p>
                </div>
                <div className="flex gap-2">
                  <Button variant="primary" size="sm">
                    Approve
                  </Button>
                  <Button variant="outline" size="sm">
                    Review
                  </Button>
                </div>
              </div>

              <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900">Activity Update Request</p>
                  <p className="text-sm text-gray-600">Sushi Making Workshop - Price Change</p>
                </div>
                <div className="flex gap-2">
                  <Button variant="primary" size="sm">
                    Approve
                  </Button>
                  <Button variant="outline" size="sm">
                    Review
                  </Button>
                </div>
              </div>

              <div className="text-center pt-4">
                <Button variant="ghost">View All Pending Items</Button>
              </div>
            </div>
          </Card>
        </div>

        {/* Recent Activity 最近のアクティビティ */}
        <div>
          <Card
            title="Recent Activity"
            subtitle="最新の活動ログ"
            variant="bordered"
          >
            <div className="space-y-3">
              <div className="flex items-center gap-4 p-3 hover:bg-gray-50 rounded-lg">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <div className="flex-1">
                  <p className="text-sm font-medium">New booking received</p>
                  <p className="text-xs text-gray-600">Tea Ceremony Experience - 5 participants</p>
                </div>
                <span className="text-xs text-gray-500">2 min ago</span>
              </div>

              <div className="flex items-center gap-4 p-3 hover:bg-gray-50 rounded-lg">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <div className="flex-1">
                  <p className="text-sm font-medium">Partner registered</p>
                  <p className="text-xs text-gray-600">Kyoto Cultural Center joined</p>
                </div>
                <span className="text-xs text-gray-500">1 hour ago</span>
              </div>

              <div className="flex items-center gap-4 p-3 hover:bg-gray-50 rounded-lg">
                <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                <div className="flex-1">
                  <p className="text-sm font-medium">Activity published</p>
                  <p className="text-xs text-gray-600">Zen Meditation Session now live</p>
                </div>
                <span className="text-xs text-gray-500">3 hours ago</span>
              </div>

              <div className="text-center pt-4">
                <Button variant="ghost" size="sm">
                  View All Activity
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </main>
    </div>
  );
}
