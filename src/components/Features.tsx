import { Shield, Truck, Headphones, RefreshCw, CreditCard, Award } from 'lucide-react'

const features = [
  {
    icon: Shield,
    title: 'Secure Payments',
    description: 'Your transactions are protected with industry-leading security and encryption.'
  },
  {
    icon: Truck,
    title: 'Fast Shipping',
    description: 'Free shipping on orders over $50. Express delivery available worldwide.'
  },
  {
    icon: Headphones,
    title: '24/7 Support',
    description: 'Our customer support team is available around the clock to help you.'
  },
  {
    icon: RefreshCw,
    title: 'Easy Returns',
    description: '30-day return policy. Hassle-free returns and exchanges on all items.'
  },
  {
    icon: CreditCard,
    title: 'Multiple Payment Options',
    description: 'Accept all major credit cards, PayPal, and digital wallets.'
  },
  {
    icon: Award,
    title: 'Quality Guarantee',
    description: 'We stand behind our products with a comprehensive quality guarantee.'
  }
]

export function Features() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Why Choose Our Platform?
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Built with modern technology and best practices for the best shopping experience
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const IconComponent = feature.icon
            return (
              <div key={index} className="text-center group">
                <div className="bg-white rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:shadow-xl transition-shadow duration-300">
                  <IconComponent className="h-8 w-8 text-primary-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            )
          })}
        </div>

        {/* Tech Stack Showcase */}
        <div className="mt-16 bg-white rounded-2xl p-8 shadow-lg">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Built with Modern Technology
            </h3>
            <p className="text-gray-600">
              This platform showcases the latest in web development technology
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="bg-blue-100 rounded-lg p-4 mb-3">
                <span className="text-2xl font-bold text-blue-600">Next.js</span>
              </div>
              <p className="text-sm text-gray-600">React Framework</p>
            </div>
            <div className="text-center">
              <div className="bg-blue-100 rounded-lg p-4 mb-3">
                <span className="text-2xl font-bold text-blue-600">TypeScript</span>
              </div>
              <p className="text-sm text-gray-600">Type Safety</p>
            </div>
            <div className="text-center">
              <div className="bg-blue-100 rounded-lg p-4 mb-3">
                <span className="text-2xl font-bold text-blue-600">PostgreSQL</span>
              </div>
              <p className="text-sm text-gray-600">Database</p>
            </div>
            <div className="text-center">
              <div className="bg-blue-100 rounded-lg p-4 mb-3">
                <span className="text-2xl font-bold text-blue-600">Stripe</span>
              </div>
              <p className="text-sm text-gray-600">Payments</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
