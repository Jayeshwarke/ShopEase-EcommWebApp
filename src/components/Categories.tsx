import Link from 'next/link'
import { Smartphone, Laptop, Headphones, Camera, Gamepad2, Watch } from 'lucide-react'

const categories = [
  {
    name: 'Electronics',
    icon: Smartphone,
    description: 'Latest gadgets and devices',
    href: '/categories/electronics',
    color: 'bg-blue-500'
  },
  {
    name: 'Computers',
    icon: Laptop,
    description: 'Laptops, desktops & accessories',
    href: '/categories/computers',
    color: 'bg-purple-500'
  },
  {
    name: 'Audio',
    icon: Headphones,
    description: 'Headphones & speakers',
    href: '/categories/audio',
    color: 'bg-green-500'
  },
  {
    name: 'Photography',
    icon: Camera,
    description: 'Cameras & photography gear',
    href: '/categories/photography',
    color: 'bg-red-500'
  },
  {
    name: 'Gaming',
    icon: Gamepad2,
    description: 'Gaming consoles & accessories',
    href: '/categories/gaming',
    color: 'bg-orange-500'
  },
  {
    name: 'Wearables',
    icon: Watch,
    description: 'Smartwatches & fitness trackers',
    href: '/categories/wearables',
    color: 'bg-pink-500'
  }
]

export function Categories() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Shop by Category
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Discover products across our carefully curated categories
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((category) => {
            const IconComponent = category.icon
            return (
              <Link
                key={category.name}
                href={category.href}
                className="group block"
              >
                <div className="card hover:shadow-lg transition-all duration-300 group-hover:scale-105">
                  <div className="p-8">
                    <div className={`${category.color} w-16 h-16 rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                      <IconComponent className="h-8 w-8 text-white" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors">
                      {category.name}
                    </h3>
                    <p className="text-gray-600 group-hover:text-gray-700 transition-colors">
                      {category.description}
                    </p>
                  </div>
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
