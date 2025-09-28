'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { CheckCircle, Package, ArrowRight, Home } from 'lucide-react'

export default function CheckoutSuccessPage() {
  const [paymentIntent, setPaymentIntent] = useState('')

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search)
    const paymentIntentId = urlParams.get('payment_intent')
    if (paymentIntentId) {
      setPaymentIntent(paymentIntentId)
    }
  }, [])

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="max-w-md mx-auto text-center">
        <div className="bg-white rounded-lg shadow-lg p-8">
          {/* Success Icon */}
          <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-green-100 mb-6">
            <CheckCircle className="h-10 w-10 text-green-600" />
          </div>

          {/* Success Message */}
          <h1 className="text-2xl font-bold text-gray-900 mb-4">
            Payment Successful!
          </h1>
          
          <p className="text-gray-600 mb-6">
            Thank you for your purchase. Your order has been confirmed and will be processed shortly.
          </p>

          {paymentIntent && (
            <div className="bg-gray-50 rounded-lg p-4 mb-6">
              <p className="text-sm text-gray-600">
                <span className="font-medium">Payment ID:</span> {paymentIntent}
              </p>
            </div>
          )}

          {/* Order Details */}
          <div className="bg-blue-50 rounded-lg p-4 mb-6">
            <div className="flex items-center justify-center mb-2">
              <Package className="h-5 w-5 text-blue-600 mr-2" />
              <span className="text-sm font-medium text-blue-900">What's Next?</span>
            </div>
            <ul className="text-sm text-blue-800 space-y-1">
              <li>• You'll receive an email confirmation shortly</li>
              <li>• Your order will be processed within 24 hours</li>
              <li>• You'll get tracking information once shipped</li>
            </ul>
          </div>

          {/* Action Buttons */}
          <div className="space-y-3">
            <Link 
              href="/orders" 
              className="w-full btn-primary inline-flex items-center justify-center"
            >
              View Order Details
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
            
            <Link 
              href="/products" 
              className="w-full btn-secondary inline-flex items-center justify-center"
            >
              Continue Shopping
            </Link>
            
            <Link 
              href="/" 
              className="w-full btn-outline inline-flex items-center justify-center"
            >
              <Home className="mr-2 h-4 w-4" />
              Back to Home
            </Link>
          </div>
        </div>

        {/* Footer Message */}
        <p className="mt-6 text-sm text-gray-500">
          Need help? <Link href="/contact" className="text-primary-600 hover:text-primary-500">Contact our support team</Link>
        </p>
      </div>
    </div>
  )
}
