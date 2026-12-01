interface CatalogueTabsProps {
  productCount: number | undefined
  serviceCount: number | undefined
}

/**
 * Products and Services. Services opens with the service editor, after the
 * backend supports multi-resource bookings; until then it shows its count.
 */
export function CatalogueTabs({ productCount, serviceCount }: CatalogueTabsProps) {
  return (
    <nav aria-label="Catalogue sections" className="flex gap-1 text-sm font-semibold">
      <span
        aria-current="page"
        className="border-b-2 border-accent px-2.5 pb-2.5 pt-2 text-accent-hover"
      >
        Products{productCount !== undefined && <span className="money ml-1.5">{productCount}</span>}
      </span>
      <span className="px-2.5 pb-2.5 pt-2 text-muted" title="Services are coming soon">
        Services{serviceCount !== undefined && <span className="money ml-1.5">{serviceCount}</span>}
      </span>
    </nav>
  )
}
