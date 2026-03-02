import React, { useEffect, useState, useContext } from 'react'
import axios from '../api/axios'
import { useNavigate } from 'react-router-dom'
import { AuthContext } from '../contexts/AuthContext'
import Button from '../components/ui/Button'
import { Card, Skeleton } from '../components/ui/index'

export default function Cart(){
  const navigate = useNavigate()
  const { user } = useContext(AuthContext)
  const [cart, setCart] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    axios.get('carts/')
      .then(res=>{
        setCart(res.data[0] || null)
      })
      .catch(err=> console.error(err))
      .finally(()=> setLoading(false))
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <Skeleton width="w-32" height="h-8" className="mb-8" />
          <div className="space-y-4">
            {[1,2,3].map(i => <Skeleton key={i} height="h-24" />)}
          </div>
        </div>
      </div>
    )
  }

  if (!cart || !cart.items || cart.items.length === 0) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center">
          <svg className="w-24 h-24 mx-auto text-slate-300 mb-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
          </svg>
          <h3 className="text-2xl font-bold text-slate-900 mb-2">Your cart is empty</h3>
          <p className="text-slate-600 mb-6">Add some items to get started</p>
          <Button size="lg" onClick={()=> navigate('/shop')}>
            Continue Shopping
          </Button>
        </div>
      </div>
    )
  }

  const total = cart.items.reduce((sum,item)=> sum + (item.total_price || 0), 0)
  const subtotal = total

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900">Shopping Cart</h1>
          <p className="text-slate-600 mt-2">{cart.items.length} items in your cart</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="md:col-span-2 space-y-4">
            {cart.items.map(i=> (
              <Card key={i.id} className="p-6">
                <div className="flex gap-6">
                  {/* Product Image */}
                  {i.product?.image && (
                    <div className="w-24 h-24 bg-slate-100 rounded-lg overflow-hidden flex-shrink-0">
                      <img src={i.product.image} alt={i.product.title} className="w-full h-full object-cover" />
                    </div>
                  )}
                  
                  {/* Product Details */}
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg text-slate-900">{i.product?.title || 'Item'}</h3>
                    <p className="text-sm text-slate-500 mt-1">
                      ${(i.product?.sale_price || i.product?.price || 0).toFixed(2)} each
                    </p>
                    
                    {/* Quantity & Price */}
                    <div className="flex items-center justify-between mt-4">
                      <div className="flex items-center gap-2">
                        <span className="text-sm text-slate-600">Qty:</span>
                        <span className="font-semibold text-slate-900">{i.quantity}</span>
                      </div>
                      <span className="text-lg font-bold text-slate-900">
                        ${(i.total_price || 0).toFixed(2)}
                      </span>
                    </div>
                  </div>

                  {/* Remove Button */}
                  <button className="text-slate-400 hover:text-red-500 transition-colors">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              </Card>
            ))}
          </div>

          {/* Order Summary */}
          <div className="md:col-span-1">
            <Card className="p-6 sticky top-24 space-y-6">
              <h2 className="font-bold text-lg text-slate-900">Order Summary</h2>
              
              <div className="space-y-3 border-t border-b border-slate-200 py-4">
                <div className="flex justify-between text-slate-600">
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Shipping</span>
                  <span>Free</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Tax</span>
                  <span>Calculated at checkout</span>
                </div>
              </div>

              <div className="flex justify-between items-center text-xl font-bold text-slate-900">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>

              {user ? (
                <Button 
                  size="lg" 
                  className="w-full"
                  onClick={()=> navigate('/checkout')}
                >
                  Proceed to Checkout
                </Button>
              ) : (
                <div className="space-y-3">
                  <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                    <p className="text-sm text-amber-900">
                      Sign in to complete your purchase
                    </p>
                  </div>
                  <Button 
                    variant="primary"
                    size="lg" 
                    className="w-full"
                    onClick={()=> navigate('/login')}
                  >
                    Sign In
                  </Button>
                  <Button 
                    variant="outline"
                    size="lg" 
                    className="w-full"
                    onClick={()=> navigate('/register')}
                  >
                    Create Account
                  </Button>
                </div>
              )}

              <Button 
                variant="ghost" 
                className="w-full"
                onClick={()=> navigate('/shop')}
              >
                Continue Shopping
              </Button>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}