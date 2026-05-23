"use client"

import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowLeft, Tv, Globe, Zap, Eye, Clock, Users, TrendingUp } from "lucide-react"
import Link from "next/link"

const newsCategories = [
  {
    id: 1,
    title: "Technology & Innovation",
    description: "Cutting-edge developments shaping our digital future",
    icon: Zap,
    color: "text-blue-400",
  },
  {
    id: 2,
    title: "Global Perspectives",
    description: "International news and cross-cultural insights",
    icon: Globe,
    color: "text-green-400",
  },
  {
    id: 3,
    title: "Future Trends",
    description: "Emerging patterns and their implications for tomorrow",
    icon: TrendingUp,
    color: "text-purple-400",
  },
  {
    id: 4,
    title: "Human Stories",
    description: "Personal narratives that inspire and connect us all",
    icon: Users,
    color: "text-yellow-400",
  },
]

const features = [
  {
    title: "Real-Time Updates",
    description: "Stay informed with instant news delivery as events unfold",
    icon: Clock,
  },
  {
    title: "Ethereal Insights",
    description: "Deep analysis that goes beyond surface-level reporting",
    icon: Eye,
  },
  {
    title: "Global Reach",
    description: "News and perspectives from every corner of the world",
    icon: Globe,
  },
  {
    title: "Future Focus",
    description: "Understanding today's events in the context of tomorrow's world",
    icon: TrendingUp,
  },
]

export default function Channel8Page() {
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
            <img src="/channel8-logo.png" alt="Channel 8 News" className="h-16 mx-auto mb-2" />
            <h1 className="text-3xl font-bold tracking-wider">CHANNEL 8 NEWS</h1>
            <p className="text-sm text-gray-300 mt-2">A Stage for the Future</p>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto p-8">
        {/* Mission Statement */}
        <div className="border-2 border-dashed border-white p-8 mb-12 text-center">
          <Tv className="w-16 h-16 mx-auto mb-4 text-red-400" />
          <h2 className="text-3xl font-bold mb-4">Ethereal Insights into Tomorrow</h2>
          <p className="text-gray-300 leading-relaxed max-w-3xl mx-auto text-lg">
            Channel 8 News is more than a news platform - it's a stage for the future. We provide ethereal insights into
            the things shaping the world today, helping you understand not just what's happening, but what it means for
            tomorrow.
          </p>
        </div>

        {/* What Makes Us Different */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          <div className="border-2 border-dashed border-white p-6">
            <h3 className="text-2xl font-bold mb-4">Beyond Traditional News</h3>
            <p className="text-gray-300 leading-relaxed mb-4">
              While others report what happened, we explore what it means. Our approach combines traditional journalism
              with forward-thinking analysis, providing context that helps you navigate an increasingly complex world.
            </p>
            <p className="text-gray-300 leading-relaxed">
              We don't just inform - we illuminate the connections between today's events and tomorrow's possibilities.
            </p>
          </div>
          <div className="border-2 border-dashed border-white p-6">
            <h3 className="text-2xl font-bold mb-4">Our Promise</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <Eye className="w-5 h-5 text-blue-400" />
                <span className="text-sm">Deeper understanding beyond headlines</span>
              </div>
              <div className="flex items-center gap-3">
                <Globe className="w-5 h-5 text-green-400" />
                <span className="text-sm">Global perspective on local events</span>
              </div>
              <div className="flex items-center gap-3">
                <TrendingUp className="w-5 h-5 text-purple-400" />
                <span className="text-sm">Future-focused analysis</span>
              </div>
              <div className="flex items-center gap-3">
                <Zap className="w-5 h-5 text-yellow-400" />
                <span className="text-sm">Real-time insights as events unfold</span>
              </div>
            </div>
          </div>
        </div>

        {/* News Categories */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-8 text-center">Our Coverage Areas</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {newsCategories.map((category) => {
              const IconComponent = category.icon
              return (
                <Card key={category.id} className="bg-black border-2 border-dashed border-white text-white">
                  <CardHeader>
                    <div className="flex items-center gap-3 mb-2">
                      <IconComponent className={`w-8 h-8 ${category.color}`} />
                      <CardTitle className="text-lg font-bold">{category.title}</CardTitle>
                    </div>
                    <CardDescription className="text-gray-300">{category.description}</CardDescription>
                  </CardHeader>
                </Card>
              )
            })}
          </div>
        </div>

        {/* Platform Features */}
        <div className="border-2 border-dashed border-white p-8 mb-8">
          <h3 className="text-2xl font-bold mb-6 text-center">Platform Features</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => {
              const IconComponent = feature.icon
              return (
                <div key={index} className="text-center p-4">
                  <IconComponent className="w-10 h-10 mx-auto mb-3 text-red-400" />
                  <h4 className="font-bold mb-2">{feature.title}</h4>
                  <p className="text-sm text-gray-300">{feature.description}</p>
                </div>
              )
            })}
          </div>
        </div>

        {/* Coming Soon */}
        <div className="border-2 border-dashed border-red-500 bg-red-500/10 p-8 mb-8 text-center">
          <Tv className="w-16 h-16 mx-auto mb-4 text-red-400" />
          <h3 className="text-2xl font-bold mb-4 text-red-200">Launch Coming Soon</h3>
          <p className="text-gray-300 leading-relaxed max-w-2xl mx-auto mb-4">
            Channel 8 News is currently in development, with our team working to create the most advanced news platform
            ever built. We're not just building another news site - we're crafting the future of information delivery.
          </p>
          <p className="text-sm text-red-300">"The future belongs to those who prepare for it today."</p>
        </div>

        {/* Stay Updated */}
        <div className="border-2 border-dashed border-white p-8 text-center">
          <h3 className="text-xl font-bold mb-4">Be the First to Know</h3>
          <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
            Want to be notified when Channel 8 News launches? Join our early access list and be among the first to
            experience the future of news.
          </p>
          <div className="flex justify-center gap-4">
            <Button className="bg-red-600 text-white hover:bg-red-700 font-bold">Join Early Access</Button>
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
