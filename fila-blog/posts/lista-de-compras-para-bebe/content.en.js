import RevealObserver from '../../../../components/RevealObserver'
import { BrandIcon } from '../../../../components/Icon'
import SiteNav from '../../../../components/SiteNav'

export const metadata = {
  title: 'Newborn Baby Registry Checklist: What to Buy First',
  description: 'A complete baby registry checklist by category — nursery, hygiene, clothing, feeding. What to buy first, what it costs, and how to time it before the due date.',
  alternates: {
    canonical: 'https://www.miseemcasa.com.br/en/blog/lista-de-compras-para-bebe',
    languages: {
      pt: 'https://www.miseemcasa.com.br/pt/blog/lista-de-compras-para-bebe',
      en: 'https://www.miseemcasa.com.br/en/blog/lista-de-compras-para-bebe',
      es: 'https://www.miseemcasa.com.br/es/blog/lista-de-compras-para-bebe',
      'x-default': 'https://www.miseemcasa.com.br/pt/blog/lista-de-compras-para-bebe',
    },
  },
  openGraph: {
    title: 'Newborn Baby Registry Checklist: What to Buy First',
    description: 'A complete baby registry checklist by category — nursery, hygiene, clothing, feeding. What to buy first, what it costs, and how to time it before the due date.',
    type: 'article',
    url: 'https://www.miseemcasa.com.br/en/blog/lista-de-compras-para-bebe',
    images: [
      {
        url: 'https://images.pexels.com/photos/5427305/pexels-photo-5427305.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630',
        width: 1200,
        height: 630,
        alt: 'Pregnant woman chopping vegetables in the kitchen while her partner cooks in the background',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Newborn Baby Registry Checklist: What to Buy First',
    description: 'A complete baby registry checklist by category — nursery, hygiene, clothing, feeding. What to buy first, what it costs, and how to time it before the due date.',
    images: ['https://images.pexels.com/photos/5427305/pexels-photo-5427305.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630'],
  },
}

export const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'How much does a newborn registry actually cost?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'It varies a lot by brand and what you already own, but the big-ticket gear alone — crib, stroller, car seat — commonly runs $2,000 to $4,000 new. Add clothing, diapers, and hygiene items for the first three months and a functional starter registry lands somewhere around $2,500 to $5,000 total. Secondhand gear and hand-me-down clothes can cut that considerably.',
      },
    },
    {
      '@type': 'Question',
      name: 'What should you buy first for a newborn?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Buy the items with long lead times first: crib, stroller, and car seat. Between choosing, ordering, shipping, and assembly, each can easily take two to six weeks. Clothing, diapers, and hygiene items turn over fast and have zero lead time, so they can wait until the final weeks.',
      },
    },
    {
      '@type': 'Question',
      name: 'Can you buy secondhand baby gear, or does it need to be new?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Stroller, clothing, and crib can be secondhand if they are in good condition with no missing or broken parts. Check that the crib meets current safety standards. Car seats are the exception — buy new. Plastic weakens over time, and there is no way to know if a used seat already absorbed an impact that compromised it.',
      },
    },
    {
      '@type': 'Question',
      name: 'How many clothing items does a newborn need?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'For a newborn, 6-8 short-sleeve onesies, 4-6 sleepers, 4-6 pants or leggings, and 2-3 light jackets cover the first couple of months — babies go through multiple outfits a day. Buying little in newborn size is intentional: most babies size up within 4-6 weeks.',
      },
    },
    {
      '@type': 'Question',
      name: 'What goes in the hospital bag?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'For the baby: onesies, a sleeper, diapers, a towel, a blanket, and a going-home outfit. For the parent: postpartum underwear, heavy-duty pads, a nursing gown, and personal hygiene items. Insurance cards and prenatal records go in their own folder, packed separately. Pack the bag around week 32-35 — labor does not wait for a convenient date.',
      },
    },
    {
      '@type': 'Question',
      name: 'Can you save money on the registry without missing anything essential?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes — the biggest savings come from buying in phases instead of all at once. Newborn clothes get outgrown fast, so buy just enough for month one and fill in as needed. Ask for specific items at a baby shower instead of cash, and check secondhand or consignment sales before buying stroller and crib new.',
      },
    },
    {
      '@type': 'Question',
      name: 'When should you start the baby registry checklist?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Starting around month five of pregnancy gives enough runway for the items with the longest lead times. That leaves the third trimester free for adjusting details and packing the hospital bag, instead of scrambling for a crib at the last minute.',
      },
    },
  ],
}

export const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'Newborn Baby Registry Checklist: What to Buy First',
  description: 'A complete baby registry checklist by category — nursery, hygiene, clothing, feeding. What to buy first, what it costs, and how to time it before the due date.',
  image: 'https://images.pexels.com/photos/5427305/pexels-photo-5427305.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630',
  datePublished: '__DATE_ISO__',
  dateModified: '__DATE_ISO__',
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
    '@id': 'https://www.miseemcasa.com.br/en/blog/lista-de-compras-para-bebe',
  },
}

export const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.miseemcasa.com.br' },
    { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://www.miseemcasa.com.br/en/blog' },
    { '@type': 'ListItem', position: 3, name: 'Baby Registry Checklist', item: 'https://www.miseemcasa.com.br/en/blog/lista-de-compras-para-bebe' },
  ],
}

export default function ListaDeComprasParaBebeEn() {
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
            <li className="breadcrumb-current" aria-current="page">Baby Registry Checklist</li>
          </ol>
        </nav>

        <div className="blog-header reveal">
          <div className="blog-meta">
            <span className="blog-meta-author">Gus</span>
            <span className="blog-meta-sep">·</span>
            <time className="blog-date" dateTime="__DATE_ISO__">__DATE_EN__</time>
            <span className="blog-meta-sep">·</span>
            <span className="blog-read">8 min read</span>
            <span className="blog-meta-sep">·</span>
            <a href="/en/blog" className="blog-meta-link">Blog</a>
          </div>

          <h1 className="blog-h1">
            Baby on the way: the shopping checklist that actually covers everything
          </h1>
          <p className="blog-desc">
            Everyone warns you that "life changes" and skips the part about what to buy first. A crib has a shipping window. Diapers do not. A stroller needs an unhurried decision. A pacifier does not. Here is the checklist sorted by category, with what to prioritize and what it really costs.
          </p>

          <div className="answer-box">
            <p>
              A complete <strong>baby registry checklist</strong> covers five areas: nursery, hygiene, clothing, feeding, and health and safety.
              Items with long lead times — crib, stroller, car seat — go on the list first, as early as the second trimester.
              Everything else, like diapers and clothing, can wait for the final weeks since it turns over fast and needs no assembly.
            </p>
          </div>

          <img
            src="https://images.pexels.com/photos/5427305/pexels-photo-5427305.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630"
            alt="Pregnant woman chopping vegetables in the kitchen while her partner cooks in the background"
            className="blog-hero-img"
            width="1200"
            height="630"
            loading="eager"
          />
          <p className="blog-img-credit">Photo: Amina Filkins / Pexels</p>
        </div>

        <article className="prose">

          <nav className="toc" aria-label="Table of contents">
            <p className="toc-title">In this article</p>
            <ol className="toc-list">
              <li><a href="#where-to-start">Where to start the checklist</a></li>
              <li><a href="#registry-by-category">The registry by category</a></li>
              <li><a href="#buy-first">What to buy first</a></li>
              <li><a href="#how-much">What it actually costs</a></li>
              <li><a href="#hospital-bag">The hospital bag</a></li>
              <li><a href="#cook-ahead">Cooking before the baby arrives</a></li>
              <li><a href="#faq">Frequently asked questions</a></li>
            </ol>
          </nav>

          {/* WHERE TO START */}
          <h2 id="where-to-start">Where to start the checklist</h2>

          <p>
            The hard part is not knowing you need to buy things for the baby. It is knowing the order to buy them in. Whoever starts with the fun part — tiny outfits, nursery decor — tends to discover, two months before the due date, that the crib they picked ships in six weeks.
          </p>
          <p>
            Sorting the list by category avoids two common traps: buying too much in newborn size, which fits for weeks rather than months, and leaving long-lead-time items until the last minute. Each category runs on a different clock, and the checklist needs to respect that.
          </p>
          <p>
            Starting around month five of pregnancy works well, prioritizing whatever has the longest shipping or lead time. That leaves the third trimester free to handle details, instead of chasing down a stroller at the last minute.
          </p>

          {/* REGISTRY BY CATEGORY */}
          <div className="h2-img-block">
            <img
              src="https://images.pexels.com/photos/5191391/pexels-photo-5191391.jpeg?auto=compress&cs=tinysrgb&w=760&h=380"
              alt="Hands writing a checklist in a notebook on a kitchen counter"
              className="blog-inline-img"
              width="760"
              height="380"
              loading="lazy"
            />
            <p className="blog-img-credit">Photo: cottonbro studio / Pexels</p>
          </div>

          <h2 id="registry-by-category" className="img-above">The registry by category</h2>

          <p>
            <strong>Nursery and furniture.</strong> The base setup for the baby's space, even if it is just a corner of the main bedroom.
          </p>
          <ul className="item-list">
            <li><strong>Crib</strong> that meets current safety standards, with a firm mattress that fits it</li>
              <li><strong>Safe sleep:</strong> baby sleeps on the back, with no pillow, bumper, loose blanket, or stuffed toy</li>
            <li><strong>Changing table</strong> or dresser with a changing pad</li>
            <li><strong>Night light</strong> for low-light diaper changes</li>
            <li><strong>Baby monitor</strong> with audio or video</li>
            <li><strong>Diaper pail</strong> with a sealed lid</li>
          </ul>

          <p>
            <strong>Hygiene.</strong> Fast-turnover items — safe to buy in the final weeks without fear of running short.
          </p>
          <ul className="item-list">
            <li><strong>Diapers</strong> in newborn and size 1 (confirm estimated weight with the pediatrician)</li>
            <li><strong>Fragrance-free wipes</strong></li>
            <li><strong>Baby soap</strong> and <strong>shampoo</strong>, tear-free</li>
            <li><strong>Diaper rash cream</strong></li>
            <li><strong>Infant tub</strong> and hooded towel</li>
            <li><strong>Safety nail clippers</strong> and a soft hairbrush</li>
          </ul>

          <p>
            <strong>Clothing.</strong> Buy little in newborn size — most babies size up within 4-6 weeks.
          </p>
          <ul className="item-list">
            <li><strong>Onesies</strong>, short and long sleeve (6-8 each)</li>
            <li><strong>Sleepers</strong> (4-6)</li>
            <li><strong>Pants or leggings</strong> (4-6)</li>
            <li><strong>Light jacket</strong> or swaddle blanket (2-3)</li>
            <li><strong>Socks</strong> and newborn mittens</li>
            <li><strong>Going-home outfit</strong></li>
          </ul>

          <p>
            <strong>Feeding.</strong> Regardless of breastfeeding or formula, a few items apply across the board.
          </p>
          <ul className="item-list">
            <li><strong>Bottles or feeding cups</strong> for pumped milk or formula, as your pediatrician advises (exclusively breastfed babies do not need water)</li>
            <li><strong>Bottle and nipple brush</strong></li>
            <li><strong>Bibs</strong> and burp cloths</li>
            <li><strong>Formula</strong>, if applicable — check with the pediatrician before stocking up</li>
          </ul>

          <p>
            <strong>Health and safety.</strong> The items that never make it into the cute baby shower photo but handle the day to day.
          </p>
          <ul className="item-list">
            <li><strong>Digital thermometer</strong></li>
            <li><strong>Nasal aspirator</strong></li>
            <li><strong>Baby nail scissors</strong></li>
            <li><strong>Outlet covers</strong> and safety gates</li>
          </ul>

          {/* BUY FIRST */}
          <h2 id="buy-first">What to buy first</h2>

          <p>
            Crib, stroller, and car seat share one problem: timing. Between choosing, ordering, shipping, and assembly, each can take two to six weeks — sometimes longer, depending on the brand and the retailer. Leaving them for last means deciding in a rush or paying for expedited shipping.
          </p>
          <p>
            These three go on the list by month five or six of pregnancy. Everything else — diapers, clothing, hygiene items — turns over fast and needs no lead time. Buying diapers three months ahead just takes up closet space, and the baby might arrive at a different weight than expected anyway.
          </p>
          <p>
            A simple way to sort it: split the list into "buy with lead time" and "buy the last week." The first batch gets handled early. The second one waits — so nobody is debating outfit details when they should be resting before labor.
          </p>

          {/* HOW MUCH */}
          <h2 id="how-much">What it actually costs</h2>

          <p>
            The total varies a lot, but realistic ranges exist. Big-ticket gear — crib, stroller, car seat — commonly runs $2,000 to $4,000 new, depending on brand and features. Add clothing for the first three months, diapers, and hygiene basics, and a functional starter registry lands around $2,500 to $5,000 total.
          </p>
          <p>
            Those same three big-ticket items also carry most of the budget weight — they typically make up over half the total registry cost. Buying the crib and stroller secondhand can cut that considerably, as long as they are complete, undamaged, and meet current safety standards.
          </p>
          <p>
            Car seats are the one exception to buying secondhand: get this new. Plastic weakens over time, and there is no way to know whether a used seat already absorbed an impact that compromised its structure.
          </p>

          {/* HOSPITAL BAG */}
          <div className="h2-img-block">
            <img
              src="https://images.pexels.com/photos/21071800/pexels-photo-21071800.jpeg?auto=compress&cs=tinysrgb&w=760&h=380"
              alt="Frozen meals wrapped and organized inside a freezer"
              className="blog-inline-img"
              width="760"
              height="380"
              loading="lazy"
            />
            <p className="blog-img-credit">Photo: Carsten Ruthemann / Pexels</p>
          </div>

          <h2 id="hospital-bag" className="img-above">The hospital bag: what not to forget</h2>

          <p>
            The bag is usually ready between weeks 30 and 35 — labor does not wait for a convenient date.
          </p>
          <ul className="item-list">
            <li><strong>For the baby:</strong> onesies, a sleeper, diapers, a towel, a blanket, a going-home outfit</li>
            <li><strong>For the parent:</strong> postpartum underwear, heavy-duty pads, a nursing gown</li>
            <li><strong>Documents:</strong> ID, insurance card, and prenatal records in their own folder</li>
            <li><strong>Basic toiletries</strong> and a comfortable outfit for discharge</li>
          </ul>

          {/* COOK AHEAD */}
          <h2 id="cook-ahead">Cooking before the baby arrives: the freezer is your friend</h2>

          <p>
            There is one item almost no registry checklist mentions, and it makes a real difference in the first weeks: ready meals in the freezer. Nobody wants to plan dinner with a crying newborn in their arms at 7pm.
          </p>
          <p>
            The practical move is simple — in the final weeks of pregnancy, alongside the baby checklist, put together a batch of freezer-friendly meals too. Chili, tomato sauce, soup, and stew all freeze well and cover weeks of dinners with zero decisions left to make.
          </p>
          <p>
            This is where Mise's <a href="/en/funcionalidades/cardapio-semanal">weekly menu</a> and <a href="/en/funcionalidades/despensa">pantry</a> actually help: you plan what to freeze, check what you already have, and generate the right <a href="/en/funcionalidades/lista-de-compras">shopping list</a> for the ingredients — no digging through the freezer guessing what is missing at 2am. If you are already working through a <a href="/en/blog/lista-de-compras-para-casa-nova">new home checklist</a>, the principle is the same: decide once, calmly, before the routine flips upside down.
          </p>

          {/* FAQ */}
          <h2 id="faq">Frequently asked questions about baby registry checklists</h2>
          <ul className="faq-list">
            <li className="faq-item">
              <p className="faq-q">How much does a newborn registry actually cost?</p>
              <p className="faq-a">
                It varies by brand and what you already own, but big-ticket gear alone — crib, stroller, car seat — commonly runs $2,000 to $4,000 new. Add clothing, diapers, and hygiene items and a functional starter registry lands around $2,500 to $5,000. Secondhand gear can cut that considerably.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">What should you buy first for a newborn?</p>
              <p className="faq-a">
                Buy the items with long lead times first: crib, stroller, and car seat. Each can take two to six weeks between ordering, shipping, and assembly. Diapers, clothing, and hygiene items can wait for the final weeks.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Can you buy secondhand baby gear, or does it need to be new?</p>
              <p className="faq-a">
                Stroller, clothing, and crib can be secondhand if they are in good condition with no missing or broken parts. Check that the crib meets current safety standards. Car seats are the exception — buy new, since plastic weakens over time.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">How many clothing items does a newborn need?</p>
              <p className="faq-a">
                6-8 onesies, 4-6 sleepers, 4-6 pants, and 2-3 light jackets cover the first couple of months. Buying little in newborn size is intentional — most babies size up within 4-6 weeks.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">What goes in the hospital bag?</p>
              <p className="faq-a">
                For the baby: onesies, a sleeper, diapers, a towel, a blanket, a going-home outfit. For the parent: postpartum underwear, heavy-duty pads, and a nursing gown. Documents go in their own folder. Pack it around week 32-35.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Can you save money on the registry without missing anything essential?</p>
              <p className="faq-a">
                Yes — the biggest savings come from buying in phases instead of all at once. Ask for specific items at a baby shower instead of cash, and check secondhand sales before buying stroller and crib new.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">When should you start the baby registry checklist?</p>
              <p className="faq-a">
                Around month five of pregnancy, prioritizing the items with the longest lead times. That leaves the third trimester free for details and the hospital bag.
              </p>
            </li>
          </ul>

          <div className="blog-author">
            <div className="blog-author-avatar" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
            </div>
            <div>
              <p className="blog-author-name">Gus</p>
              <p className="blog-author-bio">
                Founder of Mise. Does the groceries every week and still forgets an ingredient sometimes.
                Built the app to fix the problem he kept having in his own kitchen.
              </p>
            </div>
          </div>

          <div className="blog-cta reveal">
            <h2>Registry checklist done. This week's dinner too.</h2>
            <p>
              With Mise, you plan the <a href="/en/funcionalidades/cardapio-semanal">weekly menu</a> and freeze ahead of time — and the{' '}
              <a href="/en/funcionalidades/lista-de-compras">shopping list</a> comes out right, with no last-minute decisions.
            </p>
            <div className="actions">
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
          <a href="/en/blog" className="footer-link">Blog</a>
          <a href="/en/funcionalidades" className="footer-link">Features</a>
        </div>
      </footer>
    </>
  )
}
