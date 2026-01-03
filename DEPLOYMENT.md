# Deployment Guide

This guide covers deploying the SaaS Template to various platforms.

## Vercel (Recommended for Next.js)

### Prerequisites
- Vercel account
- GitHub repository connected

### Steps

1. **Push to GitHub**
   ```bash
   git push origin main
   ```

2. **Import to Vercel**
   - Go to [Vercel Dashboard](https://vercel.com/dashboard)
   - Click "Add New Project"
   - Import your GitHub repository
   - Select the `apps/web` directory as the root

3. **Configure Environment Variables**
   - Add all required env vars from `env.example`
   - Vercel will automatically detect Next.js and configure build settings

4. **Deploy**
   - Vercel will automatically deploy on every push to main
   - Set up preview deployments for PRs

### Turborepo Configuration

For monorepo deployments, Vercel automatically detects Turborepo. Make sure:
- Root `package.json` has the correct scripts
- `turbo.json` is configured properly
- Build outputs are in the correct directories

## Railway

1. **Create Railway Project**
   - Connect your GitHub repository
   - Select the `apps/web` directory

2. **Set Environment Variables**
   - Add all required variables in Railway dashboard

3. **Deploy**
   - Railway will auto-deploy on push

## Docker (Self-Hosted)

### Create Dockerfile

```dockerfile
FROM node:18-alpine AS base

# Install pnpm
RUN npm install -g pnpm

FROM base AS deps
WORKDIR /app
COPY package.json pnpm-lock.yaml* ./
COPY apps/web/package.json ./apps/web/
COPY packages/*/package.json ./packages/*/
RUN pnpm install --frozen-lockfile

FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN pnpm build --filter=@saas-template/web

FROM base AS runner
WORKDIR /app
ENV NODE_ENV production
COPY --from=builder /app/apps/web/.next/standalone ./
COPY --from=builder /app/apps/web/.next/static ./apps/web/.next/static
COPY --from=builder /app/apps/web/public ./apps/web/public

EXPOSE 3000
ENV PORT 3000
CMD ["node", "apps/web/server.js"]
```

### Build and Run

```bash
docker build -t saas-template .
docker run -p 3000:3000 --env-file .env.local saas-template
```

## Environment Variables

Make sure to set all required environment variables in your deployment platform:

**Required:**
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `OPENAI_API_KEY`
- `STRIPE_SECRET_KEY`
- `STRIPE_WEBHOOK_SECRET`
- `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`
- `RESEND_API_KEY`

**Optional:**
- `R2_*` (for file storage)
- `NEXT_PUBLIC_POSTHOG_*` (for analytics)
- `NEXT_PUBLIC_FEATUREBASE_ID` (for support)

## Post-Deployment

1. **Update Stripe Webhooks**
   - Point webhook URL to: `https://your-domain.com/api/webhooks/stripe`
   - Update `STRIPE_WEBHOOK_SECRET` in env vars

2. **Update Supabase Redirect URLs**
   - Add your production URL to Supabase auth settings

3. **Test System Diagnostics**
   - Visit `https://your-domain.com/test-health`
   - Verify all services are working

## CI/CD

The template includes a GitHub Actions workflow (`.github/workflows/ci.yml`) that:
- Runs linting
- Type checks
- Builds the project

Enable it in your repository for automated testing.

