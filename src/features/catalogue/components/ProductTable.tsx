import type { CatalogueProduct } from '../types'
import { ProductRows } from './ProductRows'

interface ProductTableProps {
  products: CatalogueProduct[]
  total: number
  storeSlug: string
}

const head = 'eyebrow px-3 py-3 first:pl-5 last:pr-5'

/** The product list. Scrolls sideways inside its card on narrow screens. */
export function ProductTable({ products, total, storeSlug }: ProductTableProps) {
  return (
    <div className="overflow-hidden rounded-card border border-border bg-surface shadow-card">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[880px] border-collapse text-sm">
          <caption className="sr-only">
            Products, {products.length} of {total}
          </caption>
          <colgroup>
            <col className="w-[72px]" />
            <col />
            <col className="w-[160px]" />
            <col className="w-[110px]" />
            <col className="w-[170px]" />
            <col className="w-[170px]" />
            <col className="w-[110px]" />
          </colgroup>
          <thead className="border-b border-border">
            <tr>
              <th className={head}>
                <span className="sr-only">Image</span>
              </th>
              <th className={`${head} text-left`}>Product</th>
              <th className={`${head} text-left`}>SKU</th>
              <th className={`${head} text-right`}>Stock</th>
              <th className={`${head} text-right`}>Price excl. VAT</th>
              <th className={`${head} text-right`}>Incl. VAT</th>
              <th className={`${head} text-left`}>Status</th>
            </tr>
          </thead>
          {products.map((product) => (
            <ProductRows key={product.id} product={product} storeSlug={storeSlug} />
          ))}
        </table>
      </div>
      <p className="border-t border-border px-5 py-3 text-[13px] font-medium text-muted">
        {products.length} of {total} products
      </p>
    </div>
  )
}
