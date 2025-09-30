import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Trophy, Target, Zap } from "lucide-react"

export function StatsSection() {
  return (
    <Card className="bg-gradient-to-br from-secondary/10 via-accent/5 to-primary/5">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-primary">
          <Trophy className="h-5 w-5 text-secondary-foreground" />
          Your Progress
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center justify-between rounded-lg bg-card p-4 border border-primary/20">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/20">
              <Target className="h-5 w-5 text-primary" />
            </div>
            <div>
              <div className="text-sm text-muted-foreground">Questions Asked</div>
              <div className="text-2xl font-bold text-primary">23</div>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between rounded-lg bg-card p-4 border border-accent/20">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent/20">
              <Zap className="h-5 w-5 text-accent-foreground" />
            </div>
            <div>
              <div className="text-sm text-muted-foreground">Answers Given</div>
              <div className="text-2xl font-bold text-accent-foreground">47</div>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between rounded-lg bg-card p-4 border border-secondary/20">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary/30">
              <Trophy className="h-5 w-5 text-secondary-foreground" />
            </div>
            <div>
              <div className="text-sm text-muted-foreground">Reputation Points</div>
              <div className="text-2xl font-bold text-secondary-foreground">1,247</div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
