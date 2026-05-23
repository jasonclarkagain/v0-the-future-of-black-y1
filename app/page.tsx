import { Button } from "@/components/ui/button"
import { Facebook, Instagram, Twitter, QrCode } from "lucide-react"
import Link from "next/link"

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white font-mono">
      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 p-8 max-w-7xl mx-auto">
        {/* Left Column - Profile */}
        <div className="space-y-6">
          <div>
            <h1 className="text-4xl font-bold mb-2 tracking-wider">JEREMIAH ETIANG</h1>
            <p className="text-xl mb-1">Architect</p>
            <p className="text-sm text-gray-300">Software | Sound | Systems</p>
            <p className="mt-4 text-lg">Since 1996</p>
          </div>

          {/* Portrait */}
          <div className="my-8">
            <img
              src="/jeremiah-portrait.png"
              alt="Jeremiah Etiang Portrait"
              className="w-full max-w-sm mx-auto lg:mx-0"
            />
          </div>

          {/* Action Buttons */}
          <div className="flex gap-4">
            <Button variant="outline" className="bg-white text-black border-white hover:bg-gray-100">
              Connect
            </Button>
            <Button variant="outline" className="bg-white text-black border-white hover:bg-gray-100">
              Follow
            </Button>
          </div>
        </div>

        {/* Center Column - Message & Contact */}
        <div className="space-y-8">
          {/* Message Box */}
          <div className="border-2 border-dashed border-white p-6">
            <div className="flex justify-center gap-4 mb-6">
              <Facebook className="w-6 h-6" />
              <Instagram className="w-6 h-6" />
              <Twitter className="w-6 h-6" />
            </div>

            <div className="text-center space-y-4">
              <p className="font-bold">Dearest friend,</p>
              <p className="text-sm leading-relaxed">
                {"it is such an honour to have you here. Connect with me and let's have a deep conversation, or exchange wisdom over a business idea, and if it is thy faith that hath drawn thee here, follow and stay ahead with the truth. \nFeel at home"}
              </p>

              <div className="flex justify-center gap-4 mt-6">
                <Link href="/business">
                  <Button variant="outline" size="sm" className="bg-white text-black border-white hover:bg-gray-100">
                    Business
                  </Button>
                </Link>
                <Link href="/faith">
                  <Button variant="outline" size="sm" className="bg-white text-black border-white hover:bg-gray-100">
                    Faith
                  </Button>
                </Link>
                <Link href="/family">
                  <Button variant="outline" size="sm" className="bg-white text-black border-white hover:bg-gray-100">
                    Family
                  </Button>
                </Link>
              </div>
            </div>
          </div>

          {/* Contact Section */}
          <div className="border-2 border-dashed border-white p-6">
            <h3 className="text-2xl font-bold mb-4">Contact</h3>
            <div className="space-y-2 text-sm">
              <p>
                <span className="font-bold">Www: </span> jeremiahettang.com
              </p>
              <p>
                <span className="font-bold">Email:</span> info@jeremiahettang.com
              </p>
              <p>
                <span className="font-bold">Tel:</span> (256) 7550-95-568
              </p>
            </div>

            <div className="mt-6">
              <h3 className="text-xl font-bold mb-4">Pay</h3>
              <p className="text-sm mb-4">Pay me with LightPay</p>

              <div className="flex items-center gap-4">
                <div className="bg-white text-black p-2 text-xs font-bold">LightPay</div>
                <QrCode className="w-8 h-8" />
              </div>
            </div>
          </div>
        </div>

        {/* Right Column - Business Info */}
        <div className="space-y-8">
          {/* BlackSquare Enterprises */}
          <Link href="/blacksquare" className="block">
            <div className="border-2 border-dashed border-white p-6 hover:bg-white hover:text-black transition-colors cursor-pointer">
              <div className="bg-white text-black p-4 mb-4">
                <h3 className="text-xl font-bold">BLACKSQUARE</h3>
                <p className="text-sm">ENTERPRISES</p>
              </div>
            </div>
          </Link>

          {/* Channel 8 News */}
          <Link href="/channel8" className="block">
            <div className="border-2 border-dashed border-white p-6 hover:bg-white hover:text-black transition-colors cursor-pointer">
              <div className="bg-gray-100 text-black p-4 mb-4">
                <div className="text-center">
                  <div className="text-xs mb-2">≡ ≡ 1 ≡ ≡</div>
                  <h3 className="text-3xl font-bold">MIND</h3>
                  <h4 className="text-xl font-bold mt-4">CHANNEL</h4>
                  <div className="text-6xl font-bold my-2">8</div>
                  <p className="text-lg font-bold">NEWS</p>
                </div>
              </div>
            </div>
          </Link>

          {/* Description */}
          <div className="text-sm leading-relaxed">
            <p>
              BlackSquare Enterprises is the heart of my business. We have created some amazing products over the years
              such as OneFund and Channel 8 News. The latter is a stage for the future, giving you ethereal insights
              into the things shaping the world today. The former is a security protocol that has led to the formation
              of LightPay; An inclusive payment system.
            </p>
          </div>

          {/* Bottom Dashed Box */}
          <div className="border-2 border-dashed border-white p-6 h-24">
            {/* Empty dashed box as shown in original */}
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="border-t-4 border-white mt-12">
        <div className="h-8 bg-white"></div>
      </div>
    </div>
  )
}
