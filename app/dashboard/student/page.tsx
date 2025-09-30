"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Search, Filter, ThumbsUp, ThumbsDown, MessageCircle, TrendingUp, Clock, Award, Reply } from "lucide-react"
import { Header } from "@/components/header"
import Link from "next/link"

export default function StudentDashboard() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div className="container mx-auto px-4 py-8">
        <div className="grid gap-8 lg:grid-cols-4">
          {/* Main Content */}
          <div className="lg:col-span-3 space-y-6">
            {/* Search and Filter Bar */}
            <Card>
              <CardContent className="pt-6">
                <div className="flex flex-col gap-4 sm:flex-row">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input type="search" placeholder="Search questions..." className="pl-9" />
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="icon">
                      <Filter className="h-4 w-4" />
                    </Button>
                    <select className="flex h-10 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                      <option>All Topics</option>
                      <option>Mathematics</option>
                      <option>Statistics</option>
                      <option>Computer Science</option>
                      <option>Economics</option>
                    </select>
                    <select className="flex h-10 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                      <option>Recent</option>
                      <option>Most Upvoted</option>
                      <option>Unanswered</option>
                    </select>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Questions Feed */}
            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-primary">Recent Questions</h2>

              {/* Question Card 1 */}
              <Card className="hover:border-secondary/50 transition-colors">
                <CardContent className="pt-6">
                  <div className="flex gap-4">
                    {/* Vote Section */}
                    <div className="flex flex-col items-center gap-2">
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <ThumbsUp className="h-4 w-4" />
                      </Button>
                      <span className="text-lg font-bold text-primary">42</span>
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <ThumbsDown className="h-4 w-4" />
                      </Button>
                    </div>

                    {/* Question Content */}
                    <div className="flex-1 space-y-3">
                      <Link href="/question/1" className="block">
                        <h3 className="text-lg font-semibold text-primary hover:text-secondary transition-colors">
                          How do I solve quadratic equations using the quadratic formula?
                        </h3>
                      </Link>
                      <p className="text-sm text-muted-foreground line-clamp-2">
                        I'm having trouble understanding when to use the quadratic formula versus factoring. Can someone
                        explain the difference and when each method is most appropriate?
                      </p>
                      <div className="flex flex-wrap items-center gap-2">
                        <Badge variant="secondary" className="bg-secondary/20 text-secondary-foreground">
                          Mathematics
                        </Badge>
                        <Badge variant="secondary" className="bg-accent/20 text-accent-foreground">
                          Algebra
                        </Badge>
                        <div className="flex items-center gap-4 ml-auto text-sm text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <MessageCircle className="h-4 w-4" />8 answers
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="h-4 w-4" />2 hours ago
                          </span>
                        </div>
                      </div>
                      <div className="pt-2">
                        <Link href="/question/1">
                          <Button className="bg-secondary text-secondary-foreground hover:bg-accent hover:text-yellow-500 transition-colors">
                            <Reply className="h-4 w-4 mr-2" />
                            Answer Question
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Question Card 2 */}
              <Card className="hover:border-secondary/50 transition-colors">
                <CardContent className="pt-6">
                  <div className="flex gap-4">
                    <div className="flex flex-col items-center gap-2">
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <ThumbsUp className="h-4 w-4" />
                      </Button>
                      <span className="text-lg font-bold text-primary">28</span>
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <ThumbsDown className="h-4 w-4" />
                      </Button>
                    </div>
                    <div className="flex-1 space-y-3">
                      <Link href="/question/2" className="block">
                        <h3 className="text-lg font-semibold text-primary hover:text-secondary transition-colors">
                          What's the difference between var, let, and const in JavaScript?
                        </h3>
                      </Link>
                      <p className="text-sm text-muted-foreground line-clamp-2">
                        I keep seeing these three keywords used for declaring variables. When should I use each one? Are
                        there performance implications?
                      </p>
                      <div className="flex flex-wrap items-center gap-2">
                        <Badge variant="secondary" className="bg-secondary/20 text-secondary-foreground">
                          Computer Science
                        </Badge>
                        <Badge variant="secondary" className="bg-accent/20 text-accent-foreground">
                          JavaScript
                        </Badge>
                        <div className="flex items-center gap-4 ml-auto text-sm text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <MessageCircle className="h-4 w-4" />
                            12 answers
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="h-4 w-4" />5 hours ago
                          </span>
                        </div>
                      </div>
                      <div className="pt-2">
                        <Link href="/question/2">
                          <Button className="bg-secondary text-secondary-foreground hover:bg-accent hover:text-yellow-500 transition-colors">
                            <Reply className="h-4 w-4 mr-2" />
                            Answer Question
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Question Card 3 */}
              <Card className="hover:border-secondary/50 transition-colors">
                <CardContent className="pt-6">
                  <div className="flex gap-4">
                    <div className="flex flex-col items-center gap-2">
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <ThumbsUp className="h-4 w-4" />
                      </Button>
                      <span className="text-lg font-bold text-primary">15</span>
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <ThumbsDown className="h-4 w-4" />
                      </Button>
                    </div>
                    <div className="flex-1 space-y-3">
                      <Link href="/question/3" className="block">
                        <h3 className="text-lg font-semibold text-primary hover:text-secondary transition-colors">
                          How is the F-table read in the regression model?
                        </h3>
                      </Link>
                      <p className="text-sm text-muted-foreground line-clamp-2">
                        I understand that for every action for the numerator there is a corresponding reading for the
                        denominator which in turn becomes the df1 and df2
                      </p>
                      <div className="flex flex-wrap items-center gap-2">
                        <Badge variant="secondary" className="bg-secondary/20 text-secondary-foreground">
                          Statistics
                        </Badge>
                        <Badge variant="secondary" className="bg-accent/20 text-accent-foreground">
                          Multivariate Distributions
                        </Badge>
                        <div className="flex items-center gap-4 ml-auto text-sm text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <MessageCircle className="h-4 w-4" />6 answers
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="h-4 w-4" />1 day ago
                          </span>
                        </div>
                      </div>
                      <div className="pt-2">
                        <Link href="/question/3">
                          <Button className="bg-secondary text-secondary-foreground hover:bg-accent hover:text-yellow-500 transition-colors">
                            <Reply className="h-4 w-4 mr-2" />
                            Answer Question
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Stats Card */}
            <Card className="bg-gradient-to-br from-secondary/10 to-accent/5">
              <CardHeader>
                <h3 className="font-semibold text-primary">Your Stats</h3>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Questions Asked</span>
                  <span className="text-2xl font-bold text-primary">12</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Answers Given</span>
                  <span className="text-2xl font-bold text-secondary-foreground">28</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Reputation</span>
                  <span className="text-2xl font-bold text-accent-foreground">342</span>
                </div>
              </CardContent>
            </Card>

            {/* Trending Topics */}
            <Card>
              <CardHeader>
                <h3 className="font-semibold text-primary flex items-center gap-2">
                  <TrendingUp className="h-4 w-4" />
                  Trending Topics
                </h3>
              </CardHeader>
              <CardContent className="space-y-3">
                <Link
                  href="#"
                  className="flex items-center justify-between hover:bg-muted/50 p-2 rounded-lg transition-colors"
                >
                  <span className="text-sm">Mathematics</span>
                  <Badge variant="secondary" className="bg-secondary/20">
                    142
                  </Badge>
                </Link>
                <Link
                  href="#"
                  className="flex items-center justify-between hover:bg-muted/50 p-2 rounded-lg transition-colors"
                >
                  <span className="text-sm">Computer Science</span>
                  <Badge variant="secondary" className="bg-secondary/20">
                    98
                  </Badge>
                </Link>
                <Link
                  href="#"
                  className="flex items-center justify-between hover:bg-muted/50 p-2 rounded-lg transition-colors"
                >
                  <span className="text-sm">Statistics</span>
                  <Badge variant="secondary" className="bg-secondary/20">
                    76
                  </Badge>
                </Link>
                <Link
                  href="#"
                  className="flex items-center justify-between hover:bg-muted/50 p-2 rounded-lg transition-colors"
                >
                  <span className="text-sm">Economics</span>
                  <Badge variant="secondary" className="bg-secondary/20">
                    54
                  </Badge>
                </Link>
              </CardContent>
            </Card>

            {/* Top Contributors */}
            <Card>
              <CardHeader>
                <h3 className="font-semibold text-primary flex items-center gap-2">
                  <Award className="h-4 w-4" />
                  Top Contributors
                </h3>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary text-secondary-foreground font-bold">
                    1
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">Sarah Johnson</p>
                    <p className="text-xs text-muted-foreground">1,245 points</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent/30 text-accent-foreground font-bold">
                    2
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">Yaw Ofori</p>
                    <p className="text-xs text-muted-foreground">987 points</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/20 text-primary font-bold">
                    3
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">Emmanuel Nartey</p>
                    <p className="text-xs text-muted-foreground">856 points</p>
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
