import Link from '@/components/Link'
import PageTitle from '@/components/PageTitle'
import SectionContainer from '@/components/SectionContainer'
import { BlogSEO } from '@/components/SEO'
import Tag from '@/components/Tag'
import siteMetadata from '@/data/siteMetadata'
import Comments from '@/components/comments'
import ScrollTopAndComment from '@/components/ScrollTopAndComment'
import readingTimeMax from '@/lib/utils/readingTimeMaxFormatter'
import formatDate from '@/lib/utils/formatDate'
import FontSwitch from '@/components/FontSwitch'
import useActiveHeading from '@/lib/useActiveHeading'
import { useEffect, useRef } from 'react'

const editUrl = (fileName) => `${siteMetadata.siteRepo}/blob/master/data/blog/${fileName}`

export default function PostLayout({ frontMatter, authorDetails, next, prev, toc, children }) {
  const { slug, fileName, date, title, tags, readingTime } = frontMatter
  const sidebarRef = useRef(null)
  const tocListRef = useRef(null)
  const activeIndex = useActiveHeading(toc, tocListRef)

  // keep the current entry visible when the sidebar scrolls on its own
  useEffect(() => {
    const sidebar = sidebarRef.current
    const link =
      activeIndex >= 0 && tocListRef.current?.querySelectorAll(':scope > li')[activeIndex]
    if (!sidebar || !link) return
    const s = sidebar.getBoundingClientRect()
    const l = link.getBoundingClientRect()
    if (l.top < s.top) sidebar.scrollTop -= s.top - l.top + 8
    else if (l.bottom > s.bottom) sidebar.scrollTop += l.bottom - s.bottom + 8
  }, [activeIndex])

  return (
    <SectionContainer>
      <BlogSEO
        url={`${siteMetadata.siteUrl}/blog/${slug}`}
        authorDetails={authorDetails}
        {...frontMatter}
      />
      <ScrollTopAndComment />
      <article>
        <div className="xl:divide-y xl:divide-gray-200 xl:dark:divide-gray-700">
          <header className="pt-6 xl:pb-6">
            <div className="space-y-1 text-center">
              <div>
                <PageTitle>{title}</PageTitle>
              </div>
              <dl className="space-y-10">
                <div>
                  <dt className="sr-only">Published on</dt>
                  <dd className="flex items-center justify-center text-base font-medium leading-6 text-gray-500 dark:text-gray-400">
                    <span>
                      <time dateTime={date}>{formatDate(date)}</time> •{' '}
                      {readingTimeMax(readingTime.text)}
                    </span>
                    <FontSwitch />
                  </dd>
                </div>
              </dl>
            </div>
          </header>
          <div
            className="divide-y divide-gray-200 pb-8 dark:divide-gray-700 xl:grid xl:grid-cols-4 xl:gap-x-6 xl:divide-y-0"
            style={{ gridTemplateRows: 'auto 1fr' }}
          >
            {/* spans both grid rows so the sticky sidebar can travel the full post height */}
            <div className="hidden xl:block xl:row-span-2 pt-6 xl:pt-11">
              <div
                ref={sidebarRef}
                className="sticky top-8 max-h-[calc(100vh-4rem)] overflow-y-auto sidebar-nav"
              >
                {/* Table of Contents */}
                {toc && toc.length > 0 && (
                  <div className="pb-4">
                    <h2 className="pb-1.5 text-[10px] font-bold uppercase tracking-wider text-gray-900 dark:text-gray-100">
                      On this page
                    </h2>
                    <nav>
                      <ul
                        ref={tocListRef}
                        className="relative border-l border-gray-200 dark:border-gray-700"
                      >
                        {/* reading progress: fills the track down to where the reader is */}
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute -left-px top-0 w-0.5 rounded-full bg-primary-500 shadow-[0_0_8px_1px_theme(colors.primary.500)] transition-[height] duration-150 ease-out dark:bg-primary-400 dark:shadow-[0_0_10px_1px_theme(colors.primary.400)]"
                          style={{ height: 'var(--toc-progress, 0px)' }}
                        />
                        {toc.map((heading, i) => {
                          const isActive = i === activeIndex
                          const isRead = i < activeIndex
                          return (
                            <li key={heading.url}>
                              <a
                                href={heading.url}
                                aria-current={isActive ? 'location' : undefined}
                                className={`block py-0.5 hover:text-primary-500 dark:hover:text-primary-400 transition-colors duration-300 line-clamp-2 ${
                                  heading.depth <= 2
                                    ? 'toc-top pl-3 text-xs font-medium'
                                    : 'pl-6 text-[11px]'
                                } ${
                                  isActive
                                    ? 'text-primary-500 dark:text-primary-400'
                                    : isRead
                                    ? 'text-gray-800 dark:text-gray-200'
                                    : heading.depth <= 2
                                    ? 'text-gray-600 dark:text-gray-400'
                                    : 'text-gray-400 dark:text-gray-500'
                                }`}
                              >
                                {heading.value}
                              </a>
                            </li>
                          )
                        })}
                      </ul>
                    </nav>
                  </div>
                )}

                {/* Tags */}
                {tags && (
                  <div className="border-t border-gray-200 dark:border-gray-700 py-4">
                    <h2 className="pb-1.5 text-[10px] font-bold uppercase tracking-wider text-gray-400 dark:text-gray-500">
                      Tags
                    </h2>
                    <div className="flex flex-wrap gap-y-1">
                      {tags.map((tag) => (
                        <Tag key={tag} text={tag} small />
                      ))}
                    </div>
                  </div>
                )}

                {/* Prev/Next navigation */}
                {(next || prev) && (
                  <div className="border-t border-gray-200 dark:border-gray-700 py-4 space-y-3">
                    {prev && (
                      <div>
                        <h2 className="text-[10px] font-bold uppercase tracking-wider text-gray-400 dark:text-gray-500">
                          Previous Article
                        </h2>
                        <div className="text-xs text-primary-500 hover:text-primary-600 dark:hover:text-primary-400">
                          <Link href={`/blog/${prev.slug}`}>{prev.title}</Link>
                        </div>
                      </div>
                    )}
                    {next && (
                      <div>
                        <h2 className="text-[10px] font-bold uppercase tracking-wider text-gray-400 dark:text-gray-500">
                          Next Article
                        </h2>
                        <div className="text-xs text-primary-500 hover:text-primary-600 dark:hover:text-primary-400">
                          <Link href={`/blog/${next.slug}`}>{next.title}</Link>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
                  <Link
                    href="/"
                    className="text-xs text-primary-500 hover:text-primary-600 dark:hover:text-primary-400"
                  >
                    &larr; Back to blog
                  </Link>
                </div>
              </div>
            </div>
            <div className="divide-y divide-gray-200 dark:divide-gray-700 xl:col-span-3 xl:row-span-2 xl:pb-0">
              <div className="prose max-w-none pt-10 pb-8 dark:prose-dark">{children}</div>
              <div className="pt-6 pb-6 text-sm text-gray-700 dark:text-gray-300">
                <Link href={editUrl(fileName)}>{'Fix a typo'}</Link>
              </div>
              <Comments frontMatter={frontMatter} />
            </div>

            {/* Mobile-only footer with tags and nav */}
            <footer className="xl:hidden">
              <div className="divide-gray-200 text-sm leading-5 dark:divide-gray-700 divide-y">
                {tags && (
                  <div className="py-4">
                    <h2 className="pb-1.5 text-[10px] font-bold uppercase tracking-wider text-gray-400 dark:text-gray-500">
                      Tags
                    </h2>
                    <div className="flex flex-wrap gap-y-1">
                      {tags.map((tag) => (
                        <Tag key={tag} text={tag} small />
                      ))}
                    </div>
                  </div>
                )}
                {(next || prev) && (
                  <div className="flex justify-between py-4">
                    {prev && (
                      <div>
                        <h2 className="text-[10px] font-bold uppercase tracking-wider text-gray-400 dark:text-gray-500">
                          Previous Article
                        </h2>
                        <div className="text-xs text-primary-500 hover:text-primary-600 dark:hover:text-primary-400">
                          <Link href={`/blog/${prev.slug}`}>{prev.title}</Link>
                        </div>
                      </div>
                    )}
                    {next && (
                      <div>
                        <h2 className="text-[10px] font-bold uppercase tracking-wider text-gray-400 dark:text-gray-500">
                          Next Article
                        </h2>
                        <div className="text-xs text-primary-500 hover:text-primary-600 dark:hover:text-primary-400">
                          <Link href={`/blog/${next.slug}`}>{next.title}</Link>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
              <div className="pt-4">
                <Link
                  href="/"
                  className="text-xs text-primary-500 hover:text-primary-600 dark:hover:text-primary-400"
                >
                  &larr; Back to blog
                </Link>
              </div>
            </footer>
          </div>
        </div>
      </article>
    </SectionContainer>
  )
}
