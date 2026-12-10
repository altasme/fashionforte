import { useEffect } from 'react'
import { Head } from 'vite-react-ssg'
import { SEO, ORG, CONTACT } from '../content/getContent'
import { PreviewRibbon } from '../components/PreviewRibbon'
import { SiteNav } from '../components/SiteNav'
import { CoverSection } from '../sections/CoverSection'
import { OrderOfShowSection } from '../sections/OrderOfShowSection'
import { JoinSection } from '../sections/JoinSection'
import { ArchiveSection } from '../sections/ArchiveSection'
import { SinceSection } from '../sections/SinceSection'
import { BeyondManilaSection } from '../sections/BeyondManilaSection'
import { FiftySection } from '../sections/FiftySection'
import { FooterSection } from '../sections/FooterSection'
import { ensureGsap } from '../motion/gsap'
import { scrollToHash, startLenis } from '../motion/lenis'

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: ORG.name,
  foundingDate: '1977',
  founder: { '@type': 'Person', name: ORG.founder },
  sameAs: [CONTACT.facebook],
}

export default function Home() {
  useEffect(() => {
    ensureGsap()
    startLenis()
    document.documentElement.classList.add('motion-ready')
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest('a')
      const href = a?.getAttribute('href')
      if (!a || !href || !href.startsWith('#') || href.length < 2) return
      if (e.defaultPrevented) return
      e.preventDefault()
      scrollToHash(href)
      history.replaceState(null, '', href)
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])

  return (
    <>
      <Head>
        <title>{SEO.title}</title>
        <meta name="description" content={SEO.description} />
        <meta property="og:title" content={SEO.title} />
        <meta property="og:description" content={SEO.description} />
        <meta property="og:image" content={SEO.ogImage} />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <link rel="preload" as="image" href="/images/runway-poster.webp" />
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Head>
      <a href="#show" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[90] focus:bg-white focus:px-4 focus:py-2 focus:text-black">
        Skip to the latest show
      </a>
      <PreviewRibbon />
      <SiteNav />
      <main>
        <CoverSection />
        <OrderOfShowSection />
        <JoinSection />
        <ArchiveSection />
        <SinceSection />
        <BeyondManilaSection />
        <FiftySection />
      </main>
      <FooterSection />
    </>
  )
}
