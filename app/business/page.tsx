"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { ArrowLeft, ExternalLink } from "lucide-react"
import Link from "next/link"
import { useState } from "react"

const services = [
  {
    id: 1,
    title: "Software Architecture",
    price: "$2,500 - $15,000",
    description: "Complete system design and architecture planning for enterprise applications.",
    details:
      "Comprehensive software architecture services including system design, technology stack selection, scalability planning, and technical documentation. Perfect for startups and enterprises looking to build robust, maintainable systems.",
    deliverables: [
      "System Architecture Document",
      "Technology Stack Recommendations",
      "Scalability Plan",
      "Security Assessment",
      "Implementation Roadmap",
    ],
  },
  {
    id: 2,
    title: "Sound System Design",
    price: "$1,200 - $8,000",
    description: "Professional audio system design for venues, studios, and events.",
    details:
      "Custom sound system design and installation for various environments. From small venues to large concert halls, we provide acoustic analysis, equipment selection, and installation supervision.",
    deliverables: [
      "Acoustic Analysis Report",
      "Equipment Specifications",
      "Installation Plan",
      "Calibration Service",
      "Training Documentation",
    ],
  },
  {
    id: 3,
    title: "Systems Integration",
    price: "$3,000 - $25,000",
    description: "Integration of complex systems across multiple platforms and technologies.",
    details:
      "Seamless integration of disparate systems, APIs, databases, and third-party services. Specializing in enterprise-level integrations that require high reliability and performance.",
    deliverables: [
      "Integration Architecture",
      "API Documentation",
      "Testing Framework",
      "Monitoring Setup",
      "Maintenance Plan",
    ],
  },
  {
    id: 4,
    title: "Technical Consulting",
    price: "$150 - $300/hour",
    description: "Expert technical consultation for complex technology challenges.",
    details:
      "One-on-one technical consulting sessions to solve specific challenges, review existing systems, or provide strategic technology guidance for your business.",
    deliverables: [
      "Consultation Report",
      "Recommendations Document",
      "Action Plan",
      "Follow-up Support",
      "Resource List",
    ],
  },
  {
    id: 5,
    title: "LightPay Integration",
    price: "$500 - $2,000",
    description: "Integration of LightPay payment system into your applications.",
    details:
      "Complete integration of our proprietary LightPay payment system, providing secure, fast, and reliable payment processing for your business applications.",
    deliverables: [
      "Payment Gateway Setup",
      "Security Configuration",
      "Testing Suite",
      "Documentation",
      "Support Package",
    ],
  },
  {
    id: 6,
    title: "Custom Development",
    price: "Quote on Request",
    description: "Bespoke software development tailored to your specific needs.",
    details:
      "Full-stack custom development services for unique business requirements. From web applications to mobile apps and enterprise systems.",
    deliverables: ["Custom Application", "Source Code", "Documentation", "Testing Suite", "Deployment Guide"],
  },
]

export default function BusinessPage() {
  const [selectedService, setSelectedService] = useState<(typeof services)[0] | null>(null)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    service: "",
    budget: "",
    timeline: "",
    description: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log("Service request submitted:", formData)
    alert("Thank you for your service request. We'll get back to you within 24 hours.")
    setFormData({
      name: "",
      email: "",
      company: "",
      service: "",
      budget: "",
      timeline: "",
      description: "",
    })
  }

  return (
    <div className="min-h-screen bg-black text-white font-mono">
      {/* Header */}
      <div className="border-b-2 border-dashed border-white p-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link href="/" className="flex items-center gap-4 hover:text-gray-300">
            <ArrowLeft className="w-6 h-6" />
            <span className="text-xl font-bold">JEREMIAH ETIANG</span>
          </Link>
          <h1 className="text-3xl font-bold tracking-wider">BUSINESS SERVICES</h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-8">
        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {services.map((service) => (
            <Card key={service.id} className="bg-black border-2 border-dashed border-white text-white">
              <CardHeader>
                <CardTitle className="text-xl font-bold">{service.title}</CardTitle>
                <CardDescription className="text-green-400 font-bold text-lg">{service.price}</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-300 mb-4">{service.description}</p>
                <div className="flex gap-2">
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button
                        variant="outline"
                        size="sm"
                        className="bg-white text-black border-white hover:bg-gray-100"
                        onClick={() => setSelectedService(service)}
                      >
                        Learn More
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="bg-black border-2 border-white text-white max-w-2xl">
                      <DialogHeader>
                        <DialogTitle className="text-2xl font-bold">{service.title}</DialogTitle>
                        <DialogDescription className="text-green-400 font-bold text-xl">
                          {service.price}
                        </DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4">
                        <p className="text-gray-300">{service.details}</p>
                        <div>
                          <h4 className="font-bold mb-2">Deliverables:</h4>
                          <ul className="list-disc list-inside space-y-1 text-sm text-gray-300">
                            {service.deliverables.map((item, index) => (
                              <li key={index}>{item}</li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </DialogContent>
                  </Dialog>
                  <Button
                    variant="outline"
                    size="sm"
                    className="bg-green-600 text-white border-green-600 hover:bg-green-700"
                    onClick={() => setFormData({ ...formData, service: service.title })}
                  >
                    Request Service
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Service Request Form */}
        <div className="border-2 border-dashed border-white p-8">
          <h2 className="text-2xl font-bold mb-6 text-center">REQUEST A SERVICE</h2>
          <form onSubmit={handleSubmit} className="max-w-2xl mx-auto space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="name" className="text-white">
                  Full Name *
                </Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="bg-black border-white text-white"
                  required
                />
              </div>
              <div>
                <Label htmlFor="email" className="text-white">
                  Email *
                </Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="bg-black border-white text-white"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="company" className="text-white">
                  Company
                </Label>
                <Input
                  id="company"
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  className="bg-black border-white text-white"
                />
              </div>
              <div>
                <Label htmlFor="service" className="text-white">
                  Service Interested In *
                </Label>
                <Input
                  id="service"
                  value={formData.service}
                  onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                  className="bg-black border-white text-white"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="budget" className="text-white">
                  Budget Range
                </Label>
                <Input
                  id="budget"
                  value={formData.budget}
                  onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                  className="bg-black border-white text-white"
                  placeholder="e.g., $5,000 - $10,000"
                />
              </div>
              <div>
                <Label htmlFor="timeline" className="text-white">
                  Timeline
                </Label>
                <Input
                  id="timeline"
                  value={formData.timeline}
                  onChange={(e) => setFormData({ ...formData, timeline: e.target.value })}
                  className="bg-black border-white text-white"
                  placeholder="e.g., 2-3 months"
                />
              </div>
            </div>

            <div>
              <Label htmlFor="description" className="text-white">
                Project Description *
              </Label>
              <Textarea
                id="description"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="bg-black border-white text-white min-h-32"
                placeholder="Please describe your project requirements, goals, and any specific needs..."
                required
              />
            </div>

            <Button type="submit" className="w-full bg-white text-black hover:bg-gray-100 font-bold py-3">
              SUBMIT REQUEST
            </Button>
          </form>
        </div>

        {/* Company Links */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          <Link
            href="/blacksquare"
            className="border-2 border-dashed border-white p-6 hover:bg-white hover:text-black transition-colors group"
          >
            <div className="text-center">
              <img src="/blacksquare-logo.png" alt="BlackSquare Enterprises" className="w-32 h-auto mx-auto mb-4" />
              <p className="text-sm group-hover:text-black">Visit BlackSquare Enterprises</p>
              <ExternalLink className="w-4 h-4 mx-auto mt-2" />
            </div>
          </Link>

          <Link
            href="/onemind"
            className="border-2 border-dashed border-white p-6 hover:bg-white hover:text-black transition-colors group"
          >
            <div className="text-center">
              <img src="/onemind-logo.png" alt="One Mind" className="w-32 h-auto mx-auto mb-4" />
              <p className="text-sm group-hover:text-black">Explore One Mind</p>
              <ExternalLink className="w-4 h-4 mx-auto mt-2" />
            </div>
          </Link>

          <Link
            href="/channel8"
            className="border-2 border-dashed border-white p-6 hover:bg-white hover:text-black transition-colors group"
          >
            <div className="text-center">
              <img src="/channel8-logo.png" alt="Channel 8 News" className="w-32 h-auto mx-auto mb-4" />
              <p className="text-sm group-hover:text-black">Watch Channel 8 News</p>
              <ExternalLink className="w-4 h-4 mx-auto mt-2" />
            </div>
          </Link>
        </div>
      </div>
    </div>
  )
}
