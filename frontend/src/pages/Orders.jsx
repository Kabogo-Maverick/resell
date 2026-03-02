import React, { useEffect, useState } from 'react'
import axios from '../api/axios'
import { Card, Badge, Skeleton } from '../components/ui/index'
import Button from '../components/ui/Button'

export default function Orders() {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    axios.get('orders/').then(res => {
      setOrders(res.data.results || res.data || [])
      setLoading(false)
    }).catch(err => {
      console.error(err)
      setLoading(false)
    })
  }, [])

  if (loading) {
    return (
      <div className="py-12">
        <Skeleton className="h-6 w-48 mb-6" />
        <div className="space-y-4">
          {[1,2,3].map(n => (
            <Card key={n} className="p-6">
              <Skeleton className="h-4 w-32 mb-2" />
              <Skeleton className="h-4 w-full" />
            </Card>
          ))}
        </div>
      </div>
    )
  }
  if (!orders.length) {
    return (
      <div className="text-center py-12">
        <h3 className="text-xl font-semibold mb-4">You have no orders yet</h3>
        <Button onClick={() => window.location.replace('/shop')}>
          Start Shopping
        </Button>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto py-12">
      <h2 className="text-3xl font-bold mb-8">My Orders</h2>
      <div className="space-y-6">
        {orders.map(o => (
          <Card key={o.id} className="p-6">
            <div className="flex justify-between items-center mb-4">
              <span className="font-semibold">Order #{o.id}</span>
              <span className="text-sm text-slate-500">{new Date(o.created_at).toLocaleDateString()}</span>
            </div>
            <div className="flex items-center gap-4 mb-4">
              <Badge>{o.status}</Badge>
              <span className="font-semibold">Total: ${o.total}</span>
            </div>
            {o.items && (
              <div className="text-sm text-slate-600">
                {o.items.map(i => (
                  <div key={i.id} className="flex justify-between">
                    <span>{i.product_title || 'Item'} x{i.quantity}</span>
                    <span>${(i.price * i.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>
            )}
          </Card>
        ))}
      </div>
    </div>
  )
}