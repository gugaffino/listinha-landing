import RevealObserver from '../../../../components/RevealObserver'
import { BrandIcon } from '../../../../components/Icon'
import SiteNav from '../../../../components/SiteNav'

export const metadata = {
  title: 'What Is Gin? Types, How to Serve It, and What to Buy',
  description: 'Gin is grain spirit redistilled with juniper and botanicals. What it is, the main styles like London Dry, how to build a gin and tonic, and how to store it.',
  alternates: {
    canonical: 'https://www.miseemcasa.com.br/en/blog/o-que-e-gim',
    languages: {
      pt: 'https://www.miseemcasa.com.br/pt/blog/o-que-e-gim',
      en: 'https://www.miseemcasa.com.br/en/blog/o-que-e-gim',
      es: 'https://www.miseemcasa.com.br/es/blog/o-que-e-gim',
      'x-default': 'https://www.miseemcasa.com.br/pt/blog/o-que-e-gim',
    },
  },
  openGraph: {
    title: 'What Is Gin? Types, How to Serve It, and What to Buy',
    description: 'Gin is grain spirit redistilled with juniper and botanicals. What it is, the main styles like London Dry, how to build a gin and tonic, and how to store it.',
    type: 'article',
    url: 'https://www.miseemcasa.com.br/en/blog/o-que-e-gim',
    images: [
      {
        url: 'https://images.pexels.com/photos/8551435/pexels-photo-8551435.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630',
        width: 1200,
        height: 630,
        alt: 'Cocktails with citrus twists and fresh herbs served in glasses — gin and tonic style',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'What Is Gin? Types, How to Serve It, and What to Buy',
    description: 'Gin is grain spirit redistilled with juniper and botanicals. What it is, the main styles like London Dry, how to build a gin and tonic, and how to store it.',
    images: ['https://images.pexels.com/photos/8551435/pexels-photo-8551435.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630'],
  },
}

export const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'What is gin, exactly?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Gin is a distilled spirit made from neutral grain alcohol that gets redistilled with juniper berries and other botanicals. Juniper is the one non-negotiable ingredient — without it, a spirit cannot legally be called gin, no matter what else goes into the recipe.',
      },
    },
    {
      '@type': 'Question',
      name: "What's the difference between gin and vodka?",
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Vodka is filtered and rectified to stay as neutral as possible, with no dominant flavor. Gin starts from a similar base but goes through another distillation with juniper and botanicals specifically to gain flavor. Vodka is the blank canvas; gin already has a personality before you mix anything into it.',
      },
    },
    {
      '@type': 'Question',
      name: 'Does gin go bad or expire?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Practically speaking, no. As a high-proof distilled spirit, gin does not spoil the way wine or beer does. Sealed or open, stored away from light and heat, it holds its quality for years. It can lose some aromatic intensity over a long time, but it will not turn or sour.',
      },
    },
    {
      '@type': 'Question',
      name: "What's gin's alcohol content?",
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Most bottles run 37.5%-50% ABV, with the bulk sitting around 40-47%. Navy strength versions go up to 57% or higher. EU law requires a minimum of 37.5% ABV for a spirit to legally carry the London Dry Gin name.',
      },
    },
    {
      '@type': 'Question',
      name: 'Is gin high in calories?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'A straight 1.5oz shot of gin has about 97 calories, with zero carbs and zero sugar — it is distilled, so there is no sugary residue left behind. What actually adds calories to a gin and tonic is regular tonic water, which is loaded with sugar. Swapping in a diet or zero-sugar tonic cuts most of the calories.',
      },
    },
    {
      '@type': 'Question',
      name: 'How do you build a proper gin and tonic?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Classic ratio: 1 part gin to 2-3 parts cold tonic water. Fill the glass with plenty of ice first, then the gin, then the tonic last, poured gently so it keeps its fizz. Finish with a citrus peel or herb garnish that matches the gin’s own botanicals.',
      },
    },
    {
      '@type': 'Question',
      name: 'Which gin should a beginner buy first?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'A well-balanced London Dry is the safest starting point — clean flavor, juniper present without going overboard, and it pairs with almost any tonic water. Once you know that profile, it is easier to branch out into a more floral or citrus-forward contemporary gin.',
      },
    },
  ],
}

export const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'What Is Gin? Types, How to Serve It, and What to Buy',
  description: 'Gin is grain spirit redistilled with juniper and botanicals. What it is, the main styles like London Dry, how to build a gin and tonic, and how to store it.',
  image: 'https://images.pexels.com/photos/8551435/pexels-photo-8551435.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630',
  datePublished: '2026-09-30',
  dateModified: '2026-09-30',
  author: {
    '@type': 'Person',
    name: 'Gus',
    url: 'https://www.miseemcasa.com.br',
  },
  publisher: {
    '@type': 'Organization',
    name: 'Mise',
    url: 'https://www.miseemcasa.com.br',
    logo: {
      '@type': 'ImageObject',
      url: 'https://listinha-puce.vercel.app/icons/icon-192.png',
      width: 192,
      height: 192,
    },
  },
  mainEntityOfPage: {
    '@type': 'WebPage',
    '@id': 'https://www.miseemcasa.com.br/en/blog/o-que-e-gim',
  },
}

export const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.miseemcasa.com.br' },
    { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://www.miseemcasa.com.br/en/blog' },
    { '@type': 'ListItem', position: 3, name: 'Gin', item: 'https://www.miseemcasa.com.br/en/blog/o-que-e-gim' },
  ],
}

export default function GinEn() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <RevealObserver />

      <a href="#main-content" className="skip-link">Skip to content</a>

      <SiteNav />

      <main id="main-content" className="blog-page">

        <nav className="breadcrumb" aria-label="You are here">
          <ol className="breadcrumb-nav">
            <li><a href="/">Home</a></li>
            <li aria-hidden="true" className="breadcrumb-sep">/</li>
            <li><a href="/en/blog">Blog</a></li>
            <li aria-hidden="true" className="breadcrumb-sep">/</li>
            <li className="breadcrumb-current" aria-current="page">Gin</li>
          </ol>
        </nav>

        <div className="blog-header reveal">
          <div className="blog-meta">
            <span className="blog-meta-author">Gus</span>
            <span className="blog-meta-sep">·</span>
            <time className="blog-date" dateTime="2026-09-30">Sep 30, 2026</time>
            <span className="blog-meta-sep">·</span>
            <span className="blog-read">7 min read</span>
            <span className="blog-meta-sep">·</span>
            <a href="/en/blog" className="blog-meta-link">Blog</a>
          </div>

          <h1 className="blog-h1">
            Gin, Explained: From Juniper to the Glass
          </h1>
          <p className="blog-desc">
            Everyone orders &quot;a gin and tonic&quot; at the bar. Fewer people can explain what separates a London Dry from a contemporary gin, or why juniper is non-negotiable while vodka does not count as a substitute. Here is the useful version: what gin is, the main types, how to serve it, and what to actually buy.
          </p>

          <div className="answer-box">
            <p>
              <strong>Gin</strong> is a high-proof distilled spirit made from neutral grain alcohol that gets redistilled with <strong>juniper berries</strong> — without juniper, it is not gin, full stop.
              Other botanicals like citrus peel, coriander seed, and angelica root round out the flavor.
              ABV usually falls between 37.5% and 50%, and the most common way to drink it is still the classic gin and tonic.
            </p>
          </div>

          <img
            src="https://images.pexels.com/photos/8551435/pexels-photo-8551435.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630"
            alt="Cocktails with citrus twists and fresh herbs served in glasses — gin and tonic style"
            className="blog-hero-img"
            width="1200"
            height="630"
            loading="eager"
          />
          <p className="blog-img-credit">Photo: Dasha Klimova / Pexels</p>
        </div>

        <article className="prose">

          <nav className="toc" aria-label="Article contents">
            <p className="toc-title">In this article</p>
            <ol className="toc-list">
              <li><a href="#what-is-it">What gin is</a></li>
              <li><a href="#gin-vs-vodka">Gin vs. vodka: what actually differs</a></li>
              <li><a href="#juniper-botanicals">Juniper and botanicals: where the flavor comes from</a></li>
              <li><a href="#types">Types of gin</a></li>
              <li><a href="#how-to-serve">How to serve: gin and tonic and other drinks</a></li>
              <li><a href="#buying-storing">How to buy and store it</a></li>
              <li><a href="#faq">FAQ</a></li>
            </ol>
          </nav>

          {/* WHAT IS IT */}
          <h2 id="what-is-it">What gin is</h2>

          <p>
            Gin starts as neutral grain alcohol — usually barley, corn, or wheat — and goes through a second distillation alongside juniper berries and other botanicals. That second pass is what turns a flavorless base spirit into something with an identity. The rule is simple: no juniper, no gin. A recipe can have a hundred other ingredients, but juniper is the only mandatory one.
          </p>
          <p>
            The story goes back to 17th-century Holland, where a spirit called jenever started out as a medicinal tonic before becoming a table habit. The version most people know today took shape in England, which adopted the spirit, simplified the recipe, and turned it into something as culturally British as afternoon tea.
          </p>
          <p>
            On the palate, gin is dry, herbal, and slightly peppery — a direct result of juniper, which tastes something like pine crossed with black pepper. It is not sweet by default; any softness you taste in a gin cocktail is coming from the mixer, not the spirit itself.
          </p>
          <p>
            In most liquor stores, it falls into three rough price bands: affordable mainstream brands (around $15-25), mid-tier imports (around $25-40), and premium or small-batch craft gins (above $40). The price gap usually reflects the quality of the botanicals and the distillation process, not the alcohol content.
          </p>

          {/* GIN VS VODKA */}
          <h2 id="gin-vs-vodka">Gin vs. vodka: what actually differs</h2>

          <p>
            The mix-up happens because both spirits start from a similar place: distilled grain alcohol, high proof, clear in the glass. The difference is what happens next.
          </p>
          <p>
            Vodka gets filtered and rectified specifically to strip out flavor — the more neutral it tastes, the more technically prized it is. It is the blank base, built to disappear into whatever you mix it with.
          </p>
          <p>
            Gin starts from a similar place but goes the opposite direction: it gets redistilled with juniper and botanicals specifically to gain a distinct flavor. A gin and tonic tastes like gin. A vodka and tonic tastes mostly like tonic. That is the practical difference when you are standing in front of the shelf.
          </p>
          <p>
            Quick rule: if a recipe wants a neutral base that will not compete with the other flavors, like a fruity cocktail, vodka does the job. If the drink is built around the base spirit&apos;s own flavor, like a classic gin and tonic, only gin delivers that.
          </p>

          {/* JUNIPER AND BOTANICALS */}
          <div className="h2-img-block">
            <img
              src="https://images.pexels.com/photos/36630828/pexels-photo-36630828.jpeg?auto=compress&cs=tinysrgb&w=760&h=380"
              alt="Two gin and tonic glasses with ice and mixed berries in a bar setting"
              className="blog-inline-img"
              width="760"
              height="380"
              loading="lazy"
            />
            <p className="blog-img-credit">Photo: Mohamed Olwy / Pexels</p>
          </div>

          <h2 id="juniper-botanicals" className="img-above">Juniper and botanicals: where the flavor comes from</h2>

          <p>
            Juniper is the small blue-purple berry-like cone of a coniferous shrub. On its own, it tastes resinous, part pine, part black pepper — too intense to eat straight, but exactly right when distilled with neutral alcohol. It is the one ingredient every gin recipe is legally required to include.
          </p>
          <p>
            Around that juniper base, every distillery builds its own botanical mix: orange or lemon peel for citrus notes, coriander seed for an earthy edge, angelica and orris root to anchor the aroma, cinnamon or cardamom for spice. Some brands use six botanicals. Others use fifteen or more.
          </p>
          <p>
            It is that botanical blend, not juniper alone, that separates a floral gin from a citrus-forward one, or a classic dry style from a sweeter contemporary one. Reading the label before buying already tells you a lot: if it calls out &quot;citrus-forward&quot; or &quot;floral&quot; or &quot;spice-driven,&quot; that is where the flavor is going to lean.
          </p>
          <p>
            In practice: if you like a drier, more herbal cocktail, look for a gin where juniper is front and center. If you prefer something softer, look for gins built around orange peel, cucumber, or floral botanicals.
          </p>

          {/* TYPES */}
          <h2 id="types">Types of gin</h2>

          <p>
            <strong>London Dry Gin.</strong> The best-selling style and the safest starting point for beginners. It follows strict rules: every flavor has to come from the distillation with botanicals, with no flavoring or sugar added afterward. The result is a dry gin with juniper up front and clean citrus notes.
          </p>
          <p>
            <strong>Old Tom Gin.</strong> An older, slightly sweeter style that was common before London Dry became the standard. It nearly disappeared during the 20th century but came back as a bartender favorite for classic cocktails that call for a softer edge.
          </p>
          <p>
            <strong>Plymouth Gin.</strong> Made at a single distillery in Plymouth, England — it is practically a protected regional style at this point. Earthier profile, less citrus-forward than London Dry, with a slight sweetness from the root botanicals.
          </p>
          <p>
            <strong>Contemporary or botanical-forward gin.</strong> The category that has exploded in recent years: cucumber gin, lavender gin, berry gin, rose gin. Juniper is still there because it has to be, but it shares the spotlight with other botanicals. Most of the newer craft gins on the market fall into this bucket.
          </p>
          <p>
            <strong>Navy strength.</strong> Same base spirit as any gin, but bottled at a much higher proof — 57% ABV or more. The name comes from British naval tradition: sailors tested whether gunpowder would still ignite after being soaked in gin, and if it did, the spirit was considered &quot;navy proof.&quot;
          </p>
          <p>
            Sloe gin does not belong on this list because, technically, it is not gin at all — it is a liqueur made by steeping gin with sloe berries and sugar. Sweeter, fuller-bodied, good sipped neat or in cocktails that want less bitterness.
          </p>

          {/* HOW TO SERVE */}
          <div className="h2-img-block">
            <img
              src="https://images.pexels.com/photos/24868933/pexels-photo-24868933.jpeg?auto=compress&cs=tinysrgb&w=760&h=380"
              alt="A gin and tonic with a garnish on a marble table"
              className="blog-inline-img"
              width="760"
              height="380"
              loading="lazy"
            />
            <p className="blog-img-credit">Photo: Kadir Avşar / Pexels</p>
          </div>

          <h2 id="how-to-serve" className="img-above">How to serve: gin and tonic and other drinks</h2>

          <p>
            Gin and tonic is by far the most common way people drink it, and the classic ratio is simple: 1 part gin to 2-3 parts cold tonic water. Fill the glass with ice first — a lot of ice, not three cubes — then the gin, then the tonic last, poured gently down the side so it keeps its fizz.
          </p>
          <p>
            The garnish is not decoration for its own sake — it reinforces botanicals already in the gin. Lemon peel works with citrus-forward gins. Cucumber slices pair well with more floral styles. Fresh rosemary or a juniper sprig backs up a classic London Dry. Simple rule: match, do not compete.
          </p>
          <p>
            Beyond gin and tonic, gin shows up in classic cocktails like the Negroni (equal parts gin, Campari, and sweet vermouth) and the Martini (gin and dry vermouth, barely diluted). Both want a neutral, dry gin — a solid London Dry handles either one well.
          </p>
          <p>
            If you are hosting a dinner or happy hour, it is worth putting the gin, tonic, and garnish straight on the <a href="/en/funcionalidades/lista-de-compras">shopping list</a> before heading to the store — nothing worse than having gin on hand and no lime when it is time to pour.
          </p>

          {/* BUYING AND STORING */}
          <h2 id="buying-storing">How to buy and store it</h2>

          <p>
            Gin is sold at pretty much any liquor store, grocery store with a spirits section, or supermarket, usually next to vodka and whiskey. Mainstream brands offer solid everyday value; imports and craft gins are worth it once you want to explore different flavor profiles.
          </p>
          <p>
            Unlike wine, gin needs no special care. Store the bottle upright, away from direct sunlight and excess heat — a cabinet or the{' '}
            <a href="/en/funcionalidades/despensa">pantry</a> next to your other bar supplies works fine. It does not need the fridge, though serving it cold makes for a better gin and tonic.
          </p>
          <p>
            As a high-proof spirit, gin does not spoil over time, open or sealed. It can lose some aromatic punch after many years open, but it will not sour or develop an off flavor the way fermented drinks do.
          </p>
          <p>
            A standard 750ml bottle pours about fifteen 1.5oz servings — plenty to last months of casual use, even with the occasional gin and tonic thrown in.
          </p>

          {/* FAQ */}
          <h2 id="faq">Frequently asked questions about gin</h2>
          <ul className="faq-list">
            <li className="faq-item">
              <p className="faq-q">What is gin, exactly?</p>
              <p className="faq-a">
                Gin is a distilled spirit made from neutral grain alcohol, redistilled with juniper berries and other botanicals. Juniper is the one required ingredient — without it, a spirit cannot legally be called gin.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">What&apos;s the difference between gin and vodka?</p>
              <p className="faq-a">
                Vodka is filtered to stay neutral, with no dominant flavor. Gin is redistilled with juniper and botanicals to gain a distinct flavor. Vodka is the blank base; gin already has its own identity.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Does gin go bad or expire?</p>
              <p className="faq-a">
                Practically, no. As a high-proof spirit, gin does not spoil like wine or beer. Stored away from light and heat, it holds up for years, open or sealed.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">What&apos;s gin&apos;s alcohol content?</p>
              <p className="faq-a">
                Most bottles run 37.5%-50% ABV, mostly around 40-47%. Navy strength versions go up to 57% or higher.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Is gin high in calories?</p>
              <p className="faq-a">
                A straight 1.5oz shot has about 97 calories, no sugar. What adds calories to a gin and tonic is regular tonic water. A zero-sugar tonic cuts most of that out.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">How do you build a proper gin and tonic?</p>
              <p className="faq-a">
                1 part gin to 2-3 parts cold tonic. Ice first and plenty of it, then gin, then tonic last. Finish with a citrus peel or herb that matches the gin&apos;s botanicals.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Which gin should a beginner buy first?</p>
              <p className="faq-a">
                A well-balanced London Dry is the safest start — clean flavor, juniper present without going overboard, pairs with almost any tonic. From there, branch into a floral or citrus-forward contemporary gin.
              </p>
            </li>
          </ul>

          <div className="blog-author">
            <div className="blog-author-info">
              <p className="blog-author-name">Gus</p>
              <p className="blog-author-bio">
                Founder of Mise. Grocery shops every week and still forgets an ingredient sometimes.
                Built the app to fix the problem he had for himself in the kitchen.
              </p>
            </div>
          </div>

          <div className="blog-cta reveal">
            <p className="blog-cta-title">Gin in the pantry. Tonic and lime too. List already made.</p>
            <p className="blog-cta-desc">
              With Mise, you know what is in your <a href="/en/funcionalidades/despensa">pantry</a> before you head to the store — and build your{' '}
              <a href="/en/funcionalidades/lista-de-compras">shopping list</a> without forgetting what the drink needs.
            </p>
            <a
              href="https://listinha-puce.vercel.app"
              className="btn btn-primary btn-lg"
              target="_blank"
              rel="noopener"
            >
              Start free
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M13 5l7 7-7 7" />
              </svg>
            </a>
          </div>

          <a href="#top" className="back-to-top" aria-label="Back to top">Back to top ↑</a>

        </article>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <a href="/" className="brand">
            <div className="brand-mark">
              <BrandIcon size={20} />
            </div>
            <span className="brand-name">Mise</span>
          </a>
          <p className="footer-copy">© 2026 Mise. Made with care in Brazil.</p>
          <nav className="footer-links" aria-label="Footer links">
            <a href="/en/blog" className="footer-link">Blog</a>
            <a href="/en/funcionalidades" className="footer-link">Features</a>
          </nav>
        </div>
      </footer>
    </>
  )
}
