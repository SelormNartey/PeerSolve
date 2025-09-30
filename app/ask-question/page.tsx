"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Header } from "@/components/header"
import { Badge } from "@/components/ui/badge"
import { Lightbulb, Tag, FileText, Send, X, BookOpen, GraduationCap, Pencil, Brain, Calculator } from "lucide-react"
import { useState } from "react"
import { useRouter } from "next/navigation"

function AnimatedBackground() {
  const icons = [
    { Icon: BookOpen, delay: 0, duration: 20, x: "10%", y: "20%" },
    { Icon: GraduationCap, delay: 2, duration: 25, x: "80%", y: "15%" },
    { Icon: Pencil, delay: 4, duration: 18, x: "15%", y: "70%" },
    { Icon: Brain, delay: 1, duration: 22, x: "85%", y: "60%" },
    { Icon: Calculator, delay: 3, duration: 19, x: "50%", y: "80%" },
    { Icon: Lightbulb, delay: 5, duration: 24, x: "70%", y: "40%" },
    { Icon: BookOpen, delay: 6, duration: 21, x: "30%", y: "50%" },
    { Icon: Pencil, delay: 2.5, duration: 23, x: "90%", y: "85%" },
  ]

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none opacity-20 z-0">
      {icons.map((item, index) => {
        const { Icon, delay, duration, x, y } = item
        return (
          <div
            key={index}
            className="absolute animate-float"
            style={{
              left: x,
              top: y,
              animationDelay: `${delay}s`,
              animationDuration: `${duration}s`,
            }}
          >
            <Icon className="h-12 w-12 text-yellow-500" />
          </div>
        )
      })}
    </div>
  )
}

export default function AskQuestionPage() {
  const router = useRouter()
  const [tags, setTags] = useState<string[]>([])
  const [tagInput, setTagInput] = useState("")

  const addTag = () => {
    if (tagInput.trim() && !tags.includes(tagInput.trim())) {
      setTags([...tags, tagInput.trim()])
      setTagInput("")
    }
  }

  const removeTag = (tagToRemove: string) => {
    setTags(tags.filter((tag) => tag !== tagToRemove))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Here you would typically send the data to your backend
    // For now, we'll just redirect to the student dashboard
    router.push("/dashboard/student")
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-secondary/20 via-accent/10 to-background relative overflow-hidden">
      <AnimatedBackground />

      {/* Decorative blur elements */}
      <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-secondary/20 blur-3xl" />
      <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-accent/20 blur-3xl" />

      <Header />

      <div className="container mx-auto px-4 py-8 max-w-4xl relative z-10">
        {/* Page Header */}
        <div className="mb-8 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-blue-900 to-blue-800 mb-4">
            <Lightbulb className="h-8 w-8 text-yellow-500" />
          </div>
          <h1 className="text-4xl font-bold text-primary mb-2">Ask a Question</h1>
          <p className="text-muted-foreground text-lg">Get help from your peers and lecturers in the community</p>
        </div>

        {/* Tips Card */}
        <Card className="mb-6 border-blue-900/20 bg-gradient-to-br from-blue-900/5 to-yellow-500/5">
          <CardContent className="pt-6">
            <h3 className="font-semibold text-primary mb-3 flex items-center gap-2">
              <Lightbulb className="h-5 w-5 text-yellow-500" />
              Tips for asking a great question
            </h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <span className="text-yellow-500 font-bold">•</span>
                <span>Be specific and clear about what you're asking</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-yellow-500 font-bold">•</span>
                <span>Provide context and any relevant background information</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-yellow-500 font-bold">•</span>
                <span>Use appropriate tags to help others find your question</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-yellow-500 font-bold">•</span>
                <span>Check if your question has already been answered</span>
              </li>
            </ul>
          </CardContent>
        </Card>

        {/* Question Form */}
        <Card className="border-secondary/30 shadow-lg">
          <CardHeader>
            <h2 className="text-2xl font-bold text-primary">Your Question</h2>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Question Title */}
              <div className="space-y-2">
                <Label htmlFor="question-title" className="text-base font-semibold flex items-center gap-2">
                  <FileText className="h-4 w-4 text-blue-900" />
                  Question Title
                </Label>
                <Input
                  id="question-title"
                  placeholder="e.g., How do I solve quadratic equations?"
                  className="text-base border-secondary/30 focus:border-blue-900 focus:ring-blue-900"
                  required
                />
                <p className="text-xs text-muted-foreground">
                  Be specific and imagine you're asking a question to another person
                </p>
              </div>

              {/* Question Details */}
              <div className="space-y-2">
                <Label htmlFor="question-details" className="text-base font-semibold flex items-center gap-2">
                  <FileText className="h-4 w-4 text-blue-900" />
                  Details
                </Label>
                <Textarea
                  id="question-details"
                  placeholder="Provide more context about your question. Include what you've tried, what you're struggling with, and any relevant information..."
                  rows={8}
                  className="text-base border-secondary/30 focus:border-blue-900 focus:ring-blue-900 resize-none"
                  required
                />
                <p className="text-xs text-muted-foreground">
                  Include all the information someone would need to answer your question
                </p>
              </div>

              {/* Tags */}
              <div className="space-y-2">
                <Label htmlFor="tags" className="text-base font-semibold flex items-center gap-2">
                  <Tag className="h-4 w-4 text-blue-900" />
                  Tags
                </Label>
                <div className="flex gap-2">
                  <Input
                    id="tags"
                    placeholder="e.g., Mathematics, Physics, Programming"
                    value={tagInput}
                    onChange={(e) => setTagInput(e.target.value)}
                    onKeyPress={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault()
                        addTag()
                      }
                    }}
                    className="text-base border-secondary/30 focus:border-blue-900 focus:ring-blue-900"
                  />
                  <Button
                    type="button"
                    onClick={addTag}
                    variant="outline"
                    className="border-blue-900 text-blue-900 hover:bg-blue-900 hover:text-yellow-500 bg-transparent"
                  >
                    Add
                  </Button>
                </div>
                {tags.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-3">
                    {tags.map((tag) => (
                      <Badge key={tag} className="bg-blue-900 text-yellow-500 hover:bg-blue-800 pl-3 pr-2 py-1 text-sm">
                        {tag}
                        <button type="button" onClick={() => removeTag(tag)} className="ml-2 hover:text-yellow-400">
                          <X className="h-3 w-3" />
                        </button>
                      </Badge>
                    ))}
                  </div>
                )}
                <p className="text-xs text-muted-foreground">
                  Add up to 5 tags to describe what your question is about
                </p>
              </div>

              {/* Submit Buttons */}
              <div className="flex gap-3 pt-4">
                <Button
                  type="submit"
                  size="lg"
                  className="flex-1 bg-secondary text-secondary-foreground hover:bg-accent hover:text-yellow-500 transition-all duration-200 hover:scale-105"
                >
                  <Send className="h-4 w-4 mr-2" />
                  Post Question
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="lg"
                  onClick={() => router.back()}
                  className="border-secondary hover:bg-secondary/10"
                >
                  Cancel
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>

        {/* Guidelines Card */}
        <Card className="mt-6 border-secondary/20">
          <CardContent className="pt-6">
            <h3 className="font-semibold text-primary mb-3">Community Guidelines</h3>
            <p className="text-sm text-muted-foreground">
              Please be respectful and constructive. Questions that violate our community guidelines may be removed.
              Make sure your question is appropriate for an academic setting and contributes to a positive learning
              environment.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
