'use client'

import { useState } from 'react'
import Link from 'next/link'
import PageIntro from '@/components/layout/PageIntro'

type RecipeTag = { name: string; slug: string; count: number }

export default function TagExplorer({
  tags,
  recipeCount,
}: {
  tags: RecipeTag[]
  recipeCount: number
}) {
  const [query, setQuery] = useState('')
  const [showAll, setShowAll] = useState(false)
  const hasCommonTags = tags.some((tag) => tag.count > 1)
  const singleTagCount = tags.filter((tag) => tag.count === 1).length
  const [sort, setSort] = useState('count')
  const normalizedQuery = query.trim().replace(/^#/, '').normalize('NFC').toLocaleLowerCase('ko')
  const visibleTags = tags
    .filter((tag) => normalizedQuery || showAll || !hasCommonTags || tag.count > 1)
    .filter((tag) => tag.name.normalize('NFC').toLocaleLowerCase('ko').includes(normalizedQuery))
    .sort((a, b) =>
      sort === 'name'
        ? a.name.localeCompare(b.name, 'ko')
        : b.count - a.count || a.name.localeCompare(b.name, 'ko')
    )

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-0 sm:py-12">
      <PageIntro eyebrow="냉장고 속 재료로 시작해요" title="태그로 찾는 한 끼">
        재료나 메뉴를 골라 오늘의 레시피를 찾아보세요.
      </PageIntro>
      <div className="mt-8 mb-6 flex gap-2 text-sm font-bold">
        <span className="rounded-lg bg-gray-50 px-3 py-1.5 text-gray-600 dark:bg-gray-900/20 dark:text-gray-400">
          태그 {tags.length}개
        </span>
        <span className="rounded-lg bg-gray-50 px-3 py-1.5 text-gray-500 dark:bg-gray-800 dark:text-gray-400">
          레시피 {recipeCount}편
        </span>
      </div>

      <section aria-labelledby="tag-list-heading">
        <div className="mb-7 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="w-full sm:max-w-md">
            <label htmlFor="tag-search" className="mb-2 block text-sm font-semibold">
              어떤 재료나 메뉴를 찾으세요?
            </label>
            <div className="focus-within:border-primary-400 focus-within:ring-primary-400/20 flex items-center gap-3 rounded-2xl border border-gray-200 bg-white px-4 focus-within:ring-2 dark:border-gray-700 dark:bg-gray-900">
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                className="h-5 w-5 shrink-0 text-gray-400"
              >
                <circle cx="10.5" cy="10.5" r="6.5" />
                <path d="m16 16 4.5 4.5" />
              </svg>
              <input
                id="tag-search"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="예: 토마토, 파스타, 바질"
                className="min-w-0 flex-1 border-0 bg-transparent px-0 py-3.5 text-base text-gray-800 placeholder:text-gray-400 focus:ring-0 dark:text-gray-100"
              />
            </div>
          </div>
          <div className="flex items-center gap-3">
            <label htmlFor="tag-sort" className="text-sm text-gray-500 dark:text-gray-400">
              정렬
            </label>
            <select
              id="tag-sort"
              value={sort}
              onChange={(event) => setSort(event.target.value)}
              className="focus:border-primary-400 focus:ring-primary-400 rounded-xl border-gray-200 bg-white py-2.5 pr-9 pl-3 text-base dark:border-gray-700 dark:bg-gray-900"
            >
              <option value="count">레시피 많은 순</option>
              <option value="name">가나다순</option>
            </select>
          </div>
        </div>

        <div className="mb-4 flex items-baseline justify-between gap-4 border-b border-gray-100 pb-4 dark:border-gray-800">
          <h2 id="tag-list-heading" className="text-lg font-black">
            {normalizedQuery
              ? '검색한 태그'
              : showAll || !hasCommonTags
                ? '모든 태그'
                : '자주 쓰는 태그'}
          </h2>
          <p role="status" className="text-sm text-gray-500 dark:text-gray-400">
            {visibleTags.length}개의 키워드
          </p>
        </div>
        {visibleTags.length > 0 ? (
          <ul id="tag-results" className="grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-3">
            {visibleTags.map((tag) => (
              <li key={tag.slug}>
                <Link
                  href={`/tags/${tag.slug}`}
                  className="group flex h-full min-h-16 items-center gap-2 rounded-2xl border border-gray-100 bg-white p-3 shadow-sm transition-all hover:border-gray-200 hover:shadow-md dark:border-gray-800 dark:bg-gray-900 dark:hover:border-gray-900/40"
                >
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-bold break-words text-gray-800 dark:text-gray-100">
                      {tag.name}
                    </p>
                    <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                      레시피 {tag.count}편
                    </p>
                  </div>
                  <span
                    aria-hidden="true"
                    className="group-hover:text-primary-600 dark:group-hover:text-primary-400 text-gray-400"
                  >
                    ↗
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <div className="rounded-2xl bg-gray-50 px-6 py-14 text-center dark:bg-gray-900">
            <p className="text-lg font-semibold">
              {tags.length
                ? '아직 이 키워드로 남긴 요리가 없어요.'
                : '첫 번째 요리 노트를 준비하고 있어요.'}
            </p>
            <p className="mt-3 text-sm leading-6 text-gray-500 dark:text-gray-400">
              {tags.length
                ? '다른 재료나 메뉴 이름으로 찾아보세요.'
                : '레시피가 쌓이면 태그도 이곳에 모아둘게요.'}
            </p>
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="mt-6 rounded-xl bg-gray-50 px-5 py-3 text-sm font-bold text-gray-600 hover:bg-gray-100 dark:bg-gray-900/20 dark:text-gray-400 dark:hover:bg-gray-900/40"
              >
                검색 초기화
              </button>
            )}
          </div>
        )}
        {!normalizedQuery && hasCommonTags && singleTagCount > 0 && (
          <button
            type="button"
            aria-expanded={showAll}
            aria-controls="tag-results"
            onClick={() => setShowAll(!showAll)}
            className="mt-5 min-h-11 w-full rounded-xl border border-gray-200 px-4 py-3 text-sm font-semibold hover:bg-gray-50 dark:border-gray-700 dark:hover:bg-gray-900"
          >
            {showAll
              ? '자주 쓰는 태그만 보기'
              : `태그 더 보기 · 레시피 한 편인 태그 ${singleTagCount}개`}
          </button>
        )}
        <div className="mt-9 flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 pt-6 text-sm dark:border-gray-800">
          <p className="text-gray-500 dark:text-gray-400">아직 메뉴를 못 정했다면</p>
          <Link
            href="/recipe"
            className="hover:text-primary-600 dark:hover:text-primary-400 rounded-2xl border-2 border-gray-200 bg-white px-6 py-3 text-sm font-black text-gray-700 shadow-sm transition-all hover:border-gray-400 hover:shadow-md dark:border-gray-700 dark:bg-gray-900 dark:text-gray-300 dark:hover:border-gray-500"
          >
            전체 레시피 둘러보기 <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>
    </div>
  )
}
