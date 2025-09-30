"use client"

import { CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { ThumbsUp, ThumbsDown, CheckCircle, Share2, Bookmark, Flag, Clock, Award } from "lucide-react"
import { Header } from "@/components/header"
import Link from "next/link"
import { useState } from "react"

export default function QuestionDetailPage() {
  const [showAnswerForm, setShowAnswerForm] = useState(false)

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div className="container mx-auto px-4 py-8">
        <div className="grid gap-8 lg:grid-cols-4">
          {/* Main Content */}
          <div className="lg:col-span-3 space-y-6">
            {/* Question Card */}
            <Card>
              <CardContent className="pt-6">
                <div className="flex gap-6">
                  {/* Vote Section */}
                  <div className="flex flex-col items-center gap-3">
                    <Button variant="ghost" size="icon" className="h-10 w-10">
                      <ThumbsUp className="h-5 w-5" />
                    </Button>
                    <span className="text-2xl font-bold text-primary">42</span>
                    <Button variant="ghost" size="icon" className="h-10 w-10">
                      <ThumbsDown className="h-5 w-5" />
                    </Button>
                    <Button variant="ghost" size="icon" className="h-10 w-10 mt-4">
                      <Bookmark className="h-5 w-5" />
                    </Button>
                  </div>

                  {/* Question Content */}
                  <div className="flex-1 space-y-4">
                    <div>
                      <h1 className="text-2xl font-bold text-primary mb-3">
                        How do I solve quadratic equations using the quadratic formula?
                      </h1>
                      <div className="flex flex-wrap items-center gap-2 mb-4">
                        <Badge variant="secondary" className="bg-secondary/20 text-secondary-foreground">
                          Mathematics 101
                        </Badge>
                        <Badge variant="secondary" className="bg-accent/20 text-accent-foreground">
                          Algebra
                        </Badge>
                        <Badge variant="secondary" className="bg-primary/20 text-primary">
                          Quadratic Equations
                        </Badge>
                      </div>
                    </div>

                    <div className="prose prose-sm max-w-none">
                      <p className="text-foreground leading-relaxed">
                        I'm having trouble understanding when to use the quadratic formula versus factoring. Can someone
                        explain the difference and when each method is most appropriate?
                      </p>
                      <p className="text-foreground leading-relaxed mt-4">
                        For example, I have this equation: <strong>x² + 5x + 6 = 0</strong>
                      </p>
                      <p className="text-foreground leading-relaxed mt-4">
                        I know I can factor it to (x + 2)(x + 3) = 0, but when should I use the quadratic formula
                        instead? Are there cases where factoring won't work but the formula will?
                      </p>
                    </div>

                    <div className="flex items-center gap-4 pt-4 border-t">
                      <div className="flex items-center gap-2">
                        <Avatar className="h-8 w-8">
                          <AvatarImage src="/placeholder.svg?height=32&width=32" />
                          <AvatarFallback className="bg-secondary text-secondary-foreground text-xs">SJ</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="text-sm font-medium">Sarah Johnson</p>
                          <p className="text-xs text-muted-foreground">Student • 245 reputation</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-1 text-sm text-muted-foreground ml-auto">
                        <Clock className="h-4 w-4" />
                        Asked 2 hours ago
                      </div>
                      <Button variant="ghost" size="sm">
                        <Share2 className="h-4 w-4 mr-2" />
                        Share
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Flag className="h-4 w-4 mr-2" />
                        Report
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Answers Section */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-primary">8 Answers</h2>
                <select className="flex h-10 rounded-md border border-input bg-background px-3 py-2 text-sm">
                  <option>Most Upvoted</option>
                  <option>Recent</option>
                  <option>Oldest</option>
                </select>
              </div>

              {/* Official Answer */}
              <Card className="border-accent">
                <CardContent className="pt-6">
                  <div className="flex gap-6">
                    {/* Vote Section */}
                    <div className="flex flex-col items-center gap-3">
                      <Button variant="ghost" size="icon" className="h-10 w-10">
                        <ThumbsUp className="h-5 w-5" />
                      </Button>
                      <span className="text-2xl font-bold text-primary">38</span>
                      <Button variant="ghost" size="icon" className="h-10 w-10">
                        <ThumbsDown className="h-5 w-5" />
                      </Button>
                      <Badge className="bg-accent text-accent-foreground mt-4">
                        <CheckCircle className="h-3 w-3 mr-1" />
                        Official
                      </Badge>
                    </div>

                    {/* Answer Content */}
                    <div className="flex-1 space-y-4">
                      <div className="prose prose-sm max-w-none">
                        <p className="text-foreground leading-relaxed">
                          Great question! The quadratic formula and factoring are both valid methods, but they're best
                          used in different situations.
                        </p>
                        <p className="text-foreground leading-relaxed mt-4">
                          <strong>Use factoring when:</strong>
                        </p>
                        <ul className="list-disc list-inside text-foreground space-y-1 mt-2">
                          <li>The equation factors nicely with integer solutions</li>
                          <li>You can quickly identify the factors</li>
                          <li>You want a faster solution for simple equations</li>
                        </ul>
                        <p className="text-foreground leading-relaxed mt-4">
                          <strong>Use the quadratic formula when:</strong>
                        </p>
                        <ul className="list-disc list-inside text-foreground space-y-1 mt-2">
                          <li>The equation doesn't factor nicely</li>
                          <li>You need decimal or irrational solutions</li>
                          <li>You want a guaranteed method that always works</li>
                        </ul>
                        <p className="text-foreground leading-relaxed mt-4">
                          For your example x² + 5x + 6 = 0, factoring is easier. But for something like x² + 5x + 3 = 0,
                          you'd need the quadratic formula since it doesn't factor with integers.
                        </p>
                      </div>

                      <div className="flex items-center gap-4 pt-4 border-t">
                        <div className="flex items-center gap-2">
                          <Avatar className="h-8 w-8">
                            <AvatarImage src="/placeholder.svg?height=32&width=32" />
                            <AvatarFallback className="bg-primary text-primary-foreground text-xs">DS</AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="text-sm font-medium">Dr. Smith</p>
                            <p className="text-xs text-muted-foreground">Lecturer • 2,456 reputation</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-1 text-sm text-muted-foreground ml-auto">
                          <Clock className="h-4 w-4" />
                          Answered 1 hour ago
                        </div>
                      </div>

                      {/* Comments */}
                      <div className="pl-4 border-l-2 border-muted space-y-3 mt-4">
                        <div className="space-y-2">
                          <div className="flex items-start gap-2">
                            <Avatar className="h-6 w-6">
                              <AvatarFallback className="bg-accent/30 text-accent-foreground text-xs">
                                MC
                              </AvatarFallback>
                            </Avatar>
                            <div className="flex-1">
                              <p className="text-sm">
                                <span className="font-medium">Michael Chen</span>{" "}
                                <span className="text-muted-foreground">
                                  This is really helpful! So the quadratic formula is like a universal solution?
                                </span>
                              </p>
                              <p className="text-xs text-muted-foreground mt-1">30 minutes ago</p>
                            </div>
                          </div>
                          <div className="flex items-start gap-2 ml-8">
                            <Avatar className="h-6 w-6">
                              <AvatarFallback className="bg-primary text-primary-foreground text-xs">DS</AvatarFallback>
                            </Avatar>
                            <div className="flex-1">
                              <p className="text-sm">
                                <span className="font-medium">Dr. Smith</span>{" "}
                                <span className="text-muted-foreground">
                                  Exactly! It works for all quadratic equations.
                                </span>
                              </p>
                              <p className="text-xs text-muted-foreground mt-1">25 minutes ago</p>
                            </div>
                          </div>
                        </div>
                        <Button variant="ghost" size="sm" className="text-secondary">
                          Add comment
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Regular Answer */}
              <Card>
                <CardContent className="pt-6">
                  <div className="flex gap-6">
                    <div className="flex flex-col items-center gap-3">
                      <Button variant="ghost" size="icon" className="h-10 w-10">
                        <ThumbsUp className="h-5 w-5" />
                      </Button>
                      <span className="text-2xl font-bold text-primary">15</span>
                      <Button variant="ghost" size="icon" className="h-10 w-10">
                        <ThumbsDown className="h-5 w-5" />
                      </Button>
                    </div>

                    <div className="flex-1 space-y-4">
                      <div className="prose prose-sm max-w-none">
                        <p className="text-foreground leading-relaxed">
                          I always start by trying to factor first because it's usually faster. If I can't find factors
                          within 30 seconds, I switch to the quadratic formula.
                        </p>
                        <p className="text-foreground leading-relaxed mt-4">
                          A good tip: check the discriminant (b² - 4ac) first. If it's a perfect square, the equation
                          probably factors nicely!
                        </p>
                      </div>

                      <div className="flex items-center gap-4 pt-4 border-t">
                        <div className="flex items-center gap-2">
                          <Avatar className="h-8 w-8">
                            <AvatarFallback className="bg-accent/30 text-accent-foreground text-xs">ED</AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="text-sm font-medium">Emma Davis</p>
                            <p className="text-xs text-muted-foreground">Student • 567 reputation</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-1 text-sm text-muted-foreground ml-auto">
                          <Clock className="h-4 w-4" />
                          Answered 45 minutes ago
                        </div>
                      </div>

                      <div className="pl-4 border-l-2 border-muted">
                        <Button variant="ghost" size="sm" className="text-secondary">
                          Add comment
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Answer Form */}
              {!showAnswerForm ? (
                <Button
                  onClick={() => setShowAnswerForm(true)}
                  className="w-full bg-secondary text-secondary-foreground hover:bg-secondary/90"
                  size="lg"
                >
                  Write Your Answer
                </Button>
              ) : (
                <Card>
                  <CardContent className="pt-6">
                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold text-primary">Your Answer</h3>
                      <Textarea
                        placeholder="Share your knowledge and help others learn..."
                        rows={8}
                        className="resize-none"
                      />
                      <div className="flex gap-3">
                        <Button className="bg-primary text-primary-foreground hover:bg-primary/90">Post Answer</Button>
                        <Button variant="outline" onClick={() => setShowAnswerForm(false)}>
                          Cancel
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Question Stats */}
            <Card>
              <CardHeader className="pb-3">
                <h3 className="font-semibold text-primary text-sm">Question Stats</h3>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Asked</span>
                  <span className="font-medium">2 hours ago</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Viewed</span>
                  <span className="font-medium">342 times</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Active</span>
                  <span className="font-medium">25 minutes ago</span>
                </div>
              </CardContent>
            </Card>

            {/* Related Questions */}
            <Card>
              <CardHeader className="pb-3">
                <h3 className="font-semibold text-primary text-sm">Related Questions</h3>
              </CardHeader>
              <CardContent className="space-y-3">
                <Link href="#" className="block p-2 hover:bg-muted/50 rounded-lg transition-colors">
                  <p className="text-sm text-secondary hover:underline">
                    What is the discriminant in quadratic equations?
                  </p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs text-muted-foreground">12 answers</span>
                    <span className="text-xs text-accent-foreground">✓ Solved</span>
                  </div>
                </Link>
                <Link href="#" className="block p-2 hover:bg-muted/50 rounded-lg transition-colors">
                  <p className="text-sm text-secondary hover:underline">How to complete the square?</p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs text-muted-foreground">8 answers</span>
                    <span className="text-xs text-accent-foreground">✓ Solved</span>
                  </div>
                </Link>
                <Link href="#" className="block p-2 hover:bg-muted/50 rounded-lg transition-colors">
                  <p className="text-sm text-secondary hover:underline">
                    When does a quadratic have no real solutions?
                  </p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs text-muted-foreground">15 answers</span>
                    <span className="text-xs text-accent-foreground">✓ Solved</span>
                  </div>
                </Link>
              </CardContent>
            </Card>

            {/* Top Contributors */}
            <Card>
              <CardHeader className="pb-3">
                <h3 className="font-semibold text-primary text-sm flex items-center gap-2">
                  <Award className="h-4 w-4" />
                  Top Contributors
                </h3>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-2">
                  <Avatar className="h-8 w-8">
                    <AvatarFallback className="bg-secondary text-secondary-foreground text-xs">DS</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <p className="text-sm font-medium">Dr. Smith</p>
                    <p className="text-xs text-muted-foreground">2,456 points</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Avatar className="h-8 w-8">
                    <AvatarFallback className="bg-accent/30 text-accent-foreground text-xs">ED</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <p className="text-sm font-medium">Emma Davis</p>
                    <p className="text-xs text-muted-foreground">567 points</p>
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
