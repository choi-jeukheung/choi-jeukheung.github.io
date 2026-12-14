import React from 'react'

export default function ProductCard({ image, title, description, link }) {
  return (
    <aside
      aria-label="관련 식재료"
      className="not-prose my-5 rounded-2xl border border-gray-200 bg-gray-50 p-4 dark:border-neutral-700 dark:bg-neutral-900"
    >
      <div className="flex items-start gap-3 sm:gap-5">
        <img
          src={image}
          alt=""
          width={96}
          height={96}
          loading="lazy"
          className="h-20 w-20 shrink-0 rounded-xl bg-white object-contain sm:h-24 sm:w-24"
        />
        <div className="min-w-0 flex-1">
          <p className="text-sm leading-6 font-bold text-gray-900 dark:text-neutral-100">{title}</p>
          <p className="mt-1 text-sm leading-6 text-gray-600 dark:text-neutral-300">
            {description}
          </p>
        </div>
      </div>
      <a
        href={link}
        target="_blank"
        rel="noopener noreferrer sponsored nofollow"
        aria-label={`${title} — 쿠팡에서 제품 보기 (새 창)`}
        className="mt-4 flex min-h-11 items-center justify-center rounded-xl bg-gray-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-gray-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 dark:bg-white dark:text-gray-900 dark:hover:bg-gray-200"
      >
        쿠팡에서 제품 보기{' '}
        <span aria-hidden="true" className="ml-2">
          ↗
        </span>
        <span className="sr-only"> (새 창)</span>
      </a>
    </aside>
  )
}
