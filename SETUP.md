# Setup Guide

## Quick Start

1. **Install dependencies:**
   ```bash
   pnpm install
   ```

2. **Set up environment variables:**
   ```bash
   # Option 1: Use dummy values for quick testing (won't work with real services)
   cp env.dummy .env.local
   
   # Option 2: Use empty template and fill in your own values
   cp env.local.template .env.local
   
   # Or for the web app specifically:
   cd apps/web
   cp env.dummy .env.local  # For testing
   # OR
   cp env.local.template .env.local  # For real setup
   cd ../..
   ```
   
   **For Testing:** Use `env.dummy` to quickly test the app structure (services won't work but app will start)
   
   **For Real Setup:** Use `env.local.template` and fill in your actual API keys (see Environment Variables section below).

3. **Run development servers:**
   ```bash
   pnpm dev
   ```

   This will start:
   - Web app: http://localhost:3000
   - Marketing site: http://localhost:3001

4. **Verify setup with System Diagnostics:**
   Navigate to `http://localhost:3000/test-health` to run integration tests for all core services.

## Environment Variables

### Required for `apps/web`

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key

# OpenAI
OPENAI_API_KEY=sk-...

# Stripe
STRIPE_SECRET_KEY=sk_...
STRIPE_WEBHOOK_SECRET=whsec_...
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_...

# Email (Resend)
RESEND_API_KEY=re_...

# App URL
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### Optional

```env
# Storage (Cloudflare R2)
R2_ACCOUNT_ID=your-account-id
R2_ACCESS_KEY_ID=your-access-key
R2_SECRET_ACCESS_KEY=your-secret-key
R2_BUCKET_NAME=your-bucket-name
R2_ENDPOINT=https://your-account-id.r2.cloudflarestorage.com

# PostHog Analytics
NEXT_PUBLIC_POSTHOG_KEY=ph_...
NEXT_PUBLIC_POSTHOG_HOST=https://app.posthog.com

# Featurebase Support
NEXT_PUBLIC_FEATUREBASE_ID=your-featurebase-id
```

## Database Setup

1. Create a Supabase project at https://supabase.com
2. Get your project URL and anon key from the project settings
3. Set up your database schema (see Supabase dashboard)
4. Update the `packages/database/src/types.ts` file with your generated types

## Stripe Setup

1. Create a Stripe account at https://stripe.com
2. Get your API keys from the dashboard
3. Set up webhooks pointing to: `https://your-domain.com/api/webhooks/stripe`
4. Add the webhook secret to your environment variables

## System Diagnostics

After setting up your environment variables, verify everything is working by visiting the **System Diagnostics** page:

1. Start the dev server: `pnpm dev`
2. Navigate to: `http://localhost:3000/test-health`
3. Run each test:
   - **UI System**: Toggle the button to verify styling
   - **Database**: Click "Ping DB" to test Supabase connection
   - **AI Service**: Click "Test LLM" to verify OpenAI integration
   - **Storage**: Upload a file to test R2 configuration
4. All tests should show green badges when properly configured

This page serves as a "Go/No-Go" gauge - if all four tests pass, your monorepo is ready for development.

## Next Steps

1. **Verify setup:** Use the System Diagnostics page at `/test-health`
2. **Customize the UI:** Edit components in `packages/ui/src/components/`
3. **Add features:** Create new features in `apps/web/src/features/`
4. **Configure AI tools:** Customize tools in `packages/ai/src/tools/`
5. **Set up storage:** Configure R2 credentials if using file uploads
6. **Deploy:** Use Vercel, Railway, or your preferred platform

## Building for Production

```bash
# Build all apps
pnpm build

# Build specific app
pnpm --filter @saas-template/web build
pnpm --filter @saas-template/marketing build
```

## Troubleshooting

### Environment Variables Not Loading
- Ensure `.env.local` files are in the correct app directories
- Check that variable names match exactly (case-sensitive)
- Restart the dev server after adding new variables

### Type Errors
- Run `pnpm type-check` to see all TypeScript errors
- Ensure all packages are built: `pnpm build`

### Supabase Auth Issues
- Verify your Supabase URL and keys are correct
- Check that redirect URLs are configured in Supabase dashboard
- Ensure middleware is properly set up

### Package Not Found Errors
- Run `pnpm install` to ensure all dependencies are installed
- Check that workspace packages are properly linked

### System Diagnostics Failures
- **Database test fails**: Verify Supabase URL and keys are correct in `.env.local`
- **AI test fails**: Check that `OPENAI_API_KEY` is set and valid
- **Storage test fails**: Ensure all R2 environment variables are configured (optional)
- **UI test fails**: Verify Tailwind CSS is properly configured in `tailwind.config.js`

