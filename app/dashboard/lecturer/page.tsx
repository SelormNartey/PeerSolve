"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Search, MessageCircle, ThumbsUp, CheckCircle, TrendingUp, MessageSquare, Award } from "lucide-react"
import { Header } from "@/components/header"
import Link from "next/link"

export default function LecturerDashboard() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div className="container mx-auto px-4 py-8">
        <div className="grid gap-8 lg:grid-cols-4">
          {/* Main Content */}
          <div className="lg:col-span-3 space-y-6">
            {/* Page Header */}
            <div>
              <h1 className="text-3xl font-bold text-primary mb-2">Lecturer Dashboard</h1>
              <p className="text-muted-foreground">
                Review frequently asked questions and provide official answers to help your students
              </p>
            </div>

            {/* Search Bar */}
            <Card>
              <CardContent className="pt-6">
                <div className="flex flex-col gap-4 sm:flex-row">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input type="search" placeholder="Search questions..." className="pl-9" />
                  </div>
                  <select className="flex h-10 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                    <option>All Courses</option>
                    <option>Mathematics 101</option>
                    <option>Physics 201</option>
                    <option>Computer Science 301</option>
                  </select>
                  <select className="flex h-10 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                    <option>Most Upvoted</option>
                    <option>Recent</option>
                    <option>Unanswered</option>
                    <option>Needs Review</option>
                  </select>
                </div>
              </CardContent>
            </Card>

            {/* FAQ Section */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-primary">Frequently Asked Questions</h2>
                <Badge variant="secondary" className="bg-secondary/20">
                  Sorted by upvotes
                </Badge>
              </div>

              {/* FAQ Card 1 - With Official Answer */}
              <Card className="border-secondary/50">
                <CardContent className="pt-6">
                  <div className="space-y-4">
                    {/* Question */}
                    <div className="flex gap-4">
                      <div className="flex flex-col items-center gap-2">
                        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-secondary/20">
                          <ThumbsUp className="h-5 w-5 text-secondary-foreground" />
                        </div>
                        <span className="text-xl font-bold text-primary">42</span>
                      </div>
                      <div className="flex-1 space-y-3">
                        <div className="flex items-start justify-between gap-4">
                          <Link href="/question/1">
                            <h3 className="text-lg font-semibold text-primary hover:text-secondary transition-colors">
                              How do I solve quadratic equations using the quadratic formula?
                            </h3>
                          </Link>
                          <Badge className="bg-accent text-accent-foreground shrink-0">
                            <CheckCircle className="h-3 w-3 mr-1" />
                            Official Answer
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          I'm having trouble understanding when to use the quadratic formula versus factoring. Can
                          someone explain the difference?
                        </p>
                        <div className="flex flex-wrap items-center gap-2">
                          <Badge variant="secondary" className="bg-secondary/20 text-secondary-foreground">
                            Mathematics 101
                          </Badge>
                          <Badge variant="secondary" className="bg-accent/20 text-accent-foreground">
                            Algebra
                          </Badge>
                          <span className="text-sm text-muted-foreground ml-auto">
                            Asked by John Smith • 2 hours ago
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Official Answer Preview */}
                    <div className="ml-16 pl-4 border-l-2 border-accent">
                      <div className="flex items-center gap-2 mb-2">
                        <Badge variant="outline" className="border-accent text-accent-foreground">
                          Your Official Answer
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        The quadratic formula is used when factoring is difficult or impossible. Use it when the
                        equation doesn't factor nicely or when you need exact decimal answers...
                      </p>
                      <div className="flex gap-2 mt-3">
                        <Button size="sm" variant="outline">
                          Edit Answer
                        </Button>
                        <Button size="sm" variant="ghost">
                          View Full Thread
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* FAQ Card 2 - Needs Answer */}
              <Card className="hover:border-secondary/50 transition-colors">
                <CardContent className="pt-6">
                  <div className="flex gap-4">
                    <div className="flex flex-col items-center gap-2">
                      <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-secondary/20">
                        <ThumbsUp className="h-5 w-5 text-secondary-foreground" />
                      </div>
                      <span className="text-xl font-bold text-primary">28</span>
                    </div>
                    <div className="flex-1 space-y-3">
                      <div className="flex items-start justify-between gap-4">
                        <Link href="/question/2">
                          <h3 className="text-lg font-semibold text-primary hover:text-secondary transition-colors">
                            What's the difference between var, let, and const in JavaScript?
                          </h3>
                        </Link>
                        <Badge variant="outline" className="border-destructive text-destructive shrink-0">
                          Needs Official Answer
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        I keep seeing these three keywords used for declaring variables. When should I use each one? Are
                        there performance implications?
                      </p>
                      <div className="flex flex-wrap items-center gap-2">
                        <Badge variant="secondary" className="bg-secondary/20 text-secondary-foreground">
                          Computer Science 301
                        </Badge>
                        <Badge variant="secondary" className="bg-accent/20 text-accent-foreground">
                          JavaScript
                        </Badge>
                        <span className="text-sm text-muted-foreground ml-auto">Asked by Emma Davis • 5 hours ago</span>
                      </div>
                      <div className="flex gap-2 mt-3">
                        <Button size="sm" className="bg-secondary text-secondary-foreground hover:bg-secondary/90">
                          <CheckCircle className="h-4 w-4 mr-2" />
                          Provide Official Answer
                        </Button>
                        <Button size="sm" variant="outline">
                          View Question
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* FAQ Card 3 - Multiple Answers */}
              <Card className="hover:border-secondary/50 transition-colors">
                <CardContent className="pt-6">
                  <div className="flex gap-4">
                    <div className="flex flex-col items-center gap-2">
                      <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-secondary/20">
                        <ThumbsUp className="h-5 w-5 text-secondary-foreground" />
                      </div>
                      <span className="text-xl font-bold text-primary">15</span>
                    </div>
                    <div className="flex-1 space-y-3">
                      <Link href="/question/3">
                        <h3 className="text-lg font-semibold text-primary hover:text-secondary transition-colors">
                          How does Newton's Third Law apply to rocket propulsion?
                        </h3>
                      </Link>
                      <p className="text-sm text-muted-foreground">
                        I understand that for every action there's an equal and opposite reaction, but how exactly does
                        this make rockets work in the vacuum of space?
                      </p>
                      <div className="flex flex-wrap items-center gap-2">
                        <Badge variant="secondary" className="bg-secondary/20 text-secondary-foreground">
                          Physics 201
                        </Badge>
                        <Badge variant="secondary" className="bg-accent/20 text-accent-foreground">
                          Mechanics
                        </Badge>
                        <div className="flex items-center gap-4 ml-auto text-sm text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <MessageSquare className="h-4 w-4" />6 answers
                          </span>
                          <span>Asked by Michael Chen • 1 day ago</span>
                        </div>
                      </div>
                      <div className="flex gap-2 mt-3">
                        <Button size="sm" className="bg-secondary text-secondary-foreground hover:bg-secondary/90">
                          <CheckCircle className="h-4 w-4 mr-2" />
                          Mark Official Answer
                        </Button>
                        <Button size="sm" variant="outline">
                          View All Answers
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Lecturer Stats */}
            <Card className="bg-gradient-to-br from-secondary/10 to-accent/5">
              <CardHeader>
                <h3 className="font-semibold text-primary">Your Impact</h3>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Official Answers</span>
                  <span className="text-2xl font-bold text-primary">24</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Students Helped</span>
                  <span className="text-2xl font-bold text-secondary-foreground">156</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Avg. Response Time</span>
                  <span className="text-2xl font-bold text-accent-foreground">2.5h</span>
                </div>
              </CardContent>
            </Card>

            {/* Pending Questions */}
            <Card className="border-destructive/50">
              <CardHeader>
                <h3 className="font-semibold text-destructive flex items-center gap-2">
                  <MessageCircle className="h-4 w-4" />
                  Needs Your Attention
                </h3>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between p-2 hover:bg-muted/50 rounded-lg transition-colors">
                  <span className="text-sm">Unanswered Questions</span>
                  <Badge variant="destructive">8</Badge>
                </div>
                <div className="flex items-center justify-between p-2 hover:bg-muted/50 rounded-lg transition-colors">
                  <span className="text-sm">Flagged for Review</span>
                  <Badge variant="destructive">3</Badge>
                </div>
                <div className="flex items-center justify-between p-2 hover:bg-muted/50 rounded-lg transition-colors">
                  <span className="text-sm">Awaiting Verification</span>
                  <Badge variant="destructive">5</Badge>
                </div>
              </CardContent>
            </Card>

            {/* Course Activity */}
            <Card>
              <CardHeader>
                <h3 className="font-semibold text-primary flex items-center gap-2">
                  <TrendingUp className="h-4 w-4" />
                  Course Activity
                </h3>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Mathematics 101</span>
                    <Badge variant="secondary" className="bg-secondary/20">
                      42
                    </Badge>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div className="h-full bg-secondary" style={{ width: "85%" }} />
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Physics 201</span>
                    <Badge variant="secondary" className="bg-secondary/20">
                      28
                    </Badge>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div className="h-full bg-accent" style={{ width: "60%" }} />
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Computer Science 301</span>
                    <Badge variant="secondary" className="bg-secondary/20">
                      15
                    </Badge>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div className="h-full bg-primary" style={{ width: "35%" }} />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Top Students */}
            <Card>
              <CardHeader>
                <h3 className="font-semibold text-primary flex items-center gap-2">
                  <Award className="h-4 w-4" />
                  Most Active Students
                </h3>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary text-secondary-foreground font-bold text-sm">
                    SJ
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">Sarah Johnson</p>
                    <p className="text-xs text-muted-foreground">24 questions asked</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent/30 text-accent-foreground font-bold text-sm">
                    MC
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">Michael Chen</p>
                    <p className="text-xs text-muted-foreground">18 questions asked</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/20 text-primary font-bold text-sm">
                    ED
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">Emma Davis</p>
                    <p className="text-xs text-muted-foreground">15 questions asked</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
