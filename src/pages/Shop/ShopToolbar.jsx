// Shop-Toolbar: Filters button (mobile) · result count · sort
import SortSelect from '../../components/SortSelect'

export default function ShopToolbar({ count, sort, onSort, onOpenFilters }) {
  return (
    <div className="mb-4 flex items-center gap-3 md:mb-5">
      <button className="btn btn-ghost btn-sm md:hidden" onClick={onOpenFilters}><i className="fa-solid fa-sliders" /> Filters</button>
      <span className="muted text-sm">{count} {count === 1 ? 'item' : 'items'}</span>
      <SortSelect value={sort} onChange={onSort} />
    </div>
  )
}
