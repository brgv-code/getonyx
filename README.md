# SaaS Template - Production-Grade Boilerplate

> 🚀 **Ready to launch?** Click "Use this template" to create your own repository from this boilerplate.

A production-ready SaaS boilerplate built with Next.js 15, Turborepo, and modern best practices. This template provides everything you need to launch your startup quickly.

**Perfect for:**
- Startups looking to ship fast
- Developers building SaaS products
- Teams needing a scalable foundation
- Projects requiring AI, payments, and modern tooling

## 🚀 Features

- **Next.js 15** with App Router and Server Actions
- **Turborepo** monorepo architecture
- **Feature-Sliced Design** pattern for scalable code organization
- **TypeScript** strict mode
- **Supabase** for database and authentication
- **Vercel AI SDK** with OpenAI integration
- **Stripe** for payments
- **Cloudflare R2** for file storage
- **Resend** for transactional emails
- **PostHog** for analytics
- **Featurebase** for customer support
- **Shadcn/UI** components with Tailwind CSS
- **System Diagnostics** page for integration testing

## 📁 Project Structure

```
saas-template/
├── apps/
│   ├── web/              # Main SaaS application
│   └── marketing/        # Landing page & blog
├── packages/
│   ├── ui/               # Shared UI components
│   ├── database/        # Supabase client
│   ├── ai/              # AI SDK & tools
│   ├── storage/         # R2/S3 storage
│   ├── email/           # Resend integration
│   └── config/          # Shared configs
└── turbo.json
```

## 🏗️ Architecture

This template follows a **Feature-Sliced Design** pattern with a clear separation of concerns:

- **Server Actions** (`actions.ts`): Thin controllers for auth and validation
- **Services** (`services/`): Business logic, DB queries, AI calls
- **Components** (`components/`): UI components
- **Hooks** (`hooks/`): Custom React hooks

See [ARCHITECTURE.md](./ARCHITECTURE.md) for detailed documentation.

## 🚀 Quick Start

### Option 1: Use GitHub Template (Recommended)

1. Click the **"Use this template"** button on GitHub
2. Create your new repository
3. Clone your repository:
   ```bash
   git clone https://github.com/brgv-code/your-repo-name.git
   cd your-repo-name
   ```
4. Follow the [Setup Guide](./SETUP.md)

### Option 2: Clone Directly

```bash
git clone https://github.com/brgv-code/saas-template.git
cd saas-template
```

## 🛠️ Setup

### Prerequisites

- Node.js 18+
- pnpm 8+

### Installation

```bash
# Install dependencies
pnpm install

# Set up environment variables (choose one):
# Option 1: Use dummy values for quick testing
cp env.dummy .env.local

# Option 2: Use empty template and fill in your keys
cp env.local.template .env.local
# Then edit .env.local with your actual API keys
```

### Environment Variables

Required environment variables (see `apps/web/src/env.mjs`):

- `NEXT_PUBLIC_SUPABASE_URL` - Supabase project URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` - Supabase anon key
- `OPENAI_API_KEY` - OpenAI API key
- `STRIPE_SECRET_KEY` - Stripe secret key
- `STRIPE_WEBHOOK_SECRET` - Stripe webhook secret
- `RESEND_API_KEY` - Resend API key

Optional:
- `R2_*` - Cloudflare R2 credentials
- `NEXT_PUBLIC_POSTHOG_*` - PostHog analytics
- `NEXT_PUBLIC_FEATUREBASE_ID` - Featurebase widget

### Development

```bash
# Run all apps in development mode
pnpm dev

# Run specific app
pnpm --filter @saas-template/web dev
pnpm --filter @saas-template/marketing dev
```

### Build

```bash
# Build all apps
pnpm build

# Build specific app
pnpm --filter @saas-template/web build
```

## 📦 Packages

### `@saas-template/ui`
Shared UI components built with Shadcn/UI and Tailwind CSS.

### `@saas-template/database`
Type-safe Supabase client with SSR support.

### `@saas-template/ai`
Vercel AI SDK configuration and reusable AI tools.

### `@saas-template/storage`
Cloudflare R2 / S3 file upload and management.

### `@saas-template/email`
Resend integration with React Email templates.

### `@saas-template/config`
Shared ESLint, TypeScript, and Tailwind configurations.

## 🎯 Usage Examples

### Creating a New Feature

1. Create feature directory: `apps/web/src/features/my-feature/`
2. Add types: `types.ts`
3. Create service: `services/my-service.ts`
4. Create action: `actions.ts`
5. Add components: `components/`

See existing features (`chat`, `billing`) for examples.

### Using AI Tools

```typescript
import { webSearchTool, createDatabaseQueryTool } from "@saas-template/ai";
import { model } from "@saas-template/ai";

const result = await streamText({
  model,
  tools: {
    webSearch: webSearchTool,
    dbQuery: createDatabaseQueryTool(supabase),
  },
});
```

### Server Action Pattern

```typescript
"use server";

export async function myAction(input: MyInput) {
  // 1. Validate
  const parsed = inputSchema.parse(input);
  
  // 2. Auth check
  const user = await getCurrentUser();
  
  // 3. Call service
  return await myService({ userId: user.id, data: parsed });
}
```

## 🔍 System Diagnostics

The template includes a **System Diagnostics** page at `/test-health` that provides integration smoke tests for all core services:

- **UI System Test**: Verifies Tailwind CSS and Shadcn/UI component rendering
- **Database Test**: Tests Supabase connection and query execution
- **AI Service Test**: Validates OpenAI API via Vercel AI SDK
- **Storage Test**: Tests Cloudflare R2 file upload functionality

This page serves as a "Go/No-Go" gauge - all four tests should show green badges when the monorepo is properly configured. Visit `http://localhost:3000/test-health` after starting the dev server.

## 📚 Documentation

- [Architecture Documentation](./ARCHITECTURE.md)
- [Setup Guide](./SETUP.md)
- [Cursor Rules](./.cursorrules)

## 🤝 Contributing

Contributions are welcome! Please see [CONTRIBUTING.md](./CONTRIBUTING.md) for guidelines.

This is a template repository - feel free to fork and customize for your needs!

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](./LICENSE) file for details.

## 🙏 Acknowledgments

Built with:
- [Next.js](https://nextjs.org/)
- [Turborepo](https://turbo.build/)
- [Supabase](https://supabase.com/)
- [Vercel AI SDK](https://sdk.vercel.ai/)
- [Shadcn/UI](https://ui.shadcn.com/)
- And many other amazing open-source projects

---

**Made with ❤️ for the developer community**

