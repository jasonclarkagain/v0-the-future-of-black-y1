"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowLeft, Calendar, Heart, Book } from "lucide-react"
import Link from "next/link"

const blogPosts = [
  {
    id: 1,
    title: "Walking in Faith: The Foundation of All Things",
    date: "December 15, 2024",
    excerpt:
      "Faith is the substance of things hoped for, the evidence of things not seen. In our daily walk, we must remember that faith is not merely belief, but active trust in the Lord's perfect plan.",
    content: `Faith is the cornerstone of our relationship with the Almighty. When we examine the scriptures, we find that faith is not passive but requires action, trust, and unwavering commitment to God's word.

    The writer of Hebrews reminds us: "Now faith is the substance of things hoped for, the evidence of things not seen." (Hebrews 11:1 KJV)

    This verse teaches us that faith gives substance to our hopes and provides evidence for what we cannot yet see. In our modern world, filled with uncertainty and challenges, this truth becomes even more precious.

    Consider Abraham, who "went out, not knowing whither he went" (Hebrews 11:8 KJV). His faith was demonstrated through obedience, even when the path was unclear. This is the kind of faith we are called to - one that trusts God's guidance even in uncertainty.

    Let us pray for strengthened faith, that we may walk boldly in the path the Lord has set before us.`,
    scripture: "Now faith is the substance of things hoped for, the evidence of things not seen. - Hebrews 11:1 KJV",
  },
  {
    id: 2,
    title: "The Power of Prayer in Daily Life",
    date: "December 10, 2024",
    excerpt:
      "Prayer is our direct line to the Father, a privilege beyond measure. Through prayer, we find strength, guidance, and peace that surpasses all understanding.",
    content: `Prayer is one of the greatest gifts the Lord has given us. It is through prayer that we commune with our Creator, present our requests, and find the peace that surpasses all understanding.

    The apostle Paul instructs us: "Be careful for nothing; but in every thing by prayer and supplication with thanksgiving let your requests be made known unto God." (Philippians 4:6 KJV)

    This verse teaches us several important principles:
    1. We should not be anxious about anything
    2. We should pray about everything
    3. Our prayers should include thanksgiving
    4. We can make our requests known to God

    When we follow these principles, the promise follows: "And the peace of God, which passeth all understanding, shall keep your hearts and minds through Christ Jesus." (Philippians 4:7 KJV)

    In our busy lives, it's easy to forget the power of prayer. But when we make prayer a priority, we discover that it transforms not only our circumstances but our hearts as well.`,
    scripture:
      "Be careful for nothing; but in every thing by prayer and supplication with thanksgiving let your requests be made known unto God. - Philippians 4:6 KJV",
  },
  {
    id: 3,
    title: "Love: The Greatest Commandment",
    date: "December 5, 2024",
    excerpt:
      "Love is the foundation of our faith and the mark of true discipleship. When we love God with all our heart and our neighbor as ourselves, we fulfill the greatest commandments.",
    content: `Love is the central theme of the Christian faith. When asked about the greatest commandment, Jesus replied with clarity and authority that still guides us today.

    "Jesus said unto him, Thou shalt love the Lord thy God with all thy heart, and with all thy soul, and with all thy mind. This is the first and great commandment. And the second is like unto it, Thou shalt love thy neighbour as thyself." (Matthew 22:37-39 KJV)

    This commandment is both simple and profound. To love God with all our heart, soul, and mind means:
    - Heart: Our emotions and affections belong to God
    - Soul: Our very essence and life are devoted to Him
    - Mind: Our thoughts and intellect are surrendered to His will

    The second commandment flows naturally from the first. When we truly love God, we cannot help but love others, for they too are created in His image.

    John reminds us: "If a man say, I love God, and hateth his brother, he is a liar: for he that loveth not his brother whom he hath seen, how can he love God whom he hath not seen?" (1 John 4:20 KJV)

    Let us examine our hearts and ensure that love - genuine, sacrificial love - is the driving force of our lives.`,
    scripture:
      "Thou shalt love the Lord thy God with all thy heart, and with all thy soul, and with all thy mind. - Matthew 22:37 KJV",
  },
  {
    id: 4,
    title: "Wisdom from Above: Seeking God's Guidance",
    date: "November 28, 2024",
    excerpt:
      "In a world full of confusion and conflicting voices, we need wisdom from above. God promises to give wisdom generously to those who ask in faith.",
    content: `In our complex world, we desperately need wisdom - not the wisdom of this world, which is foolishness to God, but the wisdom that comes from above.

    James writes: "If any of you lack wisdom, let him ask of God, that giveth to all men liberally, and upbraideth not; and it shall be given him." (James 1:5 KJV)

    This is a remarkable promise. God offers to give wisdom liberally - generously, without reservation - to anyone who asks. He doesn't scold us for our lack of wisdom; instead, He graciously provides what we need.

    But notice the condition: "But let him ask in faith, nothing wavering. For he that wavereth is like a wave of the sea driven with the wind and tossed." (James 1:6 KJV)

    True wisdom from God requires:
    1. Recognizing our need for it
    2. Asking God in prayer
    3. Believing that He will provide
    4. Acting on the wisdom He gives

    The wisdom from above is "first pure, then peaceable, gentle, and easy to be intreated, full of mercy and good fruits, without partiality, and without hypocrisy." (James 3:17 KJV)

    Let us seek this heavenly wisdom in all our decisions, trusting that our loving Father will guide us in the way we should go.`,
    scripture:
      "If any of you lack wisdom, let him ask of God, that giveth to all men liberally, and upbraideth not; and it shall be given him. - James 1:5 KJV",
  },
]

export default function FaithPage() {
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
            <h1 className="text-3xl font-bold tracking-wider">FAITH & DEVOTION</h1>
            <p className="text-sm text-gray-300 mt-2">Meditations on the Word of God</p>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto p-8">
        {/* Welcome Message */}
        <div className="border-2 border-dashed border-white p-8 mb-12 text-center">
          <Heart className="w-12 h-12 mx-auto mb-4" />
          <h2 className="text-2xl font-bold mb-4">Welcome, Beloved in Christ</h2>
          <p className="text-gray-300 leading-relaxed max-w-3xl mx-auto">
            "But grow in grace, and in the knowledge of our Lord and Saviour Jesus Christ. To him be glory both now and
            for ever. Amen."
            <span className="block mt-2 text-sm">- 2 Peter 3:18 KJV</span>
          </p>
          <p className="text-sm text-gray-400 mt-4">
            Here you will find reflections on God's Word, encouragement for your spiritual journey, and reminders of His
            unfailing love.
          </p>
        </div>

        {/* Blog Posts */}
        <div className="space-y-8">
          {blogPosts.map((post) => (
            <Card key={post.id} className="bg-black border-2 border-dashed border-white text-white">
              <CardHeader>
                <div className="flex items-center gap-4 mb-2">
                  <Calendar className="w-5 h-5 text-gray-400" />
                  <span className="text-sm text-gray-400">{post.date}</span>
                </div>
                <CardTitle className="text-2xl font-bold mb-2">{post.title}</CardTitle>
                <CardDescription className="text-gray-300 text-base leading-relaxed">{post.excerpt}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="prose prose-invert max-w-none">
                  <div className="text-sm text-gray-300 leading-relaxed whitespace-pre-line mb-6">{post.content}</div>

                  {/* Featured Scripture */}
                  <div className="border-l-4 border-yellow-500 pl-6 py-4 bg-gray-900/50 rounded-r">
                    <Book className="w-5 h-5 text-yellow-500 mb-2" />
                    <p className="text-yellow-200 font-medium italic">"{post.scripture}"</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Scripture of the Day */}
        <div className="border-2 border-dashed border-white p-8 mt-12">
          <h3 className="text-2xl font-bold mb-6 text-center">Scripture Meditation</h3>
          <div className="text-center space-y-4">
            <div className="border-2 border-yellow-500 p-6 bg-yellow-500/10">
              <Book className="w-8 h-8 mx-auto mb-4 text-yellow-500" />
              <p className="text-xl text-yellow-200 font-medium italic mb-4">
                "Trust in the LORD with all thine heart; and lean not unto thine own understanding. In all thy ways
                acknowledge him, and he shall direct thy paths."
              </p>
              <p className="text-sm text-yellow-300">- Proverbs 3:5-6 KJV</p>
            </div>
            <p className="text-gray-300 text-sm max-w-2xl mx-auto">
              Let this verse guide your heart today. When we trust completely in the Lord and acknowledge Him in all our
              ways, He promises to direct our paths. What a beautiful assurance for every believer!
            </p>
          </div>
        </div>

        {/* Prayer Request */}
        <div className="border-2 border-dashed border-white p-8 mt-8 text-center">
          <h3 className="text-xl font-bold mb-4">Prayer & Fellowship</h3>
          <p className="text-gray-300 mb-4">
            "Again I say unto you, That if two of you shall agree on earth as touching any thing that they shall ask, it
            shall be done for them of my Father which is in heaven." - Matthew 18:19 KJV
          </p>
          <p className="text-sm text-gray-400 mb-6">
            If you have a prayer request or would like to fellowship in the Word, please reach out. It is a privilege to
            pray with and for fellow believers.
          </p>
          <Button className="bg-white text-black hover:bg-gray-100 font-bold">Contact for Prayer</Button>
        </div>
      </div>
    </div>
  )
}
