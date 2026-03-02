import React, { useState, useEffect } from 'react'
import axios from '../api/axios'
import { useNavigate } from 'react-router-dom'

export default function Checkout(){
  const navigate = useNavigate()
  const [cart, setCart] = useState(null)
  const [address, setAddress] = useState({ line1:'', line2:'', city:'', postal_code:'', country:'' })
  const [payment, setPayment] = useState('Credit Card')
  const [error, setError] = useState(null)

  useEffect(() => {
    axios.get('carts/')
      .then(res=>{
        setCart(res.data[0] || null)
      }).catch(e=> console.error(e))
  }, [])

  const handleSubmit = async e => {
    e.preventDefault()
    if(!cart){
      setError('Your cart is empty')
      return
    }
    try {
      const items = cart.items.map(i=>({product:i.product.id, quantity:i.quantity, price:i.product.sale_price || i.product.price}))
      const res = await axios.post('orders/', {
        address,
        payment_method: payment,
        items,
      })
      console.log('order placed', res.data)
      navigate('/orders')
    } catch (err) {
      console.error(err)
      setError('Failed to place order')
    }
  }

  if(!cart) return <div>Loading cart...</div>

  return (
    <div className="max-w-xl mx-auto bg-white p-6 rounded shadow">
      <h2 className="text-2xl mb-4">Checkout</h2>
      {error && <div className="text-red-500 mb-2">{error}</div>}
      <div className="mb-4">
        <h3 className="font-semibold mb-2">Items</h3>
        <ul className="space-y-2">
          {cart.items.map(i=> (
            <li key={i.id} className="flex justify-between">
              <span>{i.product.title}</span>
              <span>{i.quantity}×${(i.product.sale_price||i.product.price).toFixed(2)}</span>
            </li>
          ))}
        </ul>
        <div className="mt-2 font-semibold">Total: ${cart.items.reduce((a,i)=>a + ((i.product.sale_price||i.product.price)*i.quantity),0).toFixed(2)}</div>
      </div>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block">Address Line 1</label>
          <input name="line1" value={address.line1} onChange={e=>setAddress({...address,line1:e.target.value})} className="w-full border p-2" />
        </div>
        <div>
          <label className="block">Address Line 2</label>
          <input name="line2" value={address.line2} onChange={e=>setAddress({...address,line2:e.target.value})} className="w-full border p-2" />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block">City</label>
            <input name="city" value={address.city} onChange={e=>setAddress({...address,city:e.target.value})} className="w-full border p-2" />
          </div>
          <div>
            <label className="block">Postal Code</label>
            <input name="postal_code" value={address.postal_code} onChange={e=>setAddress({...address,postal_code:e.target.value})} className="w-full border p-2" />
          </div>
        </div>
        <div>
          <label className="block">Country</label>
          <input name="country" value={address.country} onChange={e=>setAddress({...address,country:e.target.value})} className="w-full border p-2" />
        </div>
        <div>
          <label className="block">Payment Method</label>
          <select value={payment} onChange={e=>setPayment(e.target.value)} className="w-full border p-2">
            <option>Credit Card</option>
            <option>PayPal</option>
          </select>
        </div>
        <button type="submit" className="bg-green-500 text-white px-4 py-2 rounded">Place Order</button>
      </form>
    </div>
  )
}