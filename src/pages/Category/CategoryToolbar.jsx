// Category-Toolbar: sub-category chips · result count · sort
import SortSelect from '../../components/SortSelect'

export default function CategoryToolbar({ category, subcategory, onSubcategory, count, sort, onSort }) {
  return (
    <div className="mt-2 mb-5 flex flex-wrap items-center gap-3 md:mt-4">
      <div className="chips-row min-w-0 max-w-full" role="group" aria-label="Sub-categories">
        <button className={subcategory === '' ? 'chip active' : 'chip'} onClick={() => onSubcategory('')}>
          All {category.shortName.toLowerCase()}
        </button>
        {category.subcategories.map((name) => (
          <button key={name} className={subcategory === name ? 'chip active' : 'chip'} onClick={() => onSubcategory(name)}>{name}</button>
        ))}
      </div>
      <span className="muted hidden text-sm md:inline">{count} {count === 1 ? 'item' : 'items'}</span>
      <SortSelect value={sort} onChange={onSort} />
    </div>
  )
}
