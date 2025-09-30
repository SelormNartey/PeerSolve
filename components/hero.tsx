import { Button } from "@/components/ui/button"
import { Sparkles, Users, Award } from "lucide-react"
import Link from "next/link"

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b bg-gradient-to-br from-secondary/20 via-accent/10 to-background">
      <div className="container mx-auto px-4 py-16 md:py-24">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-accent/20 px-4 py-2 text-sm font-medium text-accent-foreground border border-accent/30">
            <Sparkles className="h-4 w-4" />
            Join 50,000+ students learning together
          </div>

          <h1 className="mb-6 text-balance text-4xl font-bold leading-tight tracking-tight text-primary md:text-6xl">
            Get answers to your questions, fast
          </h1>

          <p className="mb-8 text-pretty text-lg text-muted-foreground md:text-xl">
            Connect with fellow students, share knowledge, and ace your studies. Ask anything, learn everything.
          </p>

          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link href="/login">
              <Button
                size="lg"
                className="w-full sm:w-auto bg-secondary text-secondary-foreground hover:bg-secondary/80 hover:scale-105 transition-all duration-200"
              >
                Ask Your First Question
              </Button>
            </Link>
            <Button
              size="lg"
              variant="outline"
              className="w-full sm:w-auto border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent"
            >
              Browse Questions
            </Button>
          </div>

          <div className="mt-12 grid gap-8 text-center sm:grid-cols-3">
            <div className="flex flex-col items-center gap-2">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/20">
                <Users className="h-6 w-6 text-primary" />
              </div>
              <div className="text-2xl font-bold text-primary">50K+</div>
              <div className="text-sm text-muted-foreground">Active Students</div>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-secondary/30">
                <Sparkles className="h-6 w-6 text-secondary-foreground" />
              </div>
              <div className="text-2xl font-bold text-secondary-foreground">100K+</div>
              <div className="text-sm text-muted-foreground">Questions Answered</div>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-accent/30">
                <Award className="h-6 w-6 text-accent-foreground" />
              </div>
              <div className="text-2xl font-bold text-accent-foreground">95%</div>
              <div className="text-sm text-muted-foreground">Success Rate</div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-secondary/20 blur-3xl" />
      <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-accent/20 blur-3xl" />
    </section>
  )
}
