"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowLeft, Camera, Heart, Users, Calendar, ImageIcon } from "lucide-react"
import Link from "next/link"

const familyMoments = [
  {
    id: 1,
    title: "Family Gathering 2024",
    description: "Our annual family reunion filled with laughter, stories, and precious memories.",
    date: "Coming Soon",
    placeholder: true,
  },
  {
    id: 2,
    title: "Sunday Service Together",
    description: "Worshipping together as a family, strengthening our faith and bonds.",
    date: "Coming Soon",
    placeholder: true,
  },
  {
    id: 3,
    title: "Holiday Celebrations",
    description: "Celebrating God's blessings during the holiday season with loved ones.",
    date: "Coming Soon",
    placeholder: true,
  },
  {
    id: 4,
    title: "Everyday Moments",
    description: "The simple, beautiful moments that make up our daily family life.",
    date: "Coming Soon",
    placeholder: true,
  },
  {
    id: 5,
    title: "Special Occasions",
    description: "Birthdays, anniversaries, and milestones celebrated together.",
    date: "Coming Soon",
    placeholder: true,
  },
  {
    id: 6,
    title: "Family Adventures",
    description: "Exploring God's creation together and making memories along the way.",
    date: "Coming Soon",
    placeholder: true,
  },
]

export default function FamilyPage() {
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
            <h1 className="text-3xl font-bold tracking-wider">FAMILY</h1>
            <p className="text-sm text-gray-300 mt-2">Blessed by God's Love</p>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto p-8">
        {/* Welcome Message */}
        <div className="border-2 border-dashed border-white p-8 mb-12 text-center">
          <Heart className="w-12 h-12 mx-auto mb-4" />
          <h2 className="text-2xl font-bold mb-4">Family: God's Greatest Gift</h2>
          <p className="text-gray-300 leading-relaxed max-w-3xl mx-auto">
            "As for me and my house, we will serve the LORD."
            <span className="block mt-2 text-sm">- Joshua 24:15 KJV</span>
          </p>
          <p className="text-sm text-gray-400 mt-4">
            Family is one of God's most precious gifts. Here you'll find glimpses into our family life, the moments that
            matter, and the love that binds us together in Christ.
          </p>
        </div>

        {/* Artist Work in Progress Notice */}
        <div className="border-2 border-dashed border-yellow-500 bg-yellow-500/10 p-8 mb-12 text-center">
          <Camera className="w-16 h-16 mx-auto mb-4 text-yellow-500" />
          <h3 className="text-2xl font-bold mb-4 text-yellow-200">Gallery Coming Soon</h3>
          <p className="text-gray-300 leading-relaxed max-w-2xl mx-auto mb-4">
            Our talented artist is currently working on beautiful family portraits and illustrations that will bring
            this gallery to life. Each piece is being crafted with care and attention to detail.
          </p>
          <p className="text-sm text-yellow-300">
            "Wait on the LORD: be of good courage, and he shall strengthen thine heart: wait, I say, on the LORD." -
            Psalm 27:14 KJV
          </p>
        </div>

        {/* Placeholder Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {familyMoments.map((moment) => (
            <Card key={moment.id} className="bg-black border-2 border-dashed border-white text-white">
              <CardHeader>
                <div className="flex items-center justify-center h-48 border-2 border-dashed border-gray-600 bg-gray-900/30">
                  <div className="text-center">
                    <ImageIcon className="w-12 h-12 mx-auto mb-2 text-gray-500" />
                    <p className="text-sm text-gray-500">Artwork in Progress</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <CardTitle className="text-lg font-bold mb-2">{moment.title}</CardTitle>
                <CardDescription className="text-gray-300 text-sm mb-3">{moment.description}</CardDescription>
                <div className="flex items-center gap-2 text-xs text-gray-400">
                  <Calendar className="w-4 h-4" />
                  <span>{moment.date}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Family Values Section */}
        <div className="border-2 border-dashed border-white p-8 mb-8">
          <h3 className="text-2xl font-bold mb-6 text-center">Our Family Values</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="text-center p-4">
              <Heart className="w-8 h-8 mx-auto mb-3 text-red-400" />
              <h4 className="font-bold mb-2">Love</h4>
              <p className="text-sm text-gray-300">
                "And above all these things put on charity, which is the bond of perfectness." - Colossians 3:14 KJV
              </p>
            </div>
            <div className="text-center p-4">
              <Users className="w-8 h-8 mx-auto mb-3 text-blue-400" />
              <h4 className="font-bold mb-2">Unity</h4>
              <p className="text-sm text-gray-300">
                "Behold, how good and how pleasant it is for brethren to dwell together in unity!" - Psalm 133:1 KJV
              </p>
            </div>
            <div className="text-center p-4">
              <Camera className="w-8 h-8 mx-auto mb-3 text-green-400" />
              <h4 className="font-bold mb-2">Faith</h4>
              <p className="text-sm text-gray-300">
                "Train up a child in the way he should go: and when he is old, he will not depart from it." - Proverbs
                22:6 KJV
              </p>
            </div>
          </div>
        </div>

        {/* Family Scripture */}
        <div className="border-2 border-dashed border-white p-8 text-center">
          <h3 className="text-xl font-bold mb-4">Our Family Scripture</h3>
          <div className="border-2 border-blue-500 p-6 bg-blue-500/10">
            <p className="text-xl text-blue-200 font-medium italic mb-4">
              "But as for me and my house, we will serve the LORD."
            </p>
            <p className="text-sm text-blue-300">- Joshua 24:15 KJV</p>
          </div>
          <p className="text-gray-300 text-sm mt-4 max-w-2xl mx-auto">
            This verse serves as the foundation of our family. No matter what challenges we face or what the world may
            offer, our commitment remains the same - we will serve the Lord together.
          </p>
        </div>

        {/* Contact for Family Updates */}
        <div className="border-2 border-dashed border-white p-8 mt-8 text-center">
          <h3 className="text-xl font-bold mb-4">Stay Connected</h3>
          <p className="text-gray-300 mb-4">
            We'd love to share more about our family journey and hear about yours too. Family is a blessing meant to be
            celebrated together.
          </p>
          <Button className="bg-white text-black hover:bg-gray-100 font-bold">Connect with Our Family</Button>
        </div>
      </div>
    </div>
  )
}
