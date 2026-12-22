'use client'
import { cn } from '@/utilities/cn'
import useClickableCard from '@/utilities/useClickableCard'
import Link from 'next/link'
import React from 'react'

import type { ArchivePost } from '@/components/CollectionArchive'

import Image from 'next/image'

export const CardModule: React.FC<{
  alignItems?: 'center'
  className?: string
  doc?: ArchivePost
  relationTo?: 'posts'
  showCategories?: boolean
  title?: string
}> = (props) => {
  const { card, link } = useClickableCard({})
  const { className, doc, relationTo, title: titleFromProps } = props

  const { slug, meta, title, service, year } = doc || {}
  const { description, image: metaImage } = meta || {}
  const metaImageDoc =
    metaImage && typeof metaImage === 'object'
      ? (metaImage as { url?: string | null; alt?: string | null })
      : null

  const titleToUse = titleFromProps || title
  const sanitizedDescription = description?.replace(/\s/g, ' ') // replace non-breaking space with white space
  const href = `/${relationTo}/${slug}`

  return (
    <article
      className={cn(
        'relative flex w-full flex-col rounded-3xl bg-neutral-50/20 p-6 ring-1 ring-neutral-950/10 transition hover:bg-neutral-50 sm:p-8 dark:bg-transparent dark:ring-white/10 dark:hover:bg-card',
        className,
      )}
      ref={card.ref}
    >
      <div className="relative w-full">
        {!metaImage && <div className="">No image</div>}
        {metaImageDoc && (
          <div className="h-[48px] w-auto relative">
            <Image
              className="object-contain object-left dark:brightness-0 dark:invert"
              src={metaImageDoc.url || ''}
              alt={metaImageDoc.alt || ''}
              fill
              sizes="(max-width: 639px) calc(100vw - 48px), (max-width: 1023px) calc(50vw - 64px), 320px"
            />
          </div>
        )}
      </div>
      <div className=" mt-8 flex flex-wrap gap-x-2 text-sm">
        {year && <time className="font-semibold text-neutral-600 dark:text-neutral-400">{year}</time>}
        {service && <><span className="" aria-hidden="true">/</span><span className="text-neutral-600 dark:text-neutral-400">{service}</span></>}
      </div>
      <div className="mt-auto">
        {titleToUse && (
          <div className="">
            <h3 className="mt-6 font-display text-2xl font-semibold">
              <Link className="" href={href} ref={link.ref}>
                <span className="absolute inset-0 rounded-3xl"></span>
                {titleToUse}
              </Link>
            </h3>
            {/*{intro && <RichText className="mt-4 text-neutral-600" content={intro} enableGutter={false}/>}*/}
          </div>
        )}
        {description && <div className="mt-4 text-neutral-600 dark:text-neutral-400">{description && <p>{sanitizedDescription}</p>}</div>}
      </div>
    </article>
  )
}
