"use client"

import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Menu, Home, Briefcase, Heart, Users, Building2, Brain, Tv } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"

const mainNavItems = [
  { href: "/", label: "Home", icon: Home },
  { href: "/business", label: "Business", icon: Briefcase },
  { href: "/faith", label: "Faith", icon: Heart },
  { href: "/family", label: "Family", icon: Users },
]

const companyNavItems = [
  { href: "/blacksquare", label: "BlackSquare", icon: Building2 },
  { href: "/onemind", label: "One Mind", icon: Brain },
  { href: "/channel8", label: "Channel 8", icon: Tv },
]

export function Navigation() {
  const pathname = usePathname()

  return (
    <div className="fixed top-4 right-4 z-50">
      <Sheet>
        <SheetTrigger asChild>
          <Button
            variant="outline"
            size="icon"
            className="bg-black border-2 border-dashed border-white text-white hover:bg-white hover:text-black"
          >
            <Menu className="h-4 w-4" />
          </Button>
        </SheetTrigger>
        <SheetContent className="bg-black border-l-2 border-dashed border-white text-white font-mono px-4">
          <SheetHeader>
            <SheetTitle className="text-white font-bold text-xl">JEREMIAH ETIANG</SheetTitle>
            <SheetDescription className="text-gray-300">Architect | Software | Sound | Systems</SheetDescription>
          </SheetHeader>

          <div className="mt-8 space-y-6">
            {/* Main Navigation */}
            <div>
              <h3 className="text-sm font-bold text-gray-400 mb-3 uppercase tracking-wider">Main</h3>
              <nav className="space-y-2">
                {mainNavItems.map((item) => {
                  const IconComponent = item.icon
                  const isActive = pathname === item.href
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`flex items-center gap-3 p-2 rounded border-2 border-dashed transition-colors ${
                        isActive
                          ? "border-white bg-white text-black"
                          : "border-gray-600 text-gray-300 hover:border-white hover:text-white"
                      }`}
                    >
                      <IconComponent className="w-4 h-4" />
                      <span className="text-sm font-medium">{item.label}</span>
                    </Link>
                  )
                })}
              </nav>
            </div>

            {/* Company Navigation */}
            <div>
              <h3 className="text-sm font-bold text-gray-400 mb-3 uppercase tracking-wider">Companies</h3>
              <nav className="space-y-2">
                {companyNavItems.map((item) => {
                  const IconComponent = item.icon
                  const isActive = pathname === item.href
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`flex items-center gap-3 p-2 rounded border-2 border-dashed transition-colors ${
                        isActive
                          ? "border-white bg-white text-black"
                          : "border-gray-600 text-gray-300 hover:border-white hover:text-white"
                      }`}
                    >
                      <IconComponent className="w-4 h-4" />
                      <span className="text-sm font-medium">{item.label}</span>
                    </Link>
                  )
                })}
              </nav>
            </div>

            {/* Contact Info */}
            <div className="border-t-2 border-dashed border-gray-600 pt-6">
              <h3 className="text-sm font-bold text-gray-400 mb-3 uppercase tracking-wider">Contact</h3>
              <div className="space-y-2 text-xs text-gray-300">
                <p>jeremiahettang.com</p>
                <p>info@jeremiahettang.com</p>
                <p>(256) 7550-95-568</p>
              </div>
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  )
}
