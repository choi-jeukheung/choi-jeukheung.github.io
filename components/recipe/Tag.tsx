import Link from 'next/link'
import { slug } from 'github-slugger'
interface Props {
  text: string
}

const Tag = ({ text }: Props) => {
  return (
    <Link
      href={`/tags/${slug(text)}`}
      className="badge-soft hover:bg-primary-100 dark:hover:bg-primary-900 mr-1 min-h-8"
    >
      {text.split(' ').join('-')}
    </Link>
  )
}

export default Tag
