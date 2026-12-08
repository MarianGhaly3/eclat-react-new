import { useState } from 'react'
import Drawer, { DrawerHead } from '../../components/Drawer'
import useShopFilters from './useShopFilters'
import ShopHero from './ShopHero'
import ShopQuickCats from './ShopQuickCats'
import ShopFilters from './ShopFilters'
import ShopToolbar from './ShopToolbar'
import ShopGrid from './ShopGrid'

export default function Shop() {
  const filters = useShopFilters()
  const [filtersOpen, setFiltersOpen] = useState(false) // the mobile filter drawer
  const { results } = filters

  return (
    <div className="container-x pt-4 md:pt-5">
      <ShopHero />
      <ShopQuickCats filters={filters} />

      <div className="grid gap-8 md:grid-cols-[260px_minmax(0,1fr)]">
        {/* Shop-Side (desktop column) */}
        <aside className="hidden self-start md:sticky md:top-[96px] md:block" aria-label="Filters">
          <ShopFilters filters={filters} />
        </aside>

        <div>
          <ShopToolbar count={results.length} sort={filters.sort} onSort={filters.setSort} onOpenFilters={() => setFiltersOpen(true)} />
          <ShopGrid products={results} onReset={filters.reset} />
        </div>
      </div>

      {/* Shop-Side (mobile drawer) */}
      <Drawer open={filtersOpen} onClose={() => setFiltersOpen(false)}>
        <DrawerHead title="Filters" onClose={() => setFiltersOpen(false)} />
        <div className="drawer-body"><ShopFilters filters={filters} /></div>
        <div className="drawer-foot">
          <button className="btn btn-primary btn-block" onClick={() => setFiltersOpen(false)}>Show {results.length} items</button>
        </div>
      </Drawer>
    </div>
  )
}
