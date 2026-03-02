import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Badge, Card, Skeleton } from '../ui/index'
import Button from '../ui/Button'

/**
 * Modern product card with hover effects and badges
 */
export const ProductCard = ({ product, isLoading = false }) => {
  const [imageLoaded, setImageLoaded] = useState(false)

  if (isLoading) {
    return (
      <Card className="overflow-hidden">
        <Skeleton height="h-48" />
        <div className="p-4 space-y-3">
          <Skeleton height="h-4 w-3/4" />
          <Skeleton height="h-4 w-1/2" />
          <Skeleton height="h-10" />
        </div>
      </Card>
    )
  }

  const discount = product.discount ? Math.round(product.discount.percent) : 0
  const isOnSale = product.on_sale && discount > 0

  return (
    <Link to={`/shop/${product.id}`}>
      <Card hover className="overflow-hidden h-full flex flex-col">
        {/* Image Container */}
        <div className="relative bg-slate-100 aspect-square overflow-hidden">
          {product.image && (
            <img
              src={product.image}
              alt={product.title}
              onLoad={() => setImageLoaded(true)}
              className={`w-full h-full object-cover transition-transform duration-300 group-hover:scale-105 ${
                imageLoaded ? 'opacity-100' : 'opacity-0'
              }`}
            />
          )}
          
          {!imageLoaded && <Skeleton height="h-48" />}

          {/* Badges */}
          <div className="absolute top-3 left-3 flex gap-2">
            {isOnSale && (
              <Badge variant="sale">
                -{discount}%
              </Badge>
            )}
            {product.featured && (
              <Badge variant="featured">
                Featured
              </Badge>
            )}
            {product.stock === 0 && (
              <Badge variant="warning">
                Out of Stock
              </Badge>
            )}
          </div>

          {/* Stock Indicator */}
          <div className="absolute bottom-3 right-3 text-xs font-medium">
            {product.stock > 0 ? (
              <span className="bg-emerald-100 text-emerald-700 px-2 py-1 rounded-full">
                {product.stock} in stock
              </span>
            ) : (
              <span className="bg-red-100 text-red-700 px-2 py-1 rounded-full">
                Out of Stock
              </span>
            )}
          </div>
        </div>

        {/* Content */}
        <div className="p-4 flex flex-col flex-1">
          <h3 className="font-semibold text-slate-900 text-sm line-clamp-2 mb-2">
            {product.title}
          </h3>
          
          <p className="text-xs text-slate-500 line-clamp-2 flex-1 mb-3">
            {product.description}
          </p>

          {/* Category */}
          {product.category && (
            <p className="text-xs font-medium text-slate-600 mb-3">
              {product.category.name}
            </p>
          )}

          {/* Price */}
          <div className="flex items-baseline gap-2 mb-4">
            <span className="text-lg font-bold text-slate-900">
              ${(product.sale_price || product.price).toFixed(2)}
            </span>
            {isOnSale && (
              <span className="text-sm line-through text-slate-400">
                ${product.price.toFixed(2)}
              </span>
            )}
          </div>

          {/* CTA Button */}
          <Button
            variant={product.stock > 0 ? 'primary' : 'secondary'}
            size="sm"
            disabled={product.stock === 0}
            className="w-full"
          >
            {product.stock > 0 ? 'View Details' : 'Out of Stock'}
          </Button>
        </div>
      </Card>
    </Link>
  )
}

export default ProductCard
