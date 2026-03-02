import React, { useContext, useState, useEffect } from 'react'
import { Routes, Route, Link, Navigate } from 'react-router-dom'
import axios from './api/axios'
import Navbar from './components/common/Navbar'
import Footer from './components/common/Footer'
import Shop from './pages/ShopModern'
import ProductDetail from './pages/ProductDetail'
import Cart from './pages/Cart'
import Checkout from './pages/CheckoutPage'
import Orders from './pages/Orders'
import Login from './pages/Login'
import Register from './pages/Register'
import About from './pages/About'
import { AuthContext } from './contexts/AuthContext'
import { ToastProvider, useToast } from './contexts/ToastContext'
import Button from './components/ui/Button'

export default function App(){
  const { user, logout } = useContext(AuthContext)
  const [apiStatus, setApiStatus] = useState('loading')

  // check backend health on mount
  useEffect(() => {
    axios.get('health/')
      .then(res => setApiStatus(res.data.status))
      .catch(err => setApiStatus('error'))
  }, [])

  // render toasts via inner component (needs provider)
  const Toasts = () => {
    const { toasts, removeToast } = useToast()
    return (
      <div className="fixed top-5 right-5 z-50 space-y-2">
        {toasts.map(t => (
          <div
            key={t.id}
            className={`px-4 py-2 rounded shadow-lg text-white flex items-center justify-between space-x-4 ${
              t.type === 'success'
                ? 'bg-green-500'
                : t.type === 'danger'
                ? 'bg-red-500'
                : t.type === 'warning'
                ? 'bg-yellow-500'
                : 'bg-blue-500'
            }`}
          >
            <span>{t.message}</span>
            <button onClick={() => removeToast(t.id)} className="font-bold ml-2">
              ×
            </button>
          </div>
        ))}
      </div>
    )
  }

  return (
    <ToastProvider>
      <Toasts />
      <div className="min-h-screen bg-white flex flex-col">
        <Navbar />
      
      <main className="flex-1">
        <Routes>
          {/* Homepage with hero */}
          <Route path="/" element={
            <div className="bg-white">
              {/* Hero Section */}
              <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-indigo-900 text-white py-24">
                <div className="absolute inset-0 overflow-hidden">
                  <div className="absolute top-0 left-1/3 w-96 h-96 bg-indigo-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
                  <div className="absolute top-0 right-1/3 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
                </div>
                
                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                  <h1 className="text-5xl md:text-6xl font-bold mb-6 tracking-tight">Find Quality Goods</h1>
                  <p className="text-xl md:text-2xl text-slate-300 mb-8 max-w-2xl mx-auto">Shop sustainably and save on pre-loved items. Discover amazing deals from trusted sellers.</p>
                  <Link to="/shop">
                    <Button size="lg" className="bg-indigo-600 hover:bg-indigo-700">
                      Start Shopping
                    </Button>
                  </Link>
                </div>
              </section>

              {/* Featured Section */}
              <section className="py-16 px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto">
                  <h2 className="text-3xl font-bold text-slate-900 mb-12 text-center">Why Choose Resell?</h2>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="text-center p-6">
                      <div className="w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                        <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                        </svg>
                      </div>
                      <h3 className="font-semibold text-lg mb-2">Fast Shipping</h3>
                      <p className="text-slate-600">Get your items quickly with tracked delivery</p>
                    </div>
                    <div className="text-center p-6">
                      <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                        <svg className="w-6 h-6 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      </div>
                      <h3 className="font-semibold text-lg mb-2">Best Prices</h3>
                      <p className="text-slate-600">Save up to 70% on quality items</p>
                    </div>
                    <div className="text-center p-6">
                      <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                        <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      </div>
                      <h3 className="font-semibold text-lg mb-2">Secure & Safe</h3>
                      <p className="text-slate-600">All transactions are secure and protected</p>
                    </div>
                  </div>
                </div>
              </section>
            </div>
          } />
          
          <Route path="/shop" element={<Shop />} />
          <Route path="/shop/:id" element={<ProductDetail />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={user ? <Checkout /> : <Navigate to="/login" />} />
          <Route path="/orders" element={user ? <Orders /> : <Navigate to="/login" />} />
          <Route path="/about" element={<About />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Routes>
      </main>

      <Footer />

      {/* Debug info */}
      {process.env.NODE_ENV === 'development' && (
        <div className="fixed bottom-4 right-4 text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
          API: {apiStatus}
        </div>
      )}
    </div>
  </ToastProvider>
  )
}
