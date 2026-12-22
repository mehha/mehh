'use client'

import React, { useLayoutEffect, useState } from 'react'

type InlineScriptProps = {
  id: string
  script: string
}

/**
 * An inline script that runs before the page is first painted.
 *
 * Next.js serves a page that calls notFound() as an empty error document and renders the page in
 * the browser. React never runs a <script> it creates in the browser (and warns about it in
 * development), so when the server HTML doesn't contain this script, its code runs from a layout
 * effect instead: still before first paint, and before effects such as Google Analytics loading.
 */
export const InlineScript: React.FC<InlineScriptProps> = ({ id, script }) => {
  // Decided once, before React changes the document. During hydration the server's tag is there.
  const [inServerHTML] = useState(
    () => typeof document === 'undefined' || document.getElementById(id) !== null,
  )

  useLayoutEffect(() => {
    if (inServerHTML) return

    // A script element made with DOM methods runs as soon as it is inserted.
    const element = document.createElement('script')
    element.text = script
    document.head.appendChild(element)
    element.remove()
  }, [inServerHTML, script])

  if (!inServerHTML) return null

  return <script dangerouslySetInnerHTML={{ __html: script }} id={id} />
}
