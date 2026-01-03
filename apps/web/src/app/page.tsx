import { Button } from "@saas-template/ui";
import Link from "next/link";
import { Github } from "lucide-react";

// GitHub URL is optional - access directly via process.env to avoid triggering full env validation
// This allows the page to load even if other required env vars are missing during setup
// The required env vars will still be validated when they're actually used (in server actions, etc.)
// Update this default URL to your repository when using this template
const GITHUB_REPO_URL = process.env.NEXT_PUBLIC_GITHUB_REPO_URL || "https://github.com/brgv-code/saas-template";

export default function HomePage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <div className="z-10 max-w-5xl w-full items-center justify-between font-mono text-sm">
        <h1 className="text-4xl font-bold mb-8">Welcome to SaaS Template</h1>
        <p className="mb-4">
          This is a production-grade SaaS boilerplate built with Next.js 15,
          Turborepo, and Feature-Sliced Design.
        </p>
        <div className="flex gap-4 flex-wrap">
          <Button asChild>
            <Link href="/test-health">Get Started</Link>
          </Button>
          <Button variant="outline" asChild>
            <Link href="/test-health">System Diagnostics</Link>
          </Button>
          <Button variant="outline" asChild>
            <a
              href={GITHUB_REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2"
            >
              <Github className="h-4 w-4" />
              Fork on GitHub
            </a>
          </Button>
        </div>
      </div>
    </main>
  );
}

