import type { Metadata } from 'next'
import localFont from 'next/font/local'

const monaSans = localFont({ src: 'fonts/Mona-Sans.var.woff2' })
import React from 'react'

import { AdminBar } from '@/components/AdminBar'
import { Footer } from '@/Footer/Component'
import { Header } from '@/Header/Component'
import { GridPattern } from '@/components/StudioComponents/GridPattern'
import { LivePreviewListener } from '@/components/LivePreviewListener'
import { StructuredData } from '@/components/StructuredData'
import { CookieConsent } from '@/components/CookieConsent'
import { COOKIE_CONSENT_STORAGE_KEY } from '@/utilities/cookieConsent'
import { getCanonicalURL, getServerSideURL } from '@/utilities/getURL'
import { mergeOpenGraph } from '@/utilities/mergeOpenGraph'
import { NavigationSectionProvider } from '@/providers/NavigationSection'
import { ThemeProvider } from '@/providers/Theme'
import { defaultTheme, themeLocalStorageKey } from '@/providers/Theme/shared'
import { draftMode } from 'next/headers'

import './globals.css'

const googleConsentModeScript = `
window.dataLayer = window.dataLayer || [];
function gtag(){window.dataLayer.push(arguments);}

gtag('consent', 'default', {
  ad_storage: 'denied',
  ad_user_data: 'denied',
  ad_personalization: 'denied',
  analytics_storage: 'denied',
  wait_for_update: 500
});

try {
  if (window.localStorage.getItem('${COOKIE_CONSENT_STORAGE_KEY}') === 'accepted') {
    gtag('consent', 'update', {
      ad_storage: 'granted',
      ad_user_data: 'granted',
      ad_personalization: 'granted',
      analytics_storage: 'granted'
    });
  }
} catch {}
`

// Marks a stored consent choice before first paint so the prerendered cookie bar stays hidden.
const cookieConsentStateScript = `
try {
  var cookieConsent = window.localStorage.getItem('${COOKIE_CONSENT_STORAGE_KEY}');
  if (cookieConsent === 'accepted' || cookieConsent === 'declined') {
    document.documentElement.dataset.cookieConsent = cookieConsent;
  }
} catch {}
`

// Applies the stored theme, or else the OS preference, before first paint so prerendered pages
// don't flash the wrong theme.
const themeScript = `
try {
  var theme = window.localStorage.getItem('${themeLocalStorageKey}');
  if (theme !== 'light' && theme !== 'dark') {
    theme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : '${defaultTheme}';
  }
  document.documentElement.setAttribute('data-theme', theme);
} catch {}
`

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const { isEnabled } = await draftMode()

  const organizationURL = getCanonicalURL('/')

  return (
    <html className={monaSans.className} lang="et" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} id="theme-init" />
        <script
          dangerouslySetInnerHTML={{ __html: googleConsentModeScript }}
          id="google-consent-mode-default"
        />
        <script
          dangerouslySetInnerHTML={{ __html: cookieConsentStateScript }}
          id="cookie-consent-state"
        />
        <link href="/favicon.ico" rel="icon" sizes="32x32" />
        <link href="/favicon.svg" rel="icon" type="image/svg+xml" />
        <StructuredData
          data={[
            {
              '@context': 'https://schema.org',
              '@type': 'Organization',
              '@id': `${organizationURL}#organization`,
              name: 'Mehh Meedia OÜ',
              url: organizationURL,
              logo: getCanonicalURL('/favicon.svg'),
              email: 'info@mehh.ee',
              telephone: '+37256577769',
            },
            {
              '@context': 'https://schema.org',
              '@type': 'WebSite',
              '@id': `${organizationURL}#website`,
              name: 'Mehh Meedia OÜ',
              alternateName: 'Mehh Meedia',
              publisher: {
                '@id': `${organizationURL}#organization`,
              },
              url: organizationURL,
            },
          ]}
        />
      </head>
      <body>
        <ThemeProvider>
          <NavigationSectionProvider>
            <a
              className="fixed left-4 top-4 z-50 -translate-y-24 rounded-md bg-neutral-950 px-4 py-2 text-sm font-semibold text-white transition-transform focus:translate-y-0 dark:bg-white dark:text-neutral-950"
              href="#main-content"
            >
              Liigu põhisisu juurde
            </a>
            <AdminBar
              adminBarProps={{
                preview: isEnabled,
              }}
            />
            {isEnabled && <LivePreviewListener />}

            <Header />

            <GridPattern
              className="absolute inset-x-0 -top-14 -z-10 h-[1000px] w-full fill-neutral-50 stroke-neutral-950/5 [mask-image:linear-gradient(to_bottom_left,white_40%,transparent_50%)] dark:stroke-white/5"
              yOffset={-96}
              interactive
            />

            <main id="main-content" tabIndex={-1}>
              {children}
            </main>
            <Footer />
          </NavigationSectionProvider>
          <CookieConsent />
        </ThemeProvider>
      </body>
    </html>
  )
}

export const metadata: Metadata = {
  metadataBase: new URL(getServerSideURL()),
  openGraph: mergeOpenGraph(),
  twitter: {
    card: 'summary_large_image',
    creator: 'Mehh Meedia OÜ',
  },
}
