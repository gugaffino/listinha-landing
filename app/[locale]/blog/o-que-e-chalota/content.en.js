import RevealObserver from '../../../../components/RevealObserver'
import { BrandIcon } from '../../../../components/Icon'
import SiteNav from '../../../../components/SiteNav'

export const metadata = {
  title: 'Shallots: What They Are, vs. Onions, and How to Use Them',
  description: 'Shallots are a milder, sweeter cousin of the onion, priced higher per pound. Here is the real difference, when substituting works, and how to store them.',
  alternates: {
    canonical: 'https://www.miseemcasa.com.br/en/blog/o-que-e-chalota',
    languages: {
      pt: 'https://www.miseemcasa.com.br/pt/blog/o-que-e-chalota',
      en: 'https://www.miseemcasa.com.br/en/blog/o-que-e-chalota',
      es: 'https://www.miseemcasa.com.br/es/blog/o-que-e-chalota',
      'x-default': 'https://www.miseemcasa.com.br/pt/blog/o-que-e-chalota',
    },
  },
  openGraph: {
    title: 'Shallots: What They Are, vs. Onions, and How to Use Them',
    description: 'Shallots are a milder, sweeter cousin of the onion, priced higher per pound. Here is the real difference, when substituting works, and how to store them.',
    type: 'article',
    url: 'https://www.miseemcasa.com.br/en/blog/o-que-e-chalota',
    images: [
      {
        url: 'https://images.pexels.com/photos/37321079/pexels-photo-37321079.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630',
        width: 1200,
        height: 630,
        alt: 'Market stall with a colorful variety of fresh vegetables and produce',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Shallots: What They Are, vs. Onions, and How to Use Them',
    description: 'Shallots are a milder, sweeter cousin of the onion, priced higher per pound. Here is the real difference, when substituting works, and how to store them.',
    images: ['https://images.pexels.com/photos/37321079/pexels-photo-37321079.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630'],
  },
}

export const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Are shallots the same thing as onions?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'No, but they are close relatives. Shallots (Allium cepa var. aggregatum) and common onions belong to the same plant family, but shallots are smaller, more elongated, split into cloves like garlic, and taste milder and slightly sweeter. Common onions are sharper and cheaper.',
      },
    },
    {
      '@type': 'Question',
      name: 'Can I substitute shallots for onions 1:1?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Close, but not exactly equal. Because shallots taste milder, a common conversion is two medium shallots for every small onion. In raw preparations, like a vinaigrette, the swap is worth it. In a big pot of soup or a weeknight sauté, the extra cost usually does not pay off in flavor.',
      },
    },
    {
      '@type': 'Question',
      name: 'Are shallots the same as scallions or green onions?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'No. Scallions (green onions) are the thin green stalks of a young onion plant, usually sliced and sprinkled on top of a dish. A shallot is a whole copper-purple bulb, used like a regular onion — minced, sautéed, or raw. The names get confused, but they are different ingredients entirely.',
      },
    },
    {
      '@type': 'Question',
      name: 'Why are shallots more expensive than onions?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Lower yield per plant and a more labor-intensive harvest. Shallots produce less per acre than common onions, and each bulb has to be separated into individual cloves by hand before it reaches the shelf. That smaller, more delicate supply chain keeps the price well above a regular yellow onion.',
      },
    },
    {
      '@type': 'Question',
      name: 'Can you eat shallots raw?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes, and that is where they shine most. Raw and finely minced, shallots work great in vinaigrette, salad dressing, and ceviche, because the flavor is milder than a raw onion and does not take over the dish. This is the most common way recipes call for shallots specifically.',
      },
    },
    {
      '@type': 'Question',
      name: 'How do you store shallots so they last?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Somewhere cool, dark, and ventilated — not the fridge, same as onions and garlic. Never in a sealed plastic bag, which traps moisture and makes the bulb rot faster. Stored that way, whole shallots last 3 to 4 weeks. Once cut, they keep in a sealed container in the fridge for up to 3 days.',
      },
    },
    {
      '@type': 'Question',
      name: 'Where can I buy shallots?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Most regular supermarkets carry them near the onions and garlic, usually in small mesh bags. Farmers markets and specialty grocers tend to have a fresher, better-priced selection. If a store labels them "French shallots" or "échalion," that is the same vegetable.',
      },
    },
  ],
}

export const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'Shallots: What They Are, vs. Onions, and How to Use Them',
  description: 'Shallots are a milder, sweeter cousin of the onion, priced higher per pound. Here is the real difference, when substituting works, and how to store them.',
  image: 'https://images.pexels.com/photos/37321079/pexels-photo-37321079.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630',
  datePublished: '2026-11-30',
  dateModified: '2026-11-30',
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
    '@id': 'https://www.miseemcasa.com.br/en/blog/o-que-e-chalota',
  },
}

export const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.miseemcasa.com.br' },
    { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://www.miseemcasa.com.br/en/blog' },
    { '@type': 'ListItem', position: 3, name: 'Shallots', item: 'https://www.miseemcasa.com.br/en/blog/o-que-e-chalota' },
  ],
}

export default function ChalotaEn() {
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
            <li className="breadcrumb-current" aria-current="page">Shallots</li>
          </ol>
        </nav>

        <div className="blog-header reveal">
          <div className="blog-meta">
            <span className="blog-meta-author">Gus</span>
            <span className="blog-meta-sep">·</span>
            <time className="blog-date" dateTime="2026-11-30">Nov 30, 2026</time>
            <span className="blog-meta-sep">·</span>
            <span className="blog-read">7 min read</span>
            <span className="blog-meta-sep">·</span>
            <a href="/en/blog" className="blog-meta-link">Blog</a>
          </div>

          <h1 className="blog-h1">
            Shallots: The Milder Allium That Changes How a Dish Tastes
          </h1>
          <p className="blog-desc">
            Small, copper-skinned, and oddly pricier than you expect at checkout. A recipe calls for &quot;2 shallots, minced,&quot; and you have to decide whether that is worth a special aisle detour or whether the yellow onion already in the drawer will quietly do the job. Here is what shallots actually are, when swapping them for onions works, and what it costs you either way.
          </p>

          <div className="answer-box">
            <p>
              <strong>Shallots</strong> (<em>Allium cepa</em> var. <em>aggregatum</em>) are a vegetable in the same family as onions and garlic, just smaller, more elongated, and copper-purple skinned.
              Their flavor is milder and slightly sweet, with an acidity that regular onions do not have.
              They can replace onions in most recipes — the real difference shows up in the price per pound.
            </p>
          </div>

          <img
            src="https://images.pexels.com/photos/37321079/pexels-photo-37321079.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630"
            alt="Market stall with a colorful variety of fresh vegetables and produce"
            className="blog-hero-img"
            width="1200"
            height="630"
            loading="eager"
          />
          <p className="blog-img-credit">Photo: Muhamad Guruh Budi Hartono / Pexels</p>
        </div>

        <article className="prose">

          <nav className="toc" aria-label="Article contents">
            <p className="toc-title">In this article</p>
            <ol className="toc-list">
              <li><a href="#what-is-it">What shallots are</a></li>
              <li><a href="#vs-onion">Shallots vs. onions: the real difference</a></li>
              <li><a href="#substituting">Do shallots replace onions and garlic?</a></li>
              <li><a href="#benefits">Benefits and nutrition</a></li>
              <li><a href="#how-to-use">How to use shallots in the kitchen</a></li>
              <li><a href="#buying-storing">How to buy and store them</a></li>
              <li><a href="#faq">FAQ</a></li>
            </ol>
          </nav>

          {/* WHAT IS IT */}
          <div className="h2-img-block">
            <img
              src="https://images.pexels.com/photos/12955498/pexels-photo-12955498.jpeg?auto=compress&cs=tinysrgb&w=760&h=380"
              alt="Assorted fresh vegetables, including lettuce and beets, at a market stall"
              className="blog-inline-img"
              width="760"
              height="380"
              loading="lazy"
            />
            <p className="blog-img-credit">Photo: Atlantic Ambience / Pexels</p>
          </div>

          <h2 id="what-is-it" className="img-above">What shallots are</h2>

          <p>
            A shallot is a vegetable in the <em>Allium</em> family, the same group as garlic, onions, and leeks. Botanically it is <em>Allium cepa</em> var. <em>aggregatum</em> — a variety that forms small, elongated bulbs instead of the large round bulb of a common onion. Its exact origin is disputed between Central Asia and the Mediterranean, but the English name comes from the French word for it, <em>échalote</em>, which already hints at where it became a kitchen staple.
          </p>
          <p>
            Each bulb splits into two or three cloves on the inside, a bit like an oversized garlic clove. The skin is thin and copper-purple, and the flesh underneath has a faint purple tint near the outer layers. By weight, one medium shallot is roughly a third of a small onion — which is why the bag at the store holds several small bulbs instead of one.
          </p>
          <p>
            Unlike in some markets where shallots are a specialty item, most US and UK grocery stores stock them right next to the onions and garlic, usually in a small mesh bag. The catch is the price tag: pick one up expecting onion pricing and you will notice the difference before you even get to the register.
          </p>
          <p>
            The flavor is what makes the higher price worth it for some cooks: milder, a touch sweet, with a subtle acidity that echoes garlic without the sharp bite. That profile is exactly why chefs reach for shallots in dishes where a regular onion would talk louder than the dish needs.
          </p>

          {/* VS ONION */}
          <h2 id="vs-onion">Shallots vs. onions: the real difference</h2>

          <p>
            The first difference is visual. Shallots are small and elongated with thin, copper-purple skin. Regular onions are round, larger, and the skin ranges from light brown to white to deep purple depending on the variety. Side by side, no one mixes them up — the problem is when only one shows up alone in the vegetable drawer.
          </p>
          <p>
            The second is flavor. A raw yellow onion can be aggressive, the kind that stings before it even hits the plate. A raw shallot is milder, a little sweet, with an acidic note that makes it pleasant even uncooked — which is exactly why it shows up so often in vinaigrette and cold sauces.
          </p>
          <p>
            The third difference is the one that actually drives the buying decision: price. Yellow onions typically run $1-1.50 a pound at a regular grocery store. Shallots usually cost $4-6 a pound — a smaller harvest and more hands-on processing account for most of that gap.
          </p>
          <p>
            Practical rule: a regular onion handles the everyday sauté, the soup base, the weeknight staple. Shallots earn their place when a dish needs a more delicate flavor and the amount used is small — vinaigrette, a butter sauce, a refined side dish. Swapping one for the other in bulk makes sense neither financially nor flavor-wise. If what you actually want is an onion with more character without the shallot price tag, <a href="/en/blog/beneficios-da-cebola-roxa">red onion</a> gets you most of the way there.
          </p>

          {/* SUBSTITUTING */}
          <h2 id="substituting">Do shallots replace onions and garlic?</h2>

          <p>
            They replace onions, with an adjustment. Since shallots taste milder, the practical conversion is two medium shallots for every small onion — not a perfect 1:1 swap, but it works well in most recipes that call for diced or sautéed onion in moderate amounts.
          </p>
          <p>
            With <a href="/en/blog/o-que-e-alho">garlic</a>, the story is different. Shallots do not replace garlic, because the flavor profile is not the same — garlic's characteristic sharp bite is simply missing. A recipe that calls for minced garlic still needs garlic. Shallots handle the onion half of the equation, not the garlic half.
          </p>
          <p>
            The swap is worth it when a dish is small in quantity and big on flavor importance: vinaigrette, salad dressing, finishing a risotto, dressing up a grilled steak. It is not worth it for high-volume cooking — a big batch of soup, the weekly pot of rice, a large stew. There, the cost climbs and the flavor payoff gets lost among everything else in the pot.
          </p>

          {/* BENEFITS */}
          <h2 id="benefits">Benefits and nutrition</h2>

          <p>
            Shallots are low in calories and, like the rest of the <em>Allium</em> family, contain sulfur compounds and flavonoids — including quercetin, an antioxidant studied for possible anti-inflammatory effects. They also carry a modest amount of vitamin C and fiber.
          </p>
          <p>
            The honest caveat: the amounts used in a recipe are small — one or two minced shallots in a sauce do not deliver a meaningful dose of any single nutrient. Their real value is flavor, not supplementation. Treat them as a good seasoning, not a health food.
          </p>

          {/* HOW TO USE */}
          <div className="h2-img-block">
            <img
              src="https://images.pexels.com/photos/5427305/pexels-photo-5427305.jpeg?auto=compress&cs=tinysrgb&w=760&h=380"
              alt="Person chopping vegetables in the kitchen while preparing a meal"
              className="blog-inline-img"
              width="760"
              height="380"
              loading="lazy"
            />
            <p className="blog-img-credit">Photo: Amina Filkins / Pexels</p>
          </div>

          <h2 id="how-to-use" className="img-above">How to use shallots in the kitchen</h2>

          <p>
            <strong>Raw, in vinaigrette.</strong> Mince finely, whisk with vinegar, oil, salt, and mustard. Let it sit for 10 minutes before serving — the vinegar mellows the raw bite even further. This is the most common use and the one that best shows off a shallot&apos;s natural sweetness.
          </p>
          <p>
            <strong>Confit over low heat.</strong> Slice thin and cook slowly in butter or oil, low heat, for 20-25 minutes, until caramelized. It becomes a flavor base for steak, mashed potatoes, or toast. Patience is the main ingredient here — high heat burns it before it caramelizes.
          </p>
          <p>
            <strong>Crispy fried.</strong> Thin slices, fried quickly in neutral oil until golden, make a crunchy finishing touch for soup, salad, or rice. Drain well on paper towels — leftover oil kills the crunch within minutes.
          </p>
          <p>
            <strong>Classic sauces.</strong> Shallots are the traditional base for beurre blanc and wine reductions served with steak or fish. Mince finely, sauté briefly in wine before the butter goes in, and do not let it brown too much.
          </p>
          <p>
            One practical upside that does not get mentioned enough: shallots release less of that eye-watering vapor than a regular onion does when you cut into one. Not a reason to swap out every onion you own, but it helps when a recipe calls for a larger amount.
          </p>
          <p>
            If shallot confit lands on the <a href="/en/funcionalidades/cardapio-semanal">weekly menu</a> once, make a double batch — it holds up fine in the fridge for a few days and turns a plain weeknight plate into something that looks like more effort than it was.
          </p>

          {/* BUYING AND STORING */}
          <h2 id="buying-storing">How to buy and store shallots</h2>

          <p>
            Most regular supermarkets carry shallots near the onions and garlic, typically in small net bags. Farmers markets and specialty grocers often have a fresher, loose selection worth seeking out if you cook with them regularly.
          </p>
          <p>
            When picking them, look for firm bulbs with dry, intact skin and no green sprouting from the tip. A soft shallot or one with a dark spot is already past its prime. Typical price runs $4-6 a pound, though it shifts with region and season.
          </p>
          <p>
            To store: somewhere cool, dark, and ventilated, away from the fridge — same as onions and garlic. Never in a sealed plastic bag, which traps moisture and speeds up rot. Stored right, whole shallots last 3 to 4 weeks. Once cut, they keep in a sealed container in the fridge for up to 3 days.
          </p>
          <p>
            Since most recipes only need a small amount, buying a little and storing it properly gets you further than buying a lot and losing half of it before you get around to using it. In the <a href="/en/funcionalidades/despensa">pantry</a>, shallots belong right alongside onions and garlic, outside the fridge.
          </p>

          {/* FAQ */}
          <h2 id="faq">Frequently asked questions about shallots</h2>
          <ul className="faq-list">
            <li className="faq-item">
              <p className="faq-q">Are shallots the same thing as onions?</p>
              <p className="faq-a">
                No, but they are close relatives. Both belong to the same plant family, but shallots are smaller, more elongated, split into cloves like garlic, and taste milder and slightly sweeter. Common onions are sharper and cheaper.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Can I substitute shallots for onions 1:1?</p>
              <p className="faq-a">
                Close, but not exactly equal. Because shallots taste milder, a common conversion is two medium shallots for every small onion. In raw dishes, like vinaigrette, the swap is worth it. In a big batch of soup, the extra cost usually does not pay off.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Are shallots the same as scallions or green onions?</p>
              <p className="faq-a">
                No. Scallions are the thin green stalks of a young onion plant, sliced and sprinkled on top of a dish. A shallot is a whole copper-purple bulb, used like a regular onion — minced, sautéed, or raw. The names get confused, but they are different ingredients.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Why are shallots more expensive than onions?</p>
              <p className="faq-a">
                Lower yield per plant and a more labor-intensive harvest. Shallots produce less per acre than common onions, and each bulb has to be separated into individual cloves by hand. That smaller, more delicate supply chain keeps the price well above a regular onion.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Can you eat shallots raw?</p>
              <p className="faq-a">
                Yes, and that is where they shine most. Raw and finely minced, shallots work great in vinaigrette, salad dressing, and ceviche, because the flavor is milder than a raw onion and does not take over the dish.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">How do you store shallots so they last?</p>
              <p className="faq-a">
                Somewhere cool, dark, and ventilated — not the fridge, same as onions and garlic. Never in a sealed plastic bag, which traps moisture and makes the bulb rot faster. Stored that way, whole shallots last 3 to 4 weeks.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Where can I buy shallots?</p>
              <p className="faq-a">
                Most regular supermarkets carry them near the onions and garlic, usually in small mesh bags. Farmers markets and specialty grocers tend to have a fresher, better-priced selection. Some stores label them &quot;French shallots&quot; or &quot;échalion&quot; — same vegetable.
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
                Founder of Mise. Once bought shallots thinking they were small onions, and only found out otherwise at the stove.
              </p>
            </div>
          </div>

          <div className="blog-cta reveal">
            <h2>
              Shallots in the pantry.<br />
              <em>Onions too, no rivalry.</em>
            </h2>
            <p>
              With Mise, you know what is already in your <a href="/en/funcionalidades/despensa">pantry</a> before you shop — and build your <a href="/en/funcionalidades/lista-de-compras">shopping list</a> without buying a double of something you already had.
            </p>
            <div className="actions">
              <a
                href="https://listinha-puce.vercel.app"
                className="btn btn-on-dark btn-lg"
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

          <a href="#top" className="back-to-top" aria-label="Back to top">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 19V5M5 12l7-7 7 7" />
            </svg>
            Back to top
          </a>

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
          <span className="footer-copy">© 2026 Mise</span>
          <a href="/en/blog" className="footer-link">Blog</a>
        </div>
      </footer>
    </>
  )
}
