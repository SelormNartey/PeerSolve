import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { TrendingUp } from "lucide-react"

const topics = [
  { name: "STAT 334", count: 1234, trend: "+12%" },
  { name: "DCIT 302", count: 987, trend: "+8%" },
  { name: "STAT 224", count: 856, trend: "+15%" },
  { name: "DCIT 208", count: 743, trend: "+5%" },
  { name: "STAT 111", count: 692, trend: "+22%" },
  { name: "DCIT 103", count: 521, trend: "+3%" },
]

export function PopularTopics() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-primary">
          <TrendingUp className="h-5 w-5 text-secondary-foreground" />
          Trending Topics
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {topics.map((topic, index) => (
          <div
            key={topic.name}
            className="flex items-center justify-between rounded-lg p-3 transition-colors hover:bg-secondary/10"
          >
            <div className="flex items-center gap-3">
              <div
                className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold ${
                  index === 0
                    ? "bg-secondary/30 text-secondary-foreground"
                    : index === 1
                      ? "bg-accent/30 text-accent-foreground"
                      : "bg-primary/10 text-primary"
                }`}
              >
                {index + 1}
              </div>
              <div>
                <div className="font-medium">{topic.name}</div>
                <div className="text-xs text-muted-foreground">{topic.count} questions</div>
              </div>
            </div>
            <Badge variant="secondary" className="bg-accent/20 text-accent-foreground hover:bg-accent/30">
              {topic.trend}
            </Badge>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
