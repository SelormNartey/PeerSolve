import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { QuestionFeed } from "@/components/question-feed"
import { PopularTopics } from "@/components/popular-topics"
import { StatsSection } from "@/components/stats-section"

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <div className="container mx-auto px-4 py-12">
          <div className="grid gap-8 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <QuestionFeed />
            </div>
            <div className="space-y-6">
              <PopularTopics />
              <StatsSection />
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
