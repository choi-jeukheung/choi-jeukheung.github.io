import { getCategoryName } from '@/data/recipeCategories'
import Link from '@/components/ui/Link'

interface Props {
  category: string
}

const Category = ({ category }: Props) => {
  const categoryName = getCategoryName(category)
  return (
    <Link
      href={`/recipe/category/${category}`}
      className="badge-soft hover:bg-primary-100 dark:hover:bg-primary-900 mr-1 min-h-8"
    >
      {categoryName}
    </Link>
  )
}

export default Category
