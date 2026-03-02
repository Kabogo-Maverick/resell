import React, { useEffect, useState, useContext } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import axios from '../api/axios'
import { AuthContext } from '../contexts/AuthContext'
import Button from '../components/ui/Button'
import { Skeleton, Badge, Card } from '../components/ui/index'

export default function ProductDetail(){
  const { id } = useParams()
  const navigate = useNavigate()
  const { user } = useContext(AuthContext)
  const [product, setProduct] = useState(null)
  const [quantity, setQuantity] = useState(1)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    axios.get(`products/${id}/`)
      .then(res=> setProduct(res.data))
      .catch(err=> console.error(err))
      .finally(() => setLoading(false))
  }, [id])

  const addToCart = async () => {
    if (!user) {
      navigate('/login')
      return
    }
    try {
      await axios.post('carts/', {
        items: [{ product: product.id, quantity }]
      })
      navigate('/cart')
    } catch (e) {
      console.error(e)
    }
  }

  if (loading) return <div className="min-h-screen flex items-center justify-center"><Skeleton width="w-96" height="h-96" /></div>
  if (!product) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <p className="text-slate-600 mb-4">Product not found</p>
        <Button onClick={() => navigate('/shop')}>Back to Shop</Button>
      </div>
    </div>
  )

  const discount = product.discount ? Math.round(product.discount.percent) : 0
  const isOnSale = product.on_sale && discount > 0

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <button onClick={() => navigate(-1)} className="text-indigo-600 hover:text-indigo-700 font-medium mb-8 flex items-center gap-2">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back
        </button>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Image Section */}
          <div>
            <Card className="overflow-hidden sticky top-24">
              {product.image ? (
                <img src={product.image} alt={product.title} className="w-full h-96 object-cover" />
              ) : (
                <div className="w-full h-96 bg-slate-200 flex items-center justify-center">
                  <span className="text-slate-400">No image</span>
                </div>
              )}
              <div className="absolute top-4 left-4 flex gap-2">
                {isOnSale && <Badge variant="sale">-{discount}%</Badge>}
                {product.featured && <Badge variant="featured">Featured</Badge>}
              </div>
            </Card>
          </div>

          {/* Details Section */}
          <div className="flex flex-col">
            <div className="mb-6">
              {product.category && (
                <p className="text-sm font-medium text-indigo-600 mb-2">{product.category.name}</p>
              )}
              <h1 className="text-4xl font-bold text-slate-900 mb-3">{product.title}</h1>
              
              {/* Stock Status */}
              <div className="mb-4">
                {product.stock > 0 ? (
                  <Badge variant="default" className="bg-emerald-100 text-emerald-700">
                    {product.stock} in stock
                  </Badge>
                ) : (
                  <Badge variant="warning" className="bg-red-100 text-red-700">
                    Out of Stock
                  </Badge>
                )}
              </div>

              {/* Price */}
              <div className="mb-6">
                <div className="flex items-baseline gap-4">
                  <span className="text-4xl font-bold text-slate-900">
                    ${(product.sale_price || product.price).toFixed(2)}
                  </span>
                  {isOnSale && (
                    <span className="text-lg line-through text-slate-400">
                      ${product.price.toFixed(2)}
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="mb-8">
              <h3 className="font-semibold text-slate-900 mb-3">Description</h3>
              <p className="text-slate-600 leading-relaxed">{product.description}</p>
            </div>

            {/* Quantity & Add to Cart */}
            <div className="mb-8 space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-900 mb-2">Quantity</label>
                <div className="flex items-center gap-4">
                  <button 
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-10 h-10 border border-slate-300 rounded-lg hover:bg-slate-100 transition-colors"
                  >
                    -
                  </button>
                  <span className="text-center w-12 font-semibold">{quantity}</span>
                  <button 
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-10 h-10 border border-slate-300 rounded-lg hover:bg-slate-100 transition-colors"
                  >
                    +
                  </button>
                </div>
              </div>

              <Button 
                size="lg" 
                className="w-full"
                onClick={addToCart}
                disabled={product.stock === 0}
              >
                {user ? 'Add to Cart' : 'Login to Add'}
              </Button>
            </div>

            {/* Trust Badges */}
            <Card className="bg-slate-50 p-6">
              <div className="grid grid-cols-2 gap-4 text-center">
                <div>
                  <div className="text-2xl mb-2">✓</div>
                  <p className="text-sm text-slate-600">Secure Checkout</p>
                </div>
                <div>
                  <div className="text-2xl mb-2">🚚</div>
                  <p className="text-sm text-slate-600">Fast Shipping</p>
                </div>
                <div>
                  <div className="text-2xl mb-2">↩️</div>
                  <p className="text-sm text-slate-600">Easy Returns</p>
                </div>
                <div>
                  <div className="text-2xl mb-2">🔒</div>
                  <p className="text-sm text-slate-600">Privacy Safe</p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}