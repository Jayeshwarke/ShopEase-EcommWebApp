import Link from 'next/link'
import { ArrowRight, ShoppingBag, Shield, Truck } from 'lucide-react'

export function Hero() {
  return (
    <section className="bg-gradient-to-br from-primary-600 to-primary-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                Modern E-commerce
                <span className="block text-primary-200">Platform</span>
              </h1>
              <p className="text-xl text-primary-100 max-w-lg">
                Built with Next.js 14, TypeScript, PostgreSQL, and Stripe. 
                A showcase of modern full-stack development skills perfect for Upwork portfolios.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/products" className="btn-primary bg-white text-primary-600 hover:bg-gray-100 inline-flex items-center justify-center">
                Shop Now
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
              <Link href="/about" className="btn-outline border-white text-white hover:bg-white hover:text-primary-600">
                Learn More
              </Link>
            </div>

            {/* Features */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8">
              <div className="flex items-center space-x-3">
                <div className="bg-primary-500 p-2 rounded-lg">
                  <ShoppingBag className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-semibold">Modern Stack</h3>
                  <p className="text-primary-200 text-sm">Next.js + TypeScript</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <div className="bg-primary-500 p-2 rounded-lg">
                  <Shield className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-semibold">Secure Payments</h3>
                  <p className="text-primary-200 text-sm">Stripe Integration</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <div className="bg-primary-500 p-2 rounded-lg">
                  <Truck className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-semibold">Fast Delivery</h3>
                  <p className="text-primary-200 text-sm">Worldwide Shipping</p>
                </div>
              </div>
            </div>
          </div>

          {/* Image/Visual */}
          <div className="relative">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
              <div className="space-y-6">
                <div className="text-center">
                  <div className="bg-white/20 rounded-full w-24 h-24 mx-auto mb-4 flex items-center justify-center">
                    <ShoppingBag className="h-12 w-12 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold mb-2">Tech Stack Showcase</h3>
                  <p className="text-primary-100">Modern development practices</p>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white/10 rounded-lg p-4 text-center">
                    <div className="text-2xl font-bold">14</div>
                    <div className="text-sm text-primary-200">Next.js</div>
                  </div>
                  <div className="bg-white/10 rounded-lg p-4 text-center">
                    <div className="text-2xl font-bold">TS</div>
                    <div className="text-sm text-primary-200">TypeScript</div>
                  </div>
                  <div className="bg-white/10 rounded-lg p-4 text-center">
                    <div className="text-2xl font-bold">SQL</div>
                    <div className="text-sm text-primary-200">PostgreSQL</div>
                  </div>
                  <div className="bg-white/10 rounded-lg p-4 text-center">
                    <div className="text-2xl font-bold">💳</div>
                    <div className="text-sm text-primary-200">Stripe</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
