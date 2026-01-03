# Architecture Documentation

## Overview

This SaaS template follows a **Monorepo architecture** using Turborepo, with a **Feature-Sliced Design** pattern in the main application. The architecture emphasizes separation of concerns, reusability, and scalability.

## Architecture Diagram

```mermaid
graph TB
    subgraph "Client Layer"
        UI[UI Components]
        SA[Server Actions]
    end
    
    subgraph "Service Layer"
        BS[Business Services]
        AI[AI Services]
        DB[Database Services]
    end
    
    subgraph "External Services"
        SUPABASE[(Supabase)]
        OPENAI[OpenAI]
        STRIPE[Stripe]
        R2[Cloudflare R2]
        RESEND[Resend]
    end
    
    UI -->|Calls| SA
    SA -->|Validates & Auth| BS
    BS -->|Queries| DB
    BS -->|Calls| AI
    DB -->|Connects| SUPABASE
    AI -->|Uses| OPENAI
    BS -->|Integrates| STRIPE
    BS -->|Uploads| R2
    BS -->|Sends| RESEND
    
    style UI fill:#e1f5ff
    style SA fill:#fff4e1
    style BS fill:#e8f5e9
    style AI fill:#f3e5f5
    style DB fill:#fce4ec
```

## Monorepo Structure

```
saas-template/
├── apps/
│   ├── web/              # Main SaaS application
│   └── marketing/        # Landing page & blog
├── packages/
│   ├── ui/               # Shared UI components (Shadcn/UI)
│   ├── database/         # Supabase client & types
│   ├── ai/               # Vercel AI SDK config & tools
│   ├── storage/          # Cloudflare R2 / S3 logic
│   ├── email/            # Resend integration
│   └── config/           # Shared configs (ESLint, TS, Tailwind)
└── turbo.json            # Turborepo configuration
```

## Feature-Sliced Design

The main application (`apps/web`) follows the **Feature-Sliced Design** pattern:

```
src/
├── features/
│   ├── chat/
│   │   ├── components/      # UI components
│   │   ├── services/        # Business logic
│   │   ├── actions.ts       # Server Actions (thin)
│   │   ├── hooks/           # Custom hooks
│   │   └── types.ts         # TypeScript types
│   └── billing/
│       ├── components/
│       ├── services/
│       ├── actions.ts
│       └── types.ts
├── components/              # Shared components
└── app/                     # Next.js App Router
│   ├── test-health/         # System Diagnostics page
│   │   ├── page.tsx         # UI with 4 test cards
│   │   └── actions.ts       # Server Actions for tests
│   └── ...
```

## Data Flow

### Request Flow

1. **UI Component** → User interaction triggers a function
2. **Server Action** → Validates input, checks authentication
3. **Service Layer** → Executes business logic
4. **External Services** → Database queries, AI calls, API integrations
5. **Response** → Returns data back through the layers

### Example: Chat Feature

```mermaid
sequenceDiagram
    participant User
    participant ChatUI
    participant ChatAction
    participant ChatService
    participant AISDK
    participant OpenAI
    
    User->>ChatUI: Types message
    ChatUI->>ChatAction: sendMessageAction()
    ChatAction->>ChatAction: Validate input
    ChatAction->>ChatAction: Check auth
    ChatAction->>ChatService: chatService()
    ChatService->>AISDK: streamText()
    AISDK->>OpenAI: API call
    OpenAI-->>AISDK: Stream response
    AISDK-->>ChatService: Stream
    ChatService-->>ChatAction: Result
    ChatAction-->>ChatUI: Response
    ChatUI-->>User: Display message
```

## Package Responsibilities

### `@saas-template/ui`
- Shadcn/UI components
- Tailwind CSS utilities
- Shared UI primitives
- `cn()` utility for class merging

### `@saas-template/database`
- Supabase client creation
- Type-safe database types
- Server and client client factories

### `@saas-template/ai`
- Vercel AI SDK configuration
- Reusable AI tools (web search, database query)
- System prompts
- Model configuration

### `@saas-template/storage`
- Cloudflare R2 / S3 client
- File upload/download logic
- Presigned URL generation

### `@saas-template/email`
- Resend client
- Email templates (React Email)
- Send email utilities

### `@saas-template/config`
- Shared ESLint configurations
- TypeScript base configs
- Tailwind base configuration

## Server Actions Pattern

Server Actions are **thin controllers** that:

✅ **DO:**
- Parse and validate input (Zod)
- Check authentication
- Call service layer functions
- Return responses

❌ **DON'T:**
- Perform database queries directly
- Contain business logic
- Make external API calls
- Handle complex workflows

## Service Layer Pattern

Services contain **all business logic**:

✅ **DO:**
- Database queries
- AI tool calls
- External API integrations
- Complex business workflows
- Data transformations

❌ **DON'T:**
- Handle authentication (delegated to Server Actions)
- Parse user input (delegated to Server Actions)

## Environment Variables

All environment variables are validated at build time using `@t3-oss/env-nextjs`:

- **Server variables**: Database, API keys, secrets
- **Client variables**: Public URLs, public keys
- **Validation**: Zod schemas ensure type safety

## Technology Stack

- **Framework**: Next.js 15 (App Router, Server Actions)
- **Language**: TypeScript (Strict mode)
- **AI**: Vercel AI SDK + OpenAI
- **Database**: Supabase (PostgreSQL)
- **Auth**: Supabase Auth (SSR with Cookies)
- **Storage**: Cloudflare R2 (S3 Compatible)
- **Payments**: Stripe (Checkout & Webhooks)
- **Email**: Resend
- **Analytics**: PostHog
- **Support**: Featurebase
- **Monorepo**: Turborepo
- **Package Manager**: pnpm

## Best Practices

1. **Always use the service layer** for business logic
2. **Keep Server Actions thin** - they're controllers, not services
3. **Validate inputs** with Zod in Server Actions
4. **Type everything** - use TypeScript strictly
5. **Share code through packages** - not direct imports
6. **Keep features self-contained** - minimal cross-feature dependencies
7. **Use shared packages** for common functionality
8. **Follow the data flow** - UI → Action → Service → External

## Getting Started

1. Install dependencies: `pnpm install`
2. Set up environment variables (see `.env.example`)
3. Run development: `pnpm dev`
4. Build: `pnpm build`

## Adding a New Feature

1. Create feature directory: `src/features/new-feature/`
2. Add `types.ts` with TypeScript types
3. Create `services/` for business logic
4. Create `actions.ts` for Server Actions
5. Add `components/` for UI
6. Add `hooks/` if needed

Follow the existing patterns in `features/chat` or `features/billing` as examples.

## System Diagnostics Page

The template includes a **System Diagnostics** page at `/test-health` that serves as an integration testing dashboard for verifying all core services are properly configured.

### Purpose

The diagnostics page provides a "Go/No-Go" gauge for the entire monorepo architecture. It tests:

1. **UI System**: Verifies Tailwind CSS and Shadcn/UI components are loading correctly
2. **Database**: Tests Supabase connection and query execution
3. **AI Service**: Validates OpenAI API integration via Vercel AI SDK
4. **Storage**: Tests Cloudflare R2 file upload functionality

### Architecture

The diagnostics page follows the same architectural patterns as features:

```
app/test-health/
├── page.tsx          # Client component with test UI
└── actions.ts        # Server Actions for each test
```

**Server Actions** (`actions.ts`):
- `testDatabaseConnection()`: Lightweight Supabase query test
- `testAIGeneration()`: Minimal AI generation test
- `testStorageUpload()`: R2 file upload test

Each test returns a typed result:
```typescript
interface TestResult {
  success: boolean;
  message: string;
  latency: number;
}
```

**UI Component** (`page.tsx`):
- Four test cards in a grid layout
- Loading states for async operations
- Success/error badges with color coding
- Overall system status summary

### Usage

1. Start the development server: `pnpm dev`
2. Navigate to: `http://localhost:3000/test-health`
3. Run each test individually or all at once
4. Verify all tests show green badges for a healthy setup

### Integration Points

The diagnostics page demonstrates proper usage of all shared packages:

- `@saas-template/ui`: Button, Card, Badge components
- `@saas-template/database`: `createClient()` for Supabase
- `@saas-template/ai`: `model` and `generateText()` from AI SDK
- `@saas-template/storage`: `createStorageClient()` and `uploadBuffer()`

This makes it an excellent reference implementation for understanding how to integrate the shared packages correctly.

