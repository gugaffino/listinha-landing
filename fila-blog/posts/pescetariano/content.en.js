import RevealObserver from '../../../../components/RevealObserver'
import { BrandIcon } from '../../../../components/Icon'
import SiteNav from '../../../../components/SiteNav'

export const metadata = {
  title: 'Pescatarian: What It Means, What to Eat, and a 7-Day Menu',
  description: 'A pescatarian keeps fish but drops red meat, pork, and poultry. What it means, how it differs from vegetarian, what to eat, what to skip, and a 7-day menu.',
  alternates: {
    canonical: 'https://www.miseemcasa.com.br/en/blog/pescetariano',
    languages: {
      pt: 'https://www.miseemcasa.com.br/pt/blog/pescetariano',
      en: 'https://www.miseemcasa.com.br/en/blog/pescetariano',
      es: 'https://www.miseemcasa.com.br/es/blog/pescetariano',
      'x-default': 'https://www.miseemcasa.com.br/pt/blog/pescetariano',
    },
  },
  openGraph: {
    title: 'Pescatarian: What It Means, What to Eat, and a 7-Day Menu',
    description: 'A pescatarian keeps fish but drops red meat, pork, and poultry. What it means, how it differs from vegetarian, what to eat, what to skip, and a 7-day menu.',
    type: 'article',
    url: 'https://www.miseemcasa.com.br/en/blog/pescetariano',
    images: [
      {
        url: 'https://images.pexels.com/photos/8352344/pexels-photo-8352344.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630',
        width: 1200,
        height: 630,
        alt: 'Colorful display of fresh fish and seafood on ice at a market stall — the core of a pescatarian diet',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Pescatarian: What It Means, What to Eat, and a 7-Day Menu',
    description: 'A pescatarian keeps fish but drops red meat, pork, and poultry. What it means, how it differs from vegetarian, what to eat, what to skip, and a 7-day menu.',
    images: ['https://images.pexels.com/photos/8352344/pexels-photo-8352344.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630'],
  },
}

export const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Is a pescatarian a vegetarian?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Technically no. Vegetarian, in the most common definition, excludes all meat, fish included. Pescatarian is its own category: the base is vegetarian — fruits, vegetables, grains, legumes — but fish and seafood stay on the plate. People often say "vegetarian who eats fish" as shorthand, but the correct term is pescatarian.',
      },
    },
    {
      '@type': 'Question',
      name: 'What is the difference between pescatarian and flexitarian?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'A pescatarian follows a fixed rule: fish yes, everything else no. A flexitarian has no fixed rule — mostly plant-based, but meat, poultry, or fish shows up occasionally with no set line. Pescatarian is a diet with a clear boundary. Flexitarian is a general direction, not a boundary.',
      },
    },
    {
      '@type': 'Question',
      name: 'Can a pescatarian eat eggs and cheese?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes, in most definitions. The pescatarian diet excludes land-animal meat — beef, pork, chicken, deli meats — but keeps eggs and dairy, the same way an ovo-lacto vegetarian diet does. Anyone who wants to go further can cut dairy on their own, but that is not part of the diet by default.',
      },
    },
    {
      '@type': 'Question',
      name: 'Does the pescatarian diet help you lose weight?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'It can help, but it is not automatic. The diet tends to carry more fiber and less saturated fat than an eating pattern built around daily red meat, which supports fullness at fewer calories. But it is entirely possible to gain weight as a pescatarian the same way it is possible as an omnivore — it comes down to total calories, not just which meat is excluded.',
      },
    },
    {
      '@type': 'Question',
      name: 'Is being pescatarian expensive?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'It depends on the fish. Canned tuna, sardines, tilapia, and other farmed whitefish usually cost about the same as chicken. Salmon, fresh tuna, and shellfish like shrimp and octopus cost noticeably more. A balanced pescatarian diet that leans on cheaper fish day-to-day, with pricier fish as the occasional treat, does not need to cost more than a diet built around quality beef.',
      },
    },
    {
      '@type': 'Question',
      name: 'Does a pescatarian risk missing any nutrients?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Less than a strict vegetarian does. Fish covers a good share of the vitamin B12, heme iron, and omega-3 that vegetarians often need to supplement or chase through less efficient plant sources. The real thing to watch is variety — relying only on canned tuna, for example, raises a real concern about mercury with very frequent consumption.',
      },
    },
  ],
}

export const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'Pescatarian: What It Means, What to Eat, and a 7-Day Menu',
  description: 'A pescatarian keeps fish but drops red meat, pork, and poultry. What it means, how it differs from vegetarian, what to eat, what to skip, and a 7-day menu.',
  image: 'https://images.pexels.com/photos/8352344/pexels-photo-8352344.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630',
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
    '@id': 'https://www.miseemcasa.com.br/en/blog/pescetariano',
  },
}

export const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.miseemcasa.com.br' },
    { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://www.miseemcasa.com.br/en/blog' },
    { '@type': 'ListItem', position: 3, name: 'Pescatarian', item: 'https://www.miseemcasa.com.br/en/blog/pescetariano' },
  ],
}

export default function PescatarianEn() {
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
            <li className="breadcrumb-current" aria-current="page">Pescatarian</li>
          </ol>
        </nav>

        <div className="blog-header reveal">
          <div className="blog-meta">
            <span className="blog-meta-author">Gus</span>
            <span className="blog-meta-sep">·</span>
            <time className="blog-date" dateTime="__DATE_ISO__">__DATE_EN__</time>
            <span className="blog-meta-sep">·</span>
            <span className="blog-read">7 min read</span>
            <span className="blog-meta-sep">·</span>
            <a href="/en/blog" className="blog-meta-link">Blog</a>
          </div>

          <h1 className="blog-h1">
            Pescatarian Diet: What to Eat, What to Skip, and How to Start
          </h1>
          <p className="blog-desc">
            Cutting out meat entirely is a big jump. Cutting out just red meat and poultry, while keeping fish, is the middle ground a lot of people do not even know has a name. Here is what pescatarian actually means, what changes in the kitchen, and a 7-day menu to test before deciding if it sticks.
          </p>

          <div className="answer-box">
            <p>
              <strong>Pescatarian</strong> describes someone who eats a mostly vegetarian diet — fruits, vegetables, grains, legumes — but keeps fish and seafood on the plate.
              Beef, pork, and poultry are out; eggs and dairy, in most definitions, stay in.
            </p>
          </div>

          <img
            src="https://images.pexels.com/photos/8352344/pexels-photo-8352344.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630"
            alt="Colorful display of fresh fish and seafood on ice at a market stall — the core of a pescatarian diet"
            className="blog-hero-img"
            width="1200"
            height="630"
            loading="eager"
          />
          <p className="blog-img-credit">Photo: Kindel Media / Pexels</p>
        </div>

        <article className="prose">

          <nav className="toc" aria-label="Article contents">
            <p className="toc-title">In this article</p>
            <ol className="toc-list">
              <li><a href="#what-is-it">What pescatarian means</a></li>
              <li><a href="#differences">Pescatarian vs. vegetarian vs. flexitarian</a></li>
              <li><a href="#what-to-eat">What you can eat</a></li>
              <li><a href="#what-to-skip">What is off the table</a></li>
              <li><a href="#menu">7-day menu</a></li>
              <li><a href="#benefits">Benefits</a></li>
              <li><a href="#watch-out">What to watch out for</a></li>
              <li><a href="#worth-it">Is it worth it?</a></li>
              <li><a href="#faq">FAQ</a></li>
            </ol>
          </nav>

          {/* WHAT IS IT */}
          <div className="h2-img-block">
            <img
              src="https://images.pexels.com/photos/20121107/pexels-photo-20121107.jpeg?auto=compress&cs=tinysrgb&w=760&h=380"
              alt="Fresh mackerel displayed at an open-air market stall — a fish allowed on the pescatarian diet"
              className="blog-inline-img"
              width="760"
              height="380"
              loading="lazy"
            />
            <p className="blog-img-credit">Photo: Nadine Ginzel / Pexels</p>
          </div>

          <h2 id="what-is-it" className="img-above">What pescatarian means</h2>

          <p>
            A <strong>pescatarian</strong> eats a mostly vegetarian diet — fruits, vegetables, whole grains, legumes — and keeps fish and seafood as the only animal protein. The term dates to around 1990, a blend of the Italian <em>pesce</em> (fish) and "vegetarian." It is not a recent diet-blog coinage — it has been in English dictionaries for decades.
          </p>
          <p>
            The logic behind it is practical, not ideological. It cuts the meat with the heaviest environmental footprint and the strongest link to cardiovascular disease — red and processed meat — without giving up the convenience of a complete animal protein in the fridge. For anyone trying to go vegetarian and getting stuck the first time dinner has no obvious option, pescatarian is usually the bridge that actually works.
          </p>
          <p>
            There is no governing body defining the exact rules of pescatarianism — everyone adjusts their own level of strictness. The common thread, though, stays the same: no land-animal meat, fish allowed.
          </p>

          {/* DIFFERENCES */}
          <h2 id="differences">Pescatarian vs. vegetarian vs. flexitarian</h2>

          <p>
            The three terms show up jumbled on restaurant menus and trip up people who already know what they eat. The difference is in the rule, not the intent.
          </p>
          <ul className="item-list">
            <li><strong>Vegetarian:</strong> no meat at all, fish included. Eggs and dairy vary by subtype (lacto-ovo, lacto, etc.)</li>
            <li><strong>Vegan:</strong> no animal products whatsoever — no honey, no dairy, no eggs.</li>
            <li><strong>Pescatarian:</strong> mostly vegetarian base with fish and seafood allowed. Eggs and dairy usually stay.</li>
            <li><strong>Flexitarian:</strong> eats mostly plant-based, but with no fixed rule — meat, poultry, or fish shows up occasionally, with no set line.</li>
          </ul>
          <p>
            The practical difference between pescatarian and flexitarian is the boundary. Pescatarian has a clear rule: fish yes, nothing else. Flexitarian has no boundary at all — it is a general direction, easier to follow and easier to forget by midweek.
          </p>

          {/* WHAT TO EAT */}
          <h2 id="what-to-eat">What you can eat as a pescatarian</h2>

          <p>
            The list of allowed foods is longer than in most meat-restrictive diets — that is exactly what makes pescatarianism easier to stick with long term.
          </p>

          <h3>Fish and seafood</h3>
          <ul className="item-list">
            <li><strong>Budget-friendly fish:</strong> tilapia, sardines, mackerel, cod</li>
            <li><strong>Higher-end fish:</strong> salmon, tuna, sea bass, halibut</li>
            <li><strong>Shellfish:</strong> shrimp, squid, octopus, mussels, oysters</li>
            <li>Canned options: canned tuna and sardines work fine and save a rushed weeknight</li>
          </ul>

          <h3>Plant-based staples</h3>
          <ul className="item-list">
            <li>Fruits, vegetables, and greens — no restriction</li>
            <li>Whole grains: brown rice, oats, quinoa</li>
            <li>Legumes: beans, lentils, chickpeas — important for non-heme iron</li>
            <li>Nuts and seeds: walnuts, almonds, cashews</li>
          </ul>

          <h3>Eggs and dairy</h3>
          <p>
            Allowed in most definitions. Eggs, cheese, yogurt, and milk stay on the menu the same way they do for a lacto-ovo vegetarian. Anyone who wants to go further can cut dairy by personal choice — it is not a requirement of the diet.
          </p>

          {/* WHAT TO SKIP */}
          <h2 id="what-to-skip">What is off the table</h2>

          <p>
            The list of what goes is shorter and more direct than most other restrictive diets — it is just land-animal meat.
          </p>
          <ul className="item-list">
            <li>Beef — all cuts</li>
            <li>Pork — including bacon and ham</li>
            <li>Poultry — chicken, turkey, duck</li>
            <li>Deli meat — salami, bologna, sausage</li>
            <li>Stocks and seasoning packets made with meat extract</li>
          </ul>
          <p>
            Your <a href="/en/funcionalidades/lista-de-compras">shopping list</a> changes less than it sounds like it would: the produce, grains, and fish counter aisles stay exactly the same. What disappears is just one aisle — the one with red meat and poultry.
          </p>

          {/* MENU */}
          <div className="h2-img-block">
            <img
              src="https://images.pexels.com/photos/1640771/pexels-photo-1640771.jpeg?auto=compress&cs=tinysrgb&w=760&h=380"
              alt="Meal-prep containers with chickpeas, rice, and colorful vegetables — an organized pescatarian weekly menu"
              className="blog-inline-img"
              width="760"
              height="380"
              loading="lazy"
            />
            <p className="blog-img-credit">Photo: Ella Olsson / Pexels</p>
          </div>

          <h2 id="menu" className="img-above">7-day menu</h2>

          <p>
            A sample balanced pescatarian week, mixing cheaper fish midweek with something more special on the weekend. Plan your <a href="/en/funcionalidades/cardapio-semanal">weekly menu</a> ahead of time — deciding dinner at the last minute is the most common reason chicken sneaks back in.
          </p>

          <ul className="item-list">
            <li><strong>Monday:</strong> Spinach omelet (breakfast) · Grilled tilapia with brown rice (lunch) · Lentil soup (dinner)</li>
            <li><strong>Tuesday:</strong> Yogurt with granola (breakfast) · Chickpea salad with tuna (lunch) · Baked sardines with vegetables (dinner)</li>
            <li><strong>Wednesday:</strong> Scrambled eggs with tomato (breakfast) · Baked salmon with quinoa (lunch) · Shrimp wrap (dinner)</li>
            <li><strong>Thursday:</strong> Banana smoothie (breakfast) · Fish stew (lunch) · Grilled mackerel with mashed potatoes (dinner)</li>
            <li><strong>Friday:</strong> Oat pancakes (breakfast) · Shrimp risotto (lunch) · Tuna poke bowl (dinner)</li>
            <li><strong>Saturday:</strong> Poached eggs with avocado (breakfast) · Fish stew with coconut milk (lunch) · Ceviche (dinner)</li>
            <li><strong>Sunday:</strong> Pancakes with fruit (breakfast) · Grilled octopus with potatoes (lunch) · Vegetable and lentil soup (dinner)</li>
          </ul>

          <div className="blog-inline-cta">
            <p>Plan the week&apos;s menu. <em>Mise turns it into a list.</em></p>
            <a href="https://listinha-puce.vercel.app" className="btn btn-primary" target="_blank" rel="noopener">
              Start free →
            </a>
          </div>

          {/* BENEFITS */}
          <h2 id="benefits">Benefits</h2>

          <h3>Covers what a vegetarian diet can miss</h3>
          <p>
            Vitamin B12, heme iron, and omega-3 are among the things strict vegetarians often need to watch closely, sometimes with a supplement. Fish delivers all three directly — without relying on plant sources the body absorbs less efficiently.
          </p>

          <h3>Omega-3 without extra effort</h3>
          <p>
            Fatty fish like sardines, salmon, and mackerel are the most efficient omega-3 source there is. Eating fish two to three times a week already covers a good share of the recommendation, no fish-oil capsule required.
          </p>

          <h3>Less of the meat with the heaviest footprint</h3>
          <p>
            Beef has the largest carbon footprint per pound among common animal proteins. Swapping most red meat for fish cuts that impact without requiring giving up animal protein entirely — the reason cited most often by people who choose pescatarian over going straight to vegetarian.
          </p>

          {/* WATCH OUT */}
          <h2 id="watch-out">What to watch out for</h2>

          <h3>Mercury in larger fish</h3>
          <p>
            Bigger fish higher up the food chain — tuna, swordfish, shark — accumulate more mercury. Eating a variety, mixing in smaller fish like sardines and tilapia, lowers the risk a lot. Pregnant or breastfeeding people and young children should avoid the large high-mercury fish and follow medical advice. Relying only on canned tuna every single day is the scenario that raises real concern.
          </p>

          <h3>The cost of good fish</h3>
          <p>
            Salmon, shellfish, and fresh fish-counter fish cost more than chicken — in some cases more than quality beef. The practical fix is cheap fish (sardines, tilapia, canned) day-to-day and pricier fish as a weekend exception, not the backbone of the week.
          </p>

          <h3>How the fish gets caught</h3>
          <p>
            Not every fish is equally sustainable — overfishing is a real problem for some species. Looking for a sustainable-seafood certification or choosing farmed and local species reduces that impact, but it takes attention that generic supermarket meat does not require.
          </p>

          {/* WORTH IT */}
          <h2 id="worth-it">Is it worth it?</h2>

          <p>It depends on what is driving the change.</p>
          <p>
            If the goal is cutting red meat for heart health or environmental impact without giving up complete animal protein, pescatarian is one of the easiest paths to actually stick with — far easier than cutting all meat at once. It is also the most common entry point for people considering vegetarian and wanting to test the waters first.
          </p>
          <p>
            If the goal is simply weight loss, which specific meat you cut matters less than your total weekly calories. A well-built <a href="/en/blog/lista-de-compras-saudavel">healthy shopping list</a> handles that regardless of whether red meat is on it.
          </p>
          <p>
            Compared with the <a href="/en/blog/dieta-carnivora">carnivore diet</a>, which goes the opposite direction and cuts everything that is not animal, pescatarian is the middle ground that survives a family dinner — nobody asks why you are not eating the chicken.
          </p>

          {/* FAQ */}
          <h2 id="faq">Frequently asked questions about pescatarianism</h2>

          <ul className="faq-list">
            <li className="faq-item">
              <p className="faq-q">Is a pescatarian a vegetarian?</p>
              <p className="faq-a">
                Technically no. Vegetarian excludes all meat, fish included. Pescatarian has a vegetarian base but keeps fish and seafood on the plate — it is its own category, not a subtype of vegetarian.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">What is the difference between pescatarian and flexitarian?</p>
              <p className="faq-a">
                Pescatarian follows a fixed rule: fish yes, other meat no. Flexitarian has no fixed rule — mostly plant-based, but any meat shows up occasionally with no set line.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Can a pescatarian eat eggs and cheese?</p>
              <p className="faq-a">
                Yes, in most definitions. The diet excludes land-animal meat — beef, pork, chicken, deli meat — but keeps eggs and dairy, like a lacto-ovo vegetarian diet.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Does the pescatarian diet help you lose weight?</p>
              <p className="faq-a">
                It can help, but it is not automatic. It tends to carry more fiber and less saturated fat than a diet built around daily red meat, but the outcome still depends on total weekly calories, not just the meat excluded.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Is being pescatarian expensive?</p>
              <p className="faq-a">
                It depends on the fish. Canned tuna, sardines, and tilapia cost about the same as chicken. Salmon and shellfish cost more. Leaning on cheap fish day-to-day and pricier fish as the exception keeps the cost close to a diet built around quality beef.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Does a pescatarian risk missing any nutrients?</p>
              <p className="faq-a">
                Less than a strict vegetarian. Fish covers a good share of vitamin B12, heme iron, and omega-3. The real thing to watch is variety — relying only on canned tuna raises a real concern about mercury with very frequent consumption.
              </p>
            </li>
          </ul>

          {/* AUTHOR */}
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
                Founder of Mise. Spent a month trying to go pescatarian and found out the problem was never the fish — it was remembering to thaw it in time.
              </p>
            </div>
          </div>

          <div className="blog-cta reveal">
            <h2>
              Fish in the pantry.<br />
              <em>List ready before you shop.</em>
            </h2>
            <p>
              Connects your menu, pantry, and shopping list in one place.
              Pescatarian, vegetarian, or omnivore — whatever you decide to eat, the list is already made.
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
