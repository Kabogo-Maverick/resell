import React, { useEffect, useState, useContext } from 'react'
import axios from '../api/axios'
import { AuthContext } from '../contexts/AuthContext'
import { Card, Input } from '../components/ui/index'
import Button from '../components/ui/Button'
import { useToast } from '../contexts/ToastContext'

export default function Checkout() {
  const { user } = useContext(AuthContext)
  const [cart, setCart] = useState(null)
  const [address, setAddress] = useState({
    line1: '', line2: '', city: '', postal_code: '', country: ''
  })
  const [paymentMethod, setPaymentMethod] = useState('card')
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)

  useEffect(() => {
    axios.get('carts/').then(res => {
      setCart(res.data[0] || null)
    }).catch(err => console.error(err))
  }, [])

  const handleAddressChange = e => {
    setAddress(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleCheckout = async e => {
    e.preventDefault()
    if (!cart) return
    if (!user) {
      addToast('Please log in before placing an order', 'warning')
      return
    }
    setLoading(true)
    try {
      // create address
      const addrRes = await axios.post('addresses/', address)
      // create order
      const items = cart.items.map(i => ({
        product: i.product.id,
        quantity: i.quantity,
        price: i.product.sale_price || i.product.price
      }))
      const total = cart.items.reduce((sum, i) => sum + (i.total_price || 0), 0)
      await axios.post('orders/', {
        address: addrRes.data.id,
        payment_method: paymentMethod,
        total,
        items
      })
      setSuccess(true)
      addToast('Order placed successfully!', 'success')
      // clear cart
      await axios.delete(`carts/${cart.id}/`)
    } catch (err) {
      console.error('checkout error', err)
      addToast('Failed to place order. Please try again.', 'danger')
    }
    setLoading(false)
  }

  const total = cart ? cart.items.reduce((sum, i) => sum + (i.total_price || 0), 0) : 0

  const { addToast } = useToast()

  if (success) {
    return (
      <div className="max-w-md mx-auto py-12 text-center">
        <Card className="p-8">
          <h3 className="text-2xl font-bold mb-4">Thank you!</h3>
          <p className="mb-6">Your order has been placed successfully.</p>
          <Button onClick={() => window.location.replace('/shop')}>
            Continue Shopping
          </Button>
        </Card>
      </div>
    )
  }

  if (!cart) {
    return (
      <div className="text-center py-12">
        <p className="text-lg">Your cart is empty.</p>
        <Button variant="primary" onClick={() => window.location.replace('/shop')}>
          Shop Now
        </Button>
      </div>
    )
  }

  return (
    <div className="max-w-6xl mx-auto py-12">
      <h2 className="text-3xl font-bold mb-8">Checkout</h2>
      <div className="grid md:grid-cols-3 gap-8">
        {/* form */}
        <div className="md:col-span-2">
          <Card className="p-8 space-y-6">
            <form onSubmit={handleCheckout} className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold mb-2">Shipping Information</h3>
                <div className="grid sm:grid-cols-2 gap-4">
                  <Input
                    name="line1"
                    label="Address line 1"
                    value={address.line1}
                    onChange={handleAddressChange}
                    required
                  />
                  <Input
                    name="line2"
                    label="Address line 2"
                    value={address.line2}
                    onChange={handleAddressChange}
                  />
                  <Input
                    name="city"
                    label="City"
                    value={address.city}
                    onChange={handleAddressChange}
                    required
                  />
                  <Input
                    name="postal_code"
                    label="Postal code"
                    value={address.postal_code}
                    onChange={handleAddressChange}
                    required
                  />
                  <Input
                    name="country"
                    label="Country"
                    value={address.country}
                    onChange={handleAddressChange}
                    required
                  />
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold mb-2">Payment Method</h3>
                <div className="flex flex-col space-y-2">
                  <label className="inline-flex items-center">
                    <input
                      type="radio"
                      name="payment"
                      value="card"
                      checked={paymentMethod === 'card'}
                      onChange={e => setPaymentMethod(e.target.value)}
                      className="form-radio h-4 w-4 text-indigo-600"
                    />
                    <span className="ml-2">Credit Card</span>
                  </label>
                  <label className="inline-flex items-center">
                    <input
                      type="radio"
                      name="payment"
                      value="paypal"
                      checked={paymentMethod === 'paypal'}
                      onChange={e => setPaymentMethod(e.target.value)}
                      className="form-radio h-4 w-4 text-indigo-600"
                    />
                    <span className="ml-2">PayPal</span>
                  </label>
                  <label className="inline-flex items-center">
                    <input
                      type="radio"
                      name="payment"
                      value="bank"
                      checked={paymentMethod === 'bank'}
                      onChange={e => setPaymentMethod(e.target.value)}
                      className="form-radio h-4 w-4 text-indigo-600"
                    />
                    <span className="ml-2">Bank Transfer</span>
                  </label>
                </div>
              </div>

              <Button type="submit" className="w-full" disabled={loading} loading={loading}>
                Place Order
              </Button>
            </form>
          </Card>
        </div>

        {/* summary */}
        <div>
          <Card className="p-8 sticky top-24">
            <h3 className="text-lg font-semibold mb-4">Order Summary</h3>
            <div className="space-y-2">
              {cart.items.map(i => (
                <div key={i.id} className="flex justify-between text-sm">
                  <span>{i.product.title} x{i.quantity}</span>
                  <span>${(i.total_price || 0).toFixed(2)}</span>
                </div>
              ))}
            </div>
            <div className="border-t pt-4 text-right font-bold text-xl">
              Total: ${total.toFixed(2)}
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}