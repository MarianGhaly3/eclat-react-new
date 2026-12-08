// Product-Breadcrumb: Home / {Category} / {Product}
import Breadcrumb from '../../components/Breadcrumb'

export default function ProductBreadcrumb({ product, category }) {
  return (
    <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: category.name, to: `/category/${category.id}` }, { label: product.name }]} />
  )
}
