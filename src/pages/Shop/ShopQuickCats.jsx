// Shop-QuickCats: one-tap category chips (All · Eyewear · Earrings …)
export default function ShopQuickCats({ filters }) {
  const { categories, selectedCategories, setCategories } = filters
  const allActive = selectedCategories.length === 0

  return (
    <div className="chips-row mt-3.5 mb-6" role="group" aria-label="Quick category filter">
      <button className={allActive ? 'chip active' : 'chip'} onClick={() => setCategories([])}>All</button>
      {categories.map((category) => {
        const active = selectedCategories.length === 1 && selectedCategories[0] === category.id
        return (
          <button key={category.id} className={active ? 'chip active' : 'chip'} onClick={() => setCategories([category.id])}>
            {category.name}
          </button>
        )
      })}
    </div>
  )
}
