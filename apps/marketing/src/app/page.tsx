import { Button } from "@saas-template/ui";
import Link from "next/link";

export default function LandingPage() {
  return (
    <main className="flex min-h-screen flex-col">
      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center min-h-screen px-4">
        <div className="max-w-4xl text-center">
          <h1 className="text-6xl font-bold mb-6">
            Build Your SaaS Faster
          </h1>
          <p className="text-xl text-muted-foreground mb-8">
            A production-grade boilerplate with everything you need to launch
            your startup.
          </p>
          <div className="flex gap-4 justify-center">
            <Button asChild size="lg">
              <Link href="https://app.example.com">Get Started</Link>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <Link href="#features">Learn More</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12">Features</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-6 border rounded-lg">
              <h3 className="text-xl font-semibold mb-4">Next.js 15</h3>
              <p className="text-muted-foreground">
                Built with the latest Next.js features including App Router and
                Server Actions.
              </p>
            </div>
            <div className="p-6 border rounded-lg">
              <h3 className="text-xl font-semibold mb-4">Monorepo</h3>
              <p className="text-muted-foreground">
                Turborepo-powered monorepo for scalable architecture and code
                sharing.
              </p>
            </div>
            <div className="p-6 border rounded-lg">
              <h3 className="text-xl font-semibold mb-4">AI Ready</h3>
              <p className="text-muted-foreground">
                Integrated Vercel AI SDK with tools for building AI-powered
                features.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

