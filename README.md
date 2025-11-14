# Gappy Monorepo

> AI-powered gap-time activities platform for inbound travelers in Japan
>
> 訪日旅行者向けAI活用型隙間時間アクティビティプラットフォーム

## 📁 Project Structure

```
gappy-monorepo/
├── apps/
│   ├── web/              # Main user-facing application (travelers/B2B)
│   └── admin/            # Internal & partner dashboard
├── packages/
│   ├── core/             # Shared domain logic & types
│   └── ui/               # Shared UI component library
├── package.json          # Root workspace configuration
├── tsconfig.json         # Base TypeScript configuration
├── .eslintrc.json        # ESLint configuration
├── .prettierrc           # Prettier configuration
└── README.md             # This file
```

## 🚀 HOW TO RUN (Non-Engineer Guide)

### Prerequisites

Make sure you have the following installed:
- **Node.js** 20+ ([Download here](https://nodejs.org/))
- **npm** 10+ (comes with Node.js)

You can verify your installation by running:
```bash
node --version  # should show v20.x.x or higher
npm --version   # should show 10.x.x or higher
```

### Step 1: Install Dependencies

Open your terminal, navigate to the project root, and run:

```bash
npm install
```

This will install all dependencies for all apps and packages in the monorepo. It may take a few minutes.

### Step 2: Start the Web App (Main User-Facing App)

To run the main user-facing application in development mode:

```bash
npm run dev:web
```

The app will start at **http://localhost:3000**

Open your browser and visit that URL to see the Gappy web app!

### Step 3: Start the Admin Dashboard

To run the admin dashboard in development mode (in a **separate terminal window**):

```bash
npm run dev:admin
```

The admin app will start at **http://localhost:3001**

Open your browser and visit that URL to see the Gappy admin dashboard!

### Step 4: Optional Commands

#### Lint your code
```bash
npm run lint
```

#### Fix linting issues automatically
```bash
npm run lint:fix
```

#### Format code with Prettier
```bash
npm run format
```

#### Build all apps for production
```bash
npm run build
```

#### Build specific apps
```bash
npm run build:web    # Build web app only
npm run build:admin  # Build admin app only
```

#### Type-check TypeScript
```bash
npm run type-check
```

#### Clean all dependencies and build files
```bash
npm run clean
```

## 📦 Packages Overview

### `@gappy/core` - Core Domain Logic & Types

Location: `packages/core/`

This package contains:
- **Domain Types**: Activity, GapTimeSession, User, Booking, Partner, etc.
- **Utility Functions**: formatDuration, formatPrice, calculateDistance, etc.

Example usage:
```typescript
import { formatDuration, formatPrice, type Activity } from '@gappy/core';

const duration = formatDuration(90); // "1h 30m"
const price = formatPrice(5000);     // "¥5,000"
```

### `@gappy/ui` - Shared UI Components

Location: `packages/ui/`

This package contains reusable React components:
- **Button**: Configurable button with multiple variants
- **Card**: Flexible card component for content display
- **CardImage**: Image component for cards

Example usage:
```typescript
import { Button, Card } from '@gappy/ui';

<Button variant="primary" size="lg">Click Me</Button>
<Card title="My Card" variant="elevated">Content here</Card>
```

## 🎯 What This Monorepo Is Good For

- **Code Sharing**: All apps share the same UI components and domain logic
- **Type Safety**: TypeScript types are shared across the entire codebase
- **Consistent Styling**: Shared Tailwind CSS configuration
- **Single Source of Truth**: Domain models defined once in `@gappy/core`
- **Easy Development**: Run multiple apps simultaneously with hot reload
- **Scalability**: Easy to add new apps or packages as the business grows

## 🔧 How Future Engineers Can Extend This

### Example 1: Add a New Shared Component

1. Create a new component in `packages/ui/src/`:
   ```typescript
   // packages/ui/src/Badge.tsx
   export const Badge = ({ children }) => {
     return <span className="badge">{children}</span>;
   };
   ```

2. Export it from `packages/ui/src/index.ts`:
   ```typescript
   export { Badge } from './Badge';
   ```

3. Use it in any app:
   ```typescript
   import { Badge } from '@gappy/ui';
   ```

### Example 2: Add a New App (Mobile API, Partner Portal, etc.)

1. Create a new directory in `apps/`:
   ```bash
   mkdir apps/partner-portal
   ```

2. Initialize a Next.js app or any other framework:
   ```bash
   cd apps/partner-portal
   npm init -y
   # Set up your app framework here
   ```

3. Add it to the workspace in root `package.json`:
   ```json
   {
     "workspaces": [
       "apps/*",
       "packages/*"
     ]
   }
   ```

4. Import shared packages:
   ```typescript
   import { Button } from '@gappy/ui';
   import { type Partner } from '@gappy/core';
   ```

### Example 3: Add New Domain Types

1. Edit `packages/core/src/types.ts`:
   ```typescript
   export interface Review {
     id: string;
     activityId: string;
     userId: string;
     rating: number;
     comment: string;
     createdAt: Date;
   }
   ```

2. Export from `packages/core/src/index.ts`:
   ```typescript
   export type { Review } from './types';
   ```

3. Use it anywhere in the monorepo:
   ```typescript
   import { type Review } from '@gappy/core';
   ```

## 🌍 Technology Stack

- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript 5+
- **Styling**: Tailwind CSS 3+
- **Package Manager**: npm (workspaces)
- **Linting**: ESLint + Prettier
- **Node**: 20+

## 📝 Development Best Practices

1. **Always run from root**: All npm commands should be run from the monorepo root
2. **Import from packages**: Use `@gappy/core` and `@gappy/ui` imports (not relative paths)
3. **Type everything**: Leverage TypeScript for type safety
4. **Reuse components**: Check `@gappy/ui` before creating new components
5. **Keep domain logic in core**: Business logic belongs in `@gappy/core`
6. **Format before committing**: Run `npm run format` before pushing code

## 🤝 Contributing

This is an early-stage startup codebase. The structure is designed to be:
- **Simple**: Easy for new engineers to understand
- **Scalable**: Can grow as the business grows
- **Maintainable**: Clear separation of concerns
- **Production-ready**: Real code, no placeholders

## 📄 License

Proprietary - Gappy Inc.

---

**Happy Coding!** 🎉

If you have questions, please refer to this README or ask the engineering team.
