import { Link } from '@tanstack/react-router'
import { useId, useState } from 'react'
import { FaChevronRight } from 'react-icons/fa'

import { formatCents, inclVatCents } from '@/shared/lib/money'
import { catalogueImageUrl } from '@/shared/lib/supabase'

import { productPrices } from '../lib/pricing'
import { activeVariants, productStock, variantStock } from '../lib/stock'
import type { CatalogueProduct } from '../types'
import { ProductStatusBadge } from './ProductStatusBadge'
import { StockBadge } from './StockBadge'

const cell = 'px-3 first:pl-5 last:pr-5'

interface ProductRowsProps {
  product: CatalogueProduct
  storeSlug: string
}

/**
 * One product, and its variants underneath when expanded. A product with a
 * single variant shows that variant's SKU and stock on its own row. The
 * name opens the editor; the chevron shows the variants.
 */
export function ProductRows({ product, storeSlug }: ProductRowsProps) {
  const [expanded, setExpanded] = useState(false)
  const variantsId = useId()
  const variants = activeVariants(product)
  const single = variants.length === 1 ? variants[0] : undefined
  const stock = productStock(product)
  const prices = productPrices(product)
  const expandable = variants.length > 1
  const cover = product.images[0]

  return (
    <>
      <tbody className="border-b border-well last:border-b-0">
        <tr className="h-16">
          <td className={cell}>
            {cover ? (
              // Decorative: the product name is right next to it
              <img
                src={catalogueImageUrl(cover.storage_path)}
                alt=""
                loading="lazy"
                className="size-10 rounded-[9px] bg-well object-cover"
              />
            ) : (
              <span className="block size-10 rounded-[9px] bg-well" aria-hidden="true" />
            )}
          </td>
          <th scope="row" className={`${cell} text-left font-semibold`}>
            <span className="inline-flex items-center gap-1.5">
              {expandable ? (
                <button
                  type="button"
                  onClick={() => setExpanded((open) => !open)}
                  aria-expanded={expanded}
                  aria-controls={variantsId}
                  aria-label={`${expanded ? 'Hide' : 'Show'} variants of ${product.name}`}
                  className="-ml-1.5 rounded-md p-1.5 text-muted-foreground hover:bg-sand"
                >
                  <FaChevronRight
                    className={`size-3 transition-transform ${expanded ? 'rotate-90' : ''}`}
                    aria-hidden="true"
                  />
                </button>
              ) : (
                <span className="w-[18px]" aria-hidden="true" />
              )}
              <Link
                to="/manage/$storeSlug/catalogue/$productId"
                params={{ storeSlug, productId: product.id }}
                className="text-foreground hover:text-accent-hover hover:underline"
              >
                {product.name}
              </Link>
            </span>
          </th>
          <td className={`${cell} text-muted`}>
            {single
              ? single.sku
              : variants.length === 0
                ? 'No variants'
                : `${variants.length} variants`}
          </td>
          <td className={`${cell} text-right`}>
            <StockBadge level={stock.level} quantity={stock.quantity} />
          </td>
          <td className={`${cell} money text-right font-semibold`}>{prices?.excl ?? '\u2013'}</td>
          <td className={`${cell} money text-right text-muted`}>{prices?.incl ?? '\u2013'}</td>
          <td className={cell}>
            <ProductStatusBadge status={product.status} />
          </td>
        </tr>
      </tbody>
      {expandable && (
        <tbody id={variantsId} hidden={!expanded} className="border-b border-well bg-background">
          {variants.map((variant) => (
            <tr key={variant.id} className="h-12 border-t border-well">
              <td className={cell} />
              <th scope="row" className={`${cell} pl-8 text-left font-normal`}>
                {variant.name ?? 'Default'}
              </th>
              <td className={`${cell} text-muted`}>{variant.sku}</td>
              <td className={`${cell} text-right`}>
                <StockBadge
                  level={variantStock(variant)}
                  quantity={variant.track_inventory ? variant.stock_on_hand : null}
                />
              </td>
              <td className={`${cell} money text-right font-semibold`}>
                {formatCents(variant.price_cents)}
              </td>
              <td className={`${cell} money text-right text-muted`}>
                {formatCents(inclVatCents(variant.price_cents, product.tax_rate_bps))}
              </td>
              <td className={cell} />
            </tr>
          ))}
        </tbody>
      )}
    </>
  )
}
