import React, {useEffect, useState} from 'react'
import axios from '../api/axios'
import { Link } from 'react-router-dom'

export default function Shop(){
  const [products,setProducts] = useState([])
  const [loading,setLoading] = useState(true)
  const [error,setError] = useState(null)

  useEffect(()=>{
    setLoading(true)
    axios.get('products/')
      .then(r=>{
        setProducts(r.data.results || r.data)
      }).catch(e=>{
        console.error(e);
        setError('Failed to load products')
      }).finally(()=>{
        setLoading(false)
      })
  },[])

  if(loading) return <div>Loading products...</div>
  if(error) return <div className="text-red-500">{error}</div>

  return (
    <div>
      <h2 className="text-2xl mb-2">Shop</h2>
      <div className="text-sm text-gray-600 mb-4">{products.length} products available</div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {products.map(p=> (
          <Link to={`/shop/${p.id}`} key={p.id} className="block bg-white p-4 rounded shadow hover:shadow-lg transition">
            {p.image && <img src={p.image} alt={p.title} className="w-full h-48 object-cover mb-2" />}
            <h3 className="font-semibold text-lg mb-1">{p.title}</h3>
            <p className="text-sm text-gray-600">{p.description?.substring(0,80)}</p>
            <div className="mt-2 font-bold">${p.sale_price || p.price}</div>
          </Link>
        ))}
      </div>
    </div>
  )
}
