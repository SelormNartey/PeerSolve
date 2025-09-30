import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { MessageCircle, ThumbsUp, Eye, Clock } from "lucide-react"
import Link from "next/link"

const questions = [
  {
    id: 1,
    title: "How do we go about Multivariate expansion with euler's identity?",
    excerpt: "I understand the basics but I'm struggling with negative discriminants...",
    author: "Emmanuel Selorm Nartey",
    avatar: "/placeholder.svg?height=40&width=40",
    tags: ["DCIT", "STAT"],
    answers: 12,
    likes: 24,
    views: 156,
    time: "2 hours ago",
  },
  {
    id: 2,
    title: "What are the main differences between Queues and Stack?",
    excerpt: "I have an exam coming up and need to understand the key distinctions...",
    author: "Alex Johnson",
    avatar: "/placeholder.svg?height=40&width=40",
    tags: ["Data Structures", "Algorithms"],
    answers: 8,
    likes: 18,
    views: 203,
    time: "4 hours ago",
  },
  {
    id: 3,
    title: "Can someone explain the Design principles in HCI?",
    excerpt: "How can i understand them better?",
    author: "Emma Wilson",
    avatar: "/placeholder.svg?height=40&width=40",
    tags: ["HCI", "HCI"],
    answers: 15,
    likes: 31,
    views: 287,
    time: "6 hours ago",
  },
  {
    id: 4,
    title: "How does the fit the regression model of a sample?",
    excerpt: "Looking for a detailed explanation of the light-dependent reactions...",
    author: "Michael Brown",
    avatar: "/placeholder.svg?height=40&width=40",
    tags: ["Statistical Inference", "Statistis"],
    answers: 6,
    likes: 14,
    views: 98,
    time: "8 hours ago",
  },
]

export function QuestionFeed() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-primary">Recent Questions</h2>
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            className="border-secondary bg-secondary/10 text-secondary-foreground hover:bg-secondary/20"
          >
            Latest
          </Button>
          <Button variant="ghost" size="sm">
            Popular
          </Button>
          <Button variant="ghost" size="sm">
            Unanswered
          </Button>
        </div>
      </div>

      <div className="space-y-4">
        {questions.map((question) => (
          <Card key={question.id} className="transition-shadow hover:shadow-md hover:border-secondary/50">
            <CardHeader className="pb-3">
              <div className="flex items-start gap-3">
                <Avatar className="h-10 w-10">
                  <AvatarImage src={question.avatar || "/placeholder.svg"} />
                  <AvatarFallback className="bg-primary/10 text-primary">
                    {question.author
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <span className="font-medium text-foreground">{question.author}</span>
                    <span>•</span>
                    <div className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {question.time}
                    </div>
                  </div>
                  <h3 className="mt-2 text-lg font-semibold leading-tight hover:text-secondary">
                    <Link href={`/question/${question.id}`}>{question.title}</Link>
                  </h3>
                </div>
              </div>
            </CardHeader>

            <CardContent className="pb-3">
              <p className="text-sm text-muted-foreground">{question.excerpt}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {question.tags.map((tag, index) => (
                  <Badge
                    key={`${tag}-${index}`}
                    variant="secondary"
                    className={
                      index % 2 === 0
                        ? "bg-secondary/20 text-secondary-foreground hover:bg-secondary/30"
                        : "bg-accent/20 text-accent-foreground hover:bg-accent/30"
                    }
                  >
                    {tag}
                  </Badge>
                ))}
              </div>
            </CardContent>

            <CardFooter className="flex items-center gap-4 text-sm text-muted-foreground">
              <button className="flex items-center gap-1.5 transition-colors hover:text-secondary-foreground">
                <ThumbsUp className="h-4 w-4" />
                {question.likes}
              </button>
              <Link
                href={`/question/${question.id}`}
                className="flex items-center gap-1.5 transition-colors hover:text-accent-foreground"
              >
                <MessageCircle className="h-4 w-4" />
                {question.answers} answers
              </Link>
              <div className="flex items-center gap-1.5">
                <Eye className="h-4 w-4" />
                {question.views}
              </div>
            </CardFooter>
          </Card>
        ))}
      </div>

      <Button
        variant="outline"
        className="w-full border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent"
      >
        Load More Questions
      </Button>
    </div>
  )
}
