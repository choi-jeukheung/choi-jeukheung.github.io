'use client'

import { useState } from 'react'
import Link from '../ui/Link'
import Image from '../ui/Image'
import { formatDate } from 'pliny/utils/formatDate'
import siteMetadata from '@/data/siteMetadata'

interface Recipe {
  title: string
  slug: string
  time?: string
  difficulty: number
  summary?: string
  thumbnail?: string
}

interface Post {
  slug: string
  date: string
  title: string
  summary?: string
  tags: string[]
  difficulty: number
  time?: string
  thumbnail?: string
}

interface RecipeFeedProps {
  featuredRecipes: Recipe[]
  latestPosts: Post[]
}

function RecipeCard({ recipe }: { recipe: Recipe }) {
  return (
    <Link href={`/recipe/${recipe.slug}`} className="group block min-w-0">
      <div className="relative aspect-square overflow-hidden rounded-2xl bg-gray-100 dark:bg-gray-900">
        {recipe.thumbnail ? (
          <Image
            src={recipe.thumbnail}
            alt={recipe.title}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            width={400}
            height={400}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-5xl">🍳</div>
        )}
      </div>
      <div className="pt-3">
        <h3 className="group-hover:text-primary-600 dark:group-hover:text-primary-400 text-[15px] leading-5 font-bold break-words text-gray-900 transition-colors sm:text-base sm:leading-6 dark:text-white">
          {recipe.title}
        </h3>
        {recipe.time && <span className="badge-soft mt-1.5">{recipe.time}</span>}
        {recipe.summary && (
          <p className="mt-1 line-clamp-2 text-[13px] leading-5 text-gray-600 sm:text-sm sm:leading-relaxed dark:text-gray-400">
            {recipe.summary}
          </p>
        )}
      </div>
    </Link>
  )
}

function PostRow({ post }: { post: Post }) {
  return (
    <Link
      href={`/recipe/${post.slug}`}
      className="group flex gap-4 border-b border-gray-100 py-4 last:border-0 dark:border-gray-800"
    >
      {post.thumbnail && (
        <div className="h-20 w-20 flex-shrink-0 overflow-hidden rounded-xl sm:h-24 sm:w-24">
          <img
            src={post.thumbnail}
            alt={post.title}
            className="h-full w-full object-cover transition-transform group-hover:scale-105"
          />
        </div>
      )}
      <div className="flex min-w-0 flex-1 flex-col justify-center gap-1">
        <h3 className="group-hover:text-primary-600 dark:group-hover:text-primary-400 text-base leading-6 font-bold break-words text-gray-900 transition-colors dark:text-white">
          {post.title}
        </h3>
        {post.summary && (
          <p className="line-clamp-2 text-sm text-gray-500 dark:text-gray-400">{post.summary}</p>
        )}
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          {post.time && <span className="text-xs font-bold text-gray-500">{post.time}</span>}
          <time className="text-xs text-gray-400 sm:ml-auto">
            {formatDate(post.date, siteMetadata.locale)}
          </time>
        </div>
      </div>
    </Link>
  )
}

const feedTabs = [
  { value: 'featured', label: '추천 레시피' },
  { value: 'latest', label: '최신 레시피' },
] as const

export default function RecipeFeed({ featuredRecipes, latestPosts }: RecipeFeedProps) {
  const [tab, setTab] = useState<'featured' | 'latest'>('featured')
  const [featuredLimit, setFeaturedLimit] = useState(6)
  const visibleRecipes = tab === 'featured' ? featuredRecipes.slice(0, featuredLimit) : latestPosts

  return (
    <div>
      <div aria-label="레시피 보기 방식" className="switch-row" role="group">
        {feedTabs.map(({ value, label }) => (
          <button
            key={value}
            type="button"
            aria-pressed={tab === value}
            aria-controls="recipe-feed-results"
            onClick={() => setTab(value)}
          >
            {label}
          </button>
        ))}
      </div>

      <div id="recipe-feed-results" aria-live="polite">
        {visibleRecipes.length === 0 ? (
          <p className="py-12 text-center text-sm text-gray-500 dark:text-gray-400">
            {tab === 'featured' ? '아직 추천 레시피가 없습니다.' : '아직 등록된 레시피가 없습니다.'}
          </p>
        ) : tab === 'latest' ? (
          <div className="flex flex-col gap-3">
            {latestPosts.map((post) => (
              <PostRow key={post.slug} post={post} />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-x-3 gap-y-5 sm:gap-x-5 md:grid-cols-3">
            {visibleRecipes.map((recipe) => (
              <RecipeCard key={recipe.slug} recipe={recipe} />
            ))}
          </div>
        )}
      </div>

      {tab === 'featured' && featuredLimit < featuredRecipes.length && (
        <button
          type="button"
          onClick={() => setFeaturedLimit((limit) => limit + 6)}
          className="action-soft mt-5 w-full"
        >
          추천 더 보기 ({featuredRecipes.length - featuredLimit}개 남음)
        </button>
      )}

      {/* 더보기 */}
      <div className="mt-3 flex justify-center">
        <Link href="/recipe" className="action-main w-full sm:w-auto sm:px-10">
          모든 레시피 보기 →
        </Link>
      </div>
    </div>
  )
}
