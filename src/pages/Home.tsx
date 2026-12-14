import { useEffect } from 'react'
import { Head } from 'vite-react-ssg'
import { SEO, ORG, CONTACT, COPY } from '../content/getContent'
import { PreviewRibbon } from '../components/PreviewRibbon'
import { SiteNav } from '../components/SiteNav'
import { CoverSection } from '../sections/CoverSection'
import { AboutSection } from '../sections/AboutSection'
import { PeopleSection } from '../sections/PeopleSection'
import { RunwaySection } from '../sections/RunwaySection'
import { LegacySection } from '../sections/LegacySection'
import { GallerySection } from '../sections/GallerySection'
import { JoinSection } from '../sections/JoinSection'
import { Plate } from '../components/Plate'
import { IMG } from '../content/images'
import { startEffects } from '../motion/effects'
import { BeyondManilaSection } from '../sections/BeyondManilaSection'
import { FiftySection } from '../sections/FiftySection'
import { FooterSection } from '../sections/FooterSection'
import { ensureGsap } from '../motion/gsap'
import { scrollToHash, startLenis } from '../motion/lenis'

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: ORG.name,
  url: `${SEO.siteUrl}/`,
  logo: `${SEO.siteUrl}/images/brand/ff-mark.svg`,
  foundingDate: '1977-09-19',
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
    const stopFx = startEffects()
    // Measure once more when fonts and late images have settled the layout.
    const { ScrollTrigger } = ensureGsap()
    let t = 0
    const refresh = () => { clearTimeout(t); t = window.setTimeout(() => ScrollTrigger.refresh(), 200) }
    document.fonts?.ready.then(refresh)
    window.addEventListener('load', refresh)
    return () => {
      document.removeEventListener('click', onClick)
      window.removeEventListener('load', refresh)
      stopFx()
    }
  }, [])

  return (
    <>
      <Head>
        <title>{SEO.title}</title>
        <meta name="description" content={SEO.description} />
        <meta property="og:title" content={SEO.title} />
        <meta property="og:description" content={SEO.description} />
        <link rel="canonical" href={`${SEO.siteUrl}/`} />
        <meta property="og:site_name" content="Fashion Forte" />
        <meta property="og:url" content={`${SEO.siteUrl}/`} />
        <meta property="og:image" content={`${SEO.siteUrl}${SEO.ogImage}`} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content={SEO.ogImageAlt} />
        <meta property="og:type" content="website" />
        <meta property="og:locale" content="en_PH" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={SEO.title} />
        <meta name="twitter:description" content={SEO.description} />
        <meta name="twitter:image" content={`${SEO.siteUrl}${SEO.ogImage}`} />
        <link rel="preload" as="image" href="/images/runway-poster.webp" fetchPriority="high" />
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Head>
      <a href="#about" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[90] focus:bg-white focus:px-4 focus:py-2 focus:text-black">
        Skip to content
      </a>
      <PreviewRibbon />
      <SiteNav />
      <main>
        <CoverSection />
        <AboutSection />
        <Plate image={IMG.stageSet} caption={COPY.plates.room.caption} line={COPY.plates.room.line} />
        <PeopleSection />
        <RunwaySection />
        <LegacySection />
        <Plate image={IMG.curtainCall2} caption={COPY.plates.bows.caption} line={COPY.plates.bows.line} />
        <BeyondManilaSection />
        <GallerySection />
        <Plate image={IMG.whiteTrio} caption={COPY.plates.white.caption} line={COPY.plates.white.line} />
        <JoinSection />
        <FiftySection />
      </main>
      <FooterSection />
    </>
  )
}
