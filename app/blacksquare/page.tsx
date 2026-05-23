"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowLeft, Building2, Shield, CreditCard, Users, Zap, Globe } from "lucide-react"
import Link from "next/link"

const products = [
  {
    id: 1,
    name: "OneFund",
    description: "Revolutionary security protocol for financial transactions",
    icon: Shield,
    features: ["Advanced Encryption", "Multi-layer Security", "Real-time Monitoring", "Fraud Prevention"],
    status: "Active",
  },
  {
    id: 2,
    name: "LightPay",
    description: "Inclusive payment system built on OneFund technology",
    icon: CreditCard,
    features: ["Instant Payments", "Low Fees", "Global Reach", "Mobile First"],
    status: "Active",
  },
  {
    id: 3,
    name: "Channel 8 News Platform",
    description: "Next-generation news delivery and content management system",
    icon: Globe,
    features: ["Real-time Updates", "AI-powered Curation", "Multi-platform Distribution", "Analytics Dashboard"],
    status: "Active",
  },
]

export default function BlackSquarePage() {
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
            <img src="/blacksquare-logo.png" alt="BlackSquare Enterprises" className="h-16 mx-auto mb-2" />
            <h1 className="text-3xl font-bold tracking-wider">BLACKSQUARE ENTERPRISES</h1>
            <p className="text-sm text-gray-300 mt-2">Innovation at the Core</p>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto p-8">
        {/* Company Overview */}
        <div className="border-2 border-dashed border-white p-8 mb-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-4">The Heart of Innovation</h2>
              <p className="text-gray-300 leading-relaxed mb-6">
                BlackSquare Enterprises stands at the forefront of technological innovation, creating solutions that
                bridge the gap between complex systems and human needs. Since our inception, we have been dedicated to
                building products that not only solve problems but anticipate future challenges.
              </p>
              <p className="text-gray-300 leading-relaxed">
                Our mission is simple: to create technology that empowers people and businesses to achieve more while
                maintaining the highest standards of security, reliability, and user experience.
              </p>
            </div>
            <div className="border-2 border-dashed border-white p-6">
              <div className="text-center">
                <Building2 className="w-16 h-16 mx-auto mb-4" />
                <h3 className="text-xl font-bold mb-2">Founded</h3>
                <p className="text-2xl font-bold text-green-400">1996</p>
                <p className="text-sm text-gray-400 mt-2">Nearly 30 years of innovation</p>
              </div>
            </div>
          </div>
        </div>

        {/* Products & Services */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-8 text-center">Our Products</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => {
              const IconComponent = product.icon
              return (
                <Card key={product.id} className="bg-black border-2 border-dashed border-white text-white">
                  <CardHeader>
                    <div className="flex items-center gap-3 mb-2">
                      <IconComponent className="w-8 h-8 text-green-400" />
                      <div className="flex-1">
                        <CardTitle className="text-lg font-bold">{product.name}</CardTitle>
                        <span className="text-xs bg-green-600 text-white px-2 py-1 rounded">{product.status}</span>
                      </div>
                    </div>
                    <CardDescription className="text-gray-300">{product.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <h4 className="font-bold mb-2 text-sm">Key Features:</h4>
                    <ul className="space-y-1">
                      {product.features.map((feature, index) => (
                        <li key={index} className="text-sm text-gray-300 flex items-center gap-2">
                          <Zap className="w-3 h-3 text-yellow-400" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>

        {/* Company Values */}
        <div className="border-2 border-dashed border-white p-8 mb-8">
          <h3 className="text-2xl font-bold mb-6 text-center">Our Core Values</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center p-4">
              <Shield className="w-12 h-12 mx-auto mb-3 text-blue-400" />
              <h4 className="font-bold mb-2">Security First</h4>
              <p className="text-sm text-gray-300">
                Every product we build prioritizes security and privacy, ensuring our users can trust our solutions
                completely.
              </p>
            </div>
            <div className="text-center p-4">
              <Users className="w-12 h-12 mx-auto mb-3 text-green-400" />
              <h4 className="font-bold mb-2">User-Centric</h4>
              <p className="text-sm text-gray-300">
                We design with the end user in mind, creating intuitive experiences that solve real-world problems.
              </p>
            </div>
            <div className="text-center p-4">
              <Zap className="w-12 h-12 mx-auto mb-3 text-yellow-400" />
              <h4 className="font-bold mb-2">Innovation</h4>
              <p className="text-sm text-gray-300">
                We constantly push boundaries, exploring new technologies and methodologies to stay ahead of the curve.
              </p>
            </div>
          </div>
        </div>

        {/* Contact Section */}
        <div className="border-2 border-dashed border-white p-8 text-center">
          <h3 className="text-xl font-bold mb-4">Partner with BlackSquare</h3>
          <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
            Ready to transform your business with cutting-edge technology? Let's discuss how BlackSquare Enterprises can
            help you achieve your goals.
          </p>
          <div className="flex justify-center gap-4">
            <Link href="/business">
              <Button className="bg-white text-black hover:bg-gray-100 font-bold">View Services</Button>
            </Link>
            <Button
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-black bg-transparent"
            >
              Contact Us
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
