"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowLeft, Brain, Lightbulb, Target, Users, Zap, Eye } from "lucide-react"
import Link from "next/link"

const initiatives = [
  {
    id: 1,
    title: "Unified Vision",
    description: "Bringing together diverse perspectives to create singular, powerful solutions",
    icon: Eye,
    impact: "Cross-industry collaboration",
  },
  {
    id: 2,
    title: "Collective Intelligence",
    description: "Harnessing the power of shared knowledge and collaborative thinking",
    icon: Brain,
    impact: "Enhanced decision making",
  },
  {
    id: 3,
    title: "Innovation Catalyst",
    description: "Accelerating breakthrough ideas through focused collaboration",
    icon: Lightbulb,
    impact: "Faster time to market",
  },
]

export default function OneMindPage() {
  return (
    <div className="min-h-screen bg-black text-white font-mono">
      {/* Header */}
      <div className="border-b-2 border-dashed border-white p-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link href="/" className="flex items-center gap-4 hover:text-gray-300">
            <ArrowLeft className="w-6 h-6" />
            <span className="text-xl font-bold">JEREMIAH ETIANG</span>
          </Link>
          <div className="text-center">
            <img src="/onemind-logo.png" alt="One Mind" className="h-16 mx-auto mb-2" />
            <h1 className="text-3xl font-bold tracking-wider">ONE MIND</h1>
            <p className="text-sm text-gray-300 mt-2">Unity in Purpose, Power in Collaboration</p>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto p-8">
        {/* Vision Statement */}
        <div className="border-2 border-dashed border-white p-8 mb-12 text-center">
          <Brain className="w-16 h-16 mx-auto mb-4 text-purple-400" />
          <h2 className="text-3xl font-bold mb-4">One Mind, Infinite Possibilities</h2>
          <p className="text-gray-300 leading-relaxed max-w-3xl mx-auto text-lg">
            One Mind represents the convergence of brilliant ideas, unified purpose, and collaborative innovation. We
            believe that when great minds come together with a shared vision, extraordinary things happen.
          </p>
        </div>

        {/* Philosophy */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          <div className="border-2 border-dashed border-white p-6">
            <h3 className="text-2xl font-bold mb-4">Our Philosophy</h3>
            <p className="text-gray-300 leading-relaxed mb-4">
              In a world of fragmented thinking and isolated solutions, One Mind stands as a beacon of unified
              intelligence. We bring together the best minds from various disciplines to tackle complex challenges with
              singular focus and purpose.
            </p>
            <p className="text-gray-300 leading-relaxed">
              Our approach transcends traditional boundaries, creating synergies that amplify individual brilliance into
              collective genius.
            </p>
          </div>
          <div className="border-2 border-dashed border-white p-6">
            <h3 className="text-2xl font-bold mb-4">The Power of Unity</h3>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Target className="w-6 h-6 text-green-400" />
                <span className="text-sm">Focused Problem Solving</span>
              </div>
              <div className="flex items-center gap-3">
                <Users className="w-6 h-6 text-blue-400" />
                <span className="text-sm">Collaborative Excellence</span>
              </div>
              <div className="flex items-center gap-3">
                <Zap className="w-6 h-6 text-yellow-400" />
                <span className="text-sm">Accelerated Innovation</span>
              </div>
              <div className="flex items-center gap-3">
                <Eye className="w-6 h-6 text-purple-400" />
                <span className="text-sm">Unified Vision</span>
              </div>
            </div>
          </div>
        </div>

        {/* Key Initiatives */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-8 text-center">Key Initiatives</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {initiatives.map((initiative) => {
              const IconComponent = initiative.icon
              return (
                <Card key={initiative.id} className="bg-black border-2 border-dashed border-white text-white">
                  <CardHeader>
                    <div className="text-center mb-4">
                      <IconComponent className="w-12 h-12 mx-auto mb-3 text-purple-400" />
                      <CardTitle className="text-xl font-bold">{initiative.title}</CardTitle>
                    </div>
                    <CardDescription className="text-gray-300 text-center">{initiative.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="text-center">
                      <span className="text-xs bg-purple-600 text-white px-3 py-1 rounded-full">
                        {initiative.impact}
                      </span>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>

        {/* The One Mind Approach */}
        <div className="border-2 border-dashed border-white p-8 mb-8">
          <h3 className="text-2xl font-bold mb-6 text-center">The One Mind Approach</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h4 className="text-lg font-bold mb-3 text-purple-400">Convergence</h4>
              <p className="text-sm text-gray-300 mb-4">
                We bring together diverse expertise, perspectives, and methodologies to create comprehensive solutions
                that address challenges from multiple angles.
              </p>
              <h4 className="text-lg font-bold mb-3 text-blue-400">Synthesis</h4>
              <p className="text-sm text-gray-300">
                Through careful synthesis of ideas and approaches, we create innovative solutions that are greater than
                the sum of their parts.
              </p>
            </div>
            <div>
              <h4 className="text-lg font-bold mb-3 text-green-400">Implementation</h4>
              <p className="text-sm text-gray-300 mb-4">
                Our unified approach ensures seamless implementation, with all stakeholders aligned on vision, goals,
                and execution strategies.
              </p>
              <h4 className="text-lg font-bold mb-3 text-yellow-400">Evolution</h4>
              <p className="text-sm text-gray-300">
                We continuously evolve our methods and solutions, learning from each collaboration to improve our
                collective intelligence.
              </p>
            </div>
          </div>
        </div>

        {/* Join the Movement */}
        <div className="border-2 border-dashed border-white p-8 text-center">
          <h3 className="text-xl font-bold mb-4">Join the One Mind Movement</h3>
          <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
            Are you ready to be part of something bigger? Join us in creating solutions that matter, innovations that
            last, and collaborations that change the world.
          </p>
          <div className="flex justify-center gap-4">
            <Button className="bg-purple-600 text-white hover:bg-purple-700 font-bold">Collaborate with Us</Button>
            <Button
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-black bg-transparent"
            >
              Learn More
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
