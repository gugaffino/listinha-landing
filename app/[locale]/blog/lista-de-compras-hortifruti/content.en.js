import RevealObserver from '../../../../components/RevealObserver'
import { BrandIcon } from '../../../../components/Icon'
import SiteNav from '../../../../components/SiteNav'

export const metadata = {
  title: 'Produce Shopping List: How to Buy Without the Waste',
  description: 'A produce shopping list that groups fruit, vegetables, and leafy greens by category, how to pick for freshness at the store, and how to store it so it lasts.',
  alternates: {
    canonical: 'https://www.miseemcasa.com.br/en/blog/lista-de-compras-hortifruti',
    languages: {
      pt: 'https://www.miseemcasa.com.br/pt/blog/lista-de-compras-hortifruti',
      en: 'https://www.miseemcasa.com.br/en/blog/lista-de-compras-hortifruti',
      es: 'https://www.miseemcasa.com.br/es/blog/lista-de-compras-hortifruti',
      'x-default': 'https://www.miseemcasa.com.br/pt/blog/lista-de-compras-hortifruti',
    },
  },
  openGraph: {
    title: 'Produce Shopping List: How to Buy Without the Waste',
    description: 'A produce shopping list that groups fruit, vegetables, and leafy greens by category, how to pick for freshness at the store, and how to store it so it lasts.',
    type: 'article',
    url: 'https://www.miseemcasa.com.br/en/blog/lista-de-compras-hortifruti',
    images: [
      {
        url: 'https://images.pexels.com/photos/6658686/pexels-photo-6658686.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630',
        width: 1200,
        height: 630,
        alt: 'Outdoor market stall with bananas, pomegranates, and a colorful mix of fresh fruit',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Produce Shopping List: How to Buy Without the Waste',
    description: 'A produce shopping list that groups fruit, vegetables, and leafy greens by category, how to pick for freshness at the store, and how to store it so it lasts.',
    images: ['https://images.pexels.com/photos/6658686/pexels-photo-6658686.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630'],
  },
}

export const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'What counts as produce on a shopping list?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Produce means fresh fruit, vegetables, and leafy greens — anything that spoils in days, not months. Tomatoes, onions, potatoes, lettuce, bananas, and oranges all count. Canned goods, dried grains, and frozen items belong in the pantry, not on the produce list.',
      },
    },
    {
      '@type': 'Question',
      name: "What's the right order for building a produce list?",
      acceptedAnswer: {
        '@type': 'Answer',
        text: "First, check what's already in the kitchen so you don't double up. Then think about what you'll actually cook in the next few days, not a whole month. Last, group items by type — fruit, leafy greens, vegetables — which makes it harder to forget something and faster to shop.",
      },
    },
    {
      '@type': 'Question',
      name: 'Which fruits and vegetables should stay out of the fridge?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Bananas, tomatoes, potatoes, onions, and garlic do better outside the fridge. Cold changes their texture, and for bananas and tomatoes, it stalls ripening in a way that does not reverse. Keep these somewhere cool, dry, and out of direct light.',
      },
    },
    {
      '@type': 'Question',
      name: 'How do you tell if produce is actually fresh at the store?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: "Smell, firmness, and color cover most of it. Ripe fruit smells through the skin, not just when you cut it open. Fresh leaves snap with a dry crack instead of folding limply. Even, vivid color usually means a recent harvest — a single soft, dark spot is where rot has already started.",
      },
    },
    {
      '@type': 'Question',
      name: 'How much produce should you buy to avoid waste?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'A practical rule is to buy for 3-4 days at a time, not for a full week in one trip. Produce loses quality fast once it leaves the store. Shopping two or three times a week, instead of one big haul, cuts down on what rots forgotten in the crisper drawer.',
      },
    },
    {
      '@type': 'Question',
      name: 'Can you carry fruit and vegetables in the same bag?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'In the cart, sure. At home, store them apart when you can. Apples, bananas, and avocados release ethylene gas, which speeds up ripening in whatever sits near them — including leafy greens, which wilt faster around ripening fruit. Separating them in storage buys most produce extra days.',
      },
    },
  ],
}

export const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'Produce Shopping List: How to Buy Without the Waste',
  description: 'A produce shopping list that groups fruit, vegetables, and leafy greens by category, how to pick for freshness at the store, and how to store it so it lasts.',
  image: 'https://images.pexels.com/photos/6658686/pexels-photo-6658686.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630',
  datePublished: '2026-12-11',
  dateModified: '2026-12-11',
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
    '@id': 'https://www.miseemcasa.com.br/en/blog/lista-de-compras-hortifruti',
  },
}

export const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.miseemcasa.com.br' },
    { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://www.miseemcasa.com.br/en/blog' },
    { '@type': 'ListItem', position: 3, name: 'Produce shopping list', item: 'https://www.miseemcasa.com.br/en/blog/lista-de-compras-hortifruti' },
  ],
}

export default function HortifrutiEn() {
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
            <li className="breadcrumb-current" aria-current="page">Produce shopping list</li>
          </ol>
        </nav>

        <div className="blog-header reveal">
          <div className="blog-meta">
            <span className="blog-meta-author">Gus</span>
            <span className="blog-meta-sep">·</span>
            <time className="blog-date" dateTime="2026-12-11">Dec 11, 2026</time>
            <span className="blog-meta-sep">·</span>
            <span className="blog-read">7 min read</span>
            <span className="blog-meta-sep">·</span>
            <a href="/en/blog" className="blog-meta-link">Blog</a>
          </div>

          <h1 className="blog-h1">
            How to Build a Produce List You Won&apos;t Half-Throw-Out
          </h1>
          <p className="blog-desc">
            You walk into the produce section with no list, come out with three unripe avocados, and somehow still without the onion you needed for dinner. It should be the easiest part of the shopping trip, and it is the part most people get wrong — because nobody writes down &quot;onion&quot; until they are already staring at the wrong pile.
          </p>

          <div className="answer-box">
            <p>
              A <strong>produce shopping list</strong> groups fresh fruit, vegetables, and leafy greens separately — the part of a grocery run that spoils in days, not months, and needs the right amount, not a stockpile.
              Build it by category, check what is already at home first, and shop for the week ahead, not the whole month.
            </p>
          </div>

          <img
            src="https://images.pexels.com/photos/6658686/pexels-photo-6658686.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630"
            alt="Outdoor market stall with bananas, pomegranates, and a colorful mix of fresh fruit"
            className="blog-hero-img"
            width="1200"
            height="630"
            loading="eager"
          />
          <p className="blog-img-credit">Photo: Outside Chance / Pexels</p>
        </div>

        <article className="prose">

          <nav className="toc" aria-label="Article contents">
            <p className="toc-title">In this article</p>
            <ol className="toc-list">
              <li><a href="#what-is-it">What counts as produce</a></li>
              <li><a href="#build-list">How to build the list before you shop</a></li>
              <li><a href="#pick-fresh">How to pick for freshness at the store</a></li>
              <li><a href="#how-much">How much to buy without wasting it</a></li>
              <li><a href="#storing">How to store it once you get home</a></li>
              <li><a href="#faq">FAQ</a></li>
            </ol>
          </nav>

          {/* WHAT COUNTS */}
          <h2 id="what-is-it">What counts as produce</h2>

          <p>
            Produce is the store&apos;s name for fresh fruit, vegetables, and leafy greens. It is everything that comes straight off a plant or a tree, with nothing canned, boxed, or frozen in between.
          </p>
          <p>
            The difference from the pantry is simple: the pantry holds what lasts for months. Produce lasts for days. Rice and beans wait on a shelf until you need them. Lettuce does not wait — it either becomes dinner this week or it becomes compost.
          </p>
          <p>
            That changes how the list should work. It is not one long jumbled line. It is really three groups, each with its own logic:
          </p>
          <ul className="item-list">
            <li><strong>Fruit</strong> — bananas, apples, oranges, grapes, avocados, lemons</li>
            <li><strong>Leafy greens</strong> — lettuce, kale, spinach, arugula, fresh herbs</li>
            <li><strong>Vegetables</strong> — tomatoes, onions, potatoes, carrots, zucchini, peppers</li>
          </ul>
          <p>
            Splitting the list into groups while you write it heads off a common mistake: remembering the fruit for dessert and forgetting the vegetable for Monday&apos;s dinner, because both were floating loose in the same mental line.
          </p>

          {/* BUILD LIST */}
          <div className="h2-img-block">
            <img
              src="https://images.pexels.com/photos/37321079/pexels-photo-37321079.jpeg?auto=compress&cs=tinysrgb&w=760&h=380"
              alt="Colorful assortment of fresh vegetables on display at an outdoor market stall"
              className="blog-inline-img"
              width="760"
              height="380"
              loading="lazy"
            />
            <p className="blog-img-credit">Photo: Muhamad Guruh Budi Hartono / Pexels</p>
          </div>

          <h2 id="build-list" className="img-above">How to build the list before you shop</h2>

          <p>
            Food-waste researchers consistently land on the same first step, and it has nothing to do with the store — it is about your own kitchen. Before writing anything down, check what is already sitting in the fruit bowl and the crisper drawer.
          </p>
          <p>
            After that, think about what you will realistically cook in the next few days, not some ideal week that never actually happens. If Thursday&apos;s recipe calls for a bell pepper and Thursday cooking never happens, that pepper just sits there going soft for nothing.
          </p>
          <p>
            Third step: split the list by group, the same way as the categories above. Grouping the list this way is a standard anti-waste tactic, whether you are shopping in person, online, or having groceries delivered.
          </p>
          <p>
            This gets a lot easier once a week&apos;s worth of meals is already mapped out — the produce list practically writes itself out of a <a href="/en/funcionalidades/cardapio-semanal">weekly meal plan</a>, instead of starting from zero every time you walk into the store.
          </p>

          {/* PICK FRESH */}
          <h2 id="pick-fresh">How to pick for freshness at the store</h2>

          <p>
            A good price does not make up for soft, tired produce. Three senses handle most of the decision: smell, firmness, and color.
          </p>
          <p>
            <strong>Fruit.</strong> Ripe fruit smells through the skin without you needing to hold it up to your nose. A dull skin or a faint fermented smell means it is already past its window. Press gently: it should give a little, not cave in.
          </p>
          <p>
            <strong>Leafy greens.</strong> Fresh leaves snap with a dry crack when you bend them. If they fold limp without any resistance, they have already lost water and will not last as long at home as they look like they should.
          </p>
          <p>
            <strong>Vegetables.</strong> Even color, firm skin, no dark soft spots. A tomato with one soft patch has already started rotting from the inside, even if the rest still looks fine.
          </p>
          <p>
            A trick most people never hear: pick it up and feel the weight. A heavier piece for its size usually holds more water and less woody fiber — it is often fresher than a lighter, shriveled neighbor sitting right next to it.
          </p>

          {/* HOW MUCH */}
          <h2 id="how-much">How much to buy without wasting it</h2>

          <p>
            In the US, fresh produce is consistently the most wasted food category in the average household — government loss estimates put the share of fruit and vegetables that go uneaten well above what happens with grains or canned goods. Most of that starts at home, with buying more than any actual meal plan calls for.
          </p>
          <p>
            The practical rule: buy for 3-4 days at a time, not for an entire week in one trip. Shopping two or three times a week tends to waste less produce than one giant monthly haul, because produce loses quality fast once it leaves the store shelf.
          </p>
          <p>
            This sounds like more work. In practice, it is the opposite: less leftover produce in the fridge means fewer soft tomatoes rediscovered behind the mayonnaise jar, found only once the smell gives it away.
          </p>
          <p>
            To get the quantity right, think in servings per meal, not round numbers of pounds. One head of lettuce makes 3-4 servings of salad — in a two-person household, half of it sits there wilting before the weekend.
          </p>

          {/* STORING */}
          <div className="h2-img-block">
            <img
              src="https://images.pexels.com/photos/4443442/pexels-photo-4443442.jpeg?auto=compress&cs=tinysrgb&w=760&h=380"
              alt="Colorful array of fresh fruits and vegetables neatly arranged inside a refrigerator"
              className="blog-inline-img"
              width="760"
              height="380"
              loading="lazy"
            />
            <p className="blog-img-credit">Photo: Polina Tankilevitch / Pexels</p>
          </div>

          <h2 id="storing" className="img-above">How to store it once you get home</h2>

          <p>
            Not everything from the produce aisle belongs in the fridge. Bananas, tomatoes, potatoes, onions, and garlic do better left out, somewhere cool, dry, and out of direct light. Cold changes their texture, and for bananas and tomatoes specifically, it stalls ripening in a way that does not reverse once you take them back out.
          </p>
          <p>
            Everything else — leafy greens, most vegetables, fruit that is already ripe — goes into the right drawer of the fridge. For anyone who wants a full zone-by-zone breakdown, there is a complete guide on <a href="/en/blog/como-organizar-a-despensa">organizing the pantry</a> alongside the fridge.
          </p>
          <p>
            One detail that explains half of all premature wilting: apples, bananas, and avocados release ethylene gas, which speeds up ripening in anything nearby. A lettuce stored next to a ripening avocado wilts in half the time. Keeping these apart in storage buys most produce a few extra days.
          </p>
          <p>
            With the <a href="/en/funcionalidades/despensa">pantry</a> up to date, it is easy to see what is actually missing before you leave the house — and the next produce <a href="/en/funcionalidades/lista-de-compras">shopping list</a> starts already knowing what it needs.
          </p>

          {/* FAQ */}
          <h2 id="faq">Frequently asked questions about produce shopping lists</h2>
          <ul className="faq-list">
            <li className="faq-item">
              <p className="faq-q">What counts as produce on a shopping list?</p>
              <p className="faq-a">
                Fresh fruit, vegetables, and leafy greens — anything that spoils in days, not months. Tomatoes, onions, potatoes, lettuce, bananas, and oranges all count. Canned goods, dried grains, and frozen items belong in the pantry instead.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">What&apos;s the right order for building a produce list?</p>
              <p className="faq-a">
                Check what is already at home first. Then think about what you will actually cook in the next few days, not a whole month. Last, group items by type — fruit, leafy greens, vegetables — to avoid forgetting something and shop faster.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Which fruits and vegetables should stay out of the fridge?</p>
              <p className="faq-a">
                Bananas, tomatoes, potatoes, onions, and garlic do better outside. Cold changes their texture, and for bananas and tomatoes, it stalls ripening for good. Keep these somewhere cool, dry, and out of direct light.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">How do you tell if produce is actually fresh at the store?</p>
              <p className="faq-a">
                Smell, firmness, and color cover most of it. Ripe fruit smells through the skin. Fresh leaves snap with a dry crack. Even, vivid color means a recent harvest — a single dark soft spot means rot has already started.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">How much produce should you buy to avoid waste?</p>
              <p className="faq-a">
                Buy for 3-4 days at a time, not a full week in one trip. Shopping two or three times a week, instead of one big monthly haul, cuts down on what rots forgotten in the crisper drawer.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Can you carry fruit and vegetables in the same bag?</p>
              <p className="faq-a">
                In the cart, sure. At home, store them apart when you can. Apples, bananas, and avocados release ethylene and speed up ripening nearby — including leafy greens, which wilt faster around ripening fruit.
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
                Founder of Mise. Grocery shops every week and still forgets an ingredient sometimes.
                Built the app to fix the problem he had for himself in the kitchen.
              </p>
            </div>
          </div>

          <div className="blog-cta reveal">
            <h2>Produce without the mental checklist. List ready before you leave.</h2>
            <p>
              With Mise, you see what is missing from the <a href="/en/funcionalidades/despensa">pantry</a> before you head out — and your{' '}
              <a href="/en/funcionalidades/lista-de-compras">shopping list</a> comes out grouped by category, nothing forgotten.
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
