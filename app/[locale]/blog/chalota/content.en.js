import RevealObserver from '../../../../components/RevealObserver'
import { BrandIcon } from '../../../../components/Icon'
import SiteNav from '../../../../components/SiteNav'

export const metadata = {
  title: 'Shallots: What They Are, and How They Differ From Onions',
  description: 'Shallots are a milder, sweeter cousin of the onion that cost more and cook faster. See how they differ from onions and scallions, and when to actually use one.',
  alternates: {
    canonical: 'https://www.miseemcasa.com.br/en/blog/chalota',
    languages: {
      pt: 'https://www.miseemcasa.com.br/pt/blog/chalota',
      en: 'https://www.miseemcasa.com.br/en/blog/chalota',
      es: 'https://www.miseemcasa.com.br/es/blog/chalota',
      'x-default': 'https://www.miseemcasa.com.br/pt/blog/chalota',
    },
  },
  openGraph: {
    title: 'Shallots: What They Are, and How They Differ From Onions',
    description: 'Shallots are a milder, sweeter cousin of the onion that cost more and cook faster. See how they differ from onions and scallions, and when to actually use one.',
    type: 'article',
    url: 'https://www.miseemcasa.com.br/en/blog/chalota',
    images: [
      {
        url: 'https://images.pexels.com/photos/37321079/pexels-photo-37321079.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630',
        width: 1200,
        height: 630,
        alt: 'A variety of fresh vegetables at an outdoor market stand — the same allium family shallots belong to',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Shallots: What They Are, and How They Differ From Onions',
    description: 'Shallots are a milder, sweeter cousin of the onion that cost more and cook faster. See how they differ from onions and scallions, and when to actually use one.',
    images: ['https://images.pexels.com/photos/37321079/pexels-photo-37321079.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630'],
  },
}

export const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Is a shallot the same thing as an onion?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Botanically, yes — a shallot is a cultivar group of the same species as the common onion (Allium cepa), not a different plant. In the kitchen, though, they behave differently: shallots are smaller, grow in clusters like garlic, taste milder and sweeter, and cost more. That is reason enough to treat it as its own ingredient, even though it is a close relative.',
      },
    },
    {
      '@type': 'Question',
      name: 'Can I substitute onion for shallot in a recipe?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes, in most cases. Use about half the amount of finely diced yellow or red onion, since its flavor is stronger. The result changes slightly — you lose the sweetness and subtlety a shallot brings — but it works fine in sautés, sauces, and braises. In vinaigrettes or raw preparations, where the shallot is the star, the swap is more noticeable.',
      },
    },
    {
      '@type': 'Question',
      name: 'Are shallots more expensive than onions?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes, noticeably. Shallots take longer to grow and yield less per plant than onions, and demand is smaller, which keeps supply tighter. A pound of shallots typically costs three to five times more than a pound of yellow onions at a regular grocery store. That is why most people buy just a few for a specific recipe rather than using them as an everyday base.',
      },
    },
    {
      '@type': 'Question',
      name: 'Do shallots have more calories than onions?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'By weight, yes — shallots have more calories and natural sugar than onions, roughly 72 calories per 100g versus 40 for a yellow onion. But the amount used in a recipe is small, usually one or two minced shallots. At that scale, the calorie difference barely registers next to everything else on the plate.',
      },
    },
    {
      '@type': 'Question',
      name: 'What is the difference between a shallot and a scallion?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'They are different plants entirely, despite the similar-sounding names. A scallion (green onion) is harvested young, before a mature bulb forms, and has an edible green stalk attached to a small white base. A shallot is harvested mature, like an onion, with no green top — just a papery, copper-skinned bulb. If a recipe calls for chopping the green part, it means scallion, not shallot.',
      },
    },
    {
      '@type': 'Question',
      name: 'How do I store shallots so they last?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Same as onions: a cool, dry, well-ventilated spot, away from direct light, not in the fridge. Do not store them near potatoes — the moisture potatoes give off makes shallots rot faster. Stored that way, they keep for three to four weeks. Once cut, refrigerate in a sealed container and use within three days.',
      },
    },
  ],
}

export const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'Shallots: What They Are, and How They Differ From Onions',
  description: 'Shallots are a milder, sweeter cousin of the onion that cost more and cook faster. See how they differ from onions and scallions, and when to actually use one.',
  image: 'https://images.pexels.com/photos/37321079/pexels-photo-37321079.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630',
  datePublished: '2026-09-14',
  dateModified: '2026-09-14',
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
    '@id': 'https://www.miseemcasa.com.br/en/blog/chalota',
  },
}

export const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.miseemcasa.com.br' },
    { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://www.miseemcasa.com.br/en/blog' },
    { '@type': 'ListItem', position: 3, name: 'Shallots', item: 'https://www.miseemcasa.com.br/en/blog/chalota' },
  ],
}

export default function ShallotEn() {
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
            <time className="blog-date" dateTime="2026-09-14">Sep 14, 2026</time>
            <span className="blog-meta-sep">·</span>
            <span className="blog-read">7 min read</span>
            <span className="blog-meta-sep">·</span>
            <a href="/en/blog" className="blog-meta-link">Blog</a>
          </div>

          <h1 className="blog-h1">
            Shallots: Why They Cost More Than Onions, and When That Is Worth It
          </h1>
          <p className="blog-desc">
            Every fancy French recipe calls for minced shallot. Almost none of them explain what actually sets it apart from a regular onion, or why it costs three times as much at the store. Here is the useful version: what a shallot is, when it genuinely changes a dish, and when a regular onion does the exact same job for less.
          </p>

          <div className="answer-box">
            <p>
              <strong>A shallot</strong> is a vegetable in the same species as the common onion (<em>Allium cepa</em>), just a different cultivar — smaller, with copper-colored skin and pale purple-tinged flesh underneath.
              It grows in clusters, like garlic, and tastes milder, sweeter, and slightly garlicky.
              It is pricier and more delicate than a regular onion, which is exactly why it earns its place in dishes that call for subtlety, not in an everyday sauté.
            </p>
          </div>

          <img
            src="https://images.pexels.com/photos/37321079/pexels-photo-37321079.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630"
            alt="A variety of fresh vegetables at an outdoor market stand — the same allium family shallots belong to"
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
              <li><a href="#what-is-it">What a shallot is</a></li>
              <li><a href="#shallot-vs-onion">Shallot vs. onion: what actually differs</a></li>
              <li><a href="#shallot-vs-scallion">Shallot vs. scallion: the mix-up that trips everyone up</a></li>
              <li><a href="#benefits">Nutrition and benefits</a></li>
              <li><a href="#how-to-use">How to use shallots in the kitchen</a></li>
              <li><a href="#buying-storing">How to buy and store them</a></li>
              <li><a href="#faq">FAQ</a></li>
            </ol>
          </nav>

          {/* WHAT IS IT */}
          <div className="h2-img-block">
            <img
              src="https://images.pexels.com/photos/33214226/pexels-photo-33214226.jpeg?auto=compress&cs=tinysrgb&w=760&h=380"
              alt="Fresh vegetables on display at a grocery store shelf — the allium family shallots belong to"
              className="blog-inline-img"
              width="760"
              height="380"
              loading="lazy"
            />
            <p className="blog-img-credit">Photo: 阿凯 AARONK / Pexels</p>
          </div>

          <h2 id="what-is-it" className="img-above">What a shallot is</h2>

          <p>
            A shallot (<em>Allium cepa</em> var. <em>aggregatum</em>) belongs to the exact same botanical species as the common onion — it is not a different plant, it is a different cultivar of it. Plenty of people assume it is some distant cousin of the onion; in reality, onions and shallots share the same genetic root.
          </p>
          <p>
            What changes is how it grows and what you end up with. An onion grows as a single bulb. A shallot grows in a cluster — similar to{' '}
            <a href="/en/blog/o-que-e-alho">garlic</a>, which splits into several cloves inside one head. Each individual shallot bulb is small and elongated, with thin, papery copper or bronze skin and pale flesh streaked with purple underneath.
          </p>
          <p>
            The flavor is where the real difference shows up. It is milder than a regular onion, sweeter, with a faint garlicky edge. Where onion dominates a dish, shallot blends in — it disappears into the background flavor instead of shouting over everything else.
          </p>
          <p>
            In the US, shallots show up most in French-inspired cooking — sauces, vinaigrettes, compound butters — and in Southeast Asian cuisine, where crispy fried shallots are practically their own seasoning. Outside those contexts, it still is not a pantry staple for most home cooks.
          </p>

          {/* SHALLOT VS ONION */}
          <h2 id="shallot-vs-onion">Shallot vs. onion: what actually differs</h2>

          <p>
            Beyond flavor, three things separate a shallot from an onion in practice: size, texture, and price. A shallot is much smaller — roughly the size of a large garlic clove — and firmer, with less water in it. That means it browns faster in the pan and caramelizes more easily, without releasing as much liquid as an onion does.
          </p>
          <p>
            Price is the difference that actually matters at checkout. Shallots take longer to grow and yield less per plant, and demand is smaller than for onions, which keeps supply tighter. The result is a per-pound price that typically runs three to five times higher than a regular yellow onion — the kind of ingredient you buy a few of for one recipe, not by the bag.
          </p>
          <p>
            That combination of higher cost and subtler flavor is exactly why shallots rarely replace onions in an everyday weeknight sauté. They earn their place when a dish needs something finer — a pan sauce, a vinaigrette, a finishing touch — not as the daily cooking base.
          </p>

          {/* SHALLOT VS SCALLION */}
          <h2 id="shallot-vs-scallion">Shallot vs. scallion: the mix-up that trips everyone up</h2>

          <p>
            The names sound close enough that people swap them constantly, but a shallot and a scallion are entirely different vegetables. This is the single most common confusion in English-language recipes, and it changes the outcome of a dish if you get it wrong.
          </p>
          <p>
            A scallion — also called a green onion or spring onion — is harvested young, before a real bulb has formed. It has a long, edible green stalk attached to a small white base, and the whole thing gets sliced and used, green top included. A shallot is harvested mature, like an onion, with a papery outer skin and no green top at all.
          </p>
          <p>
            The practical rule: if a recipe tells you to slice the green stalk, it means scallion. If it just says &quot;mince a shallot,&quot; it means the small copper-skinned bulb, no green part involved. Mixing them up matters — scallion tastes fresh and grassy, while cooked shallot turns sweet and concentrated.
          </p>

          {/* BENEFITS */}
          <div className="h2-img-block">
            <img
              src="https://images.pexels.com/photos/5427305/pexels-photo-5427305.jpeg?auto=compress&cs=tinysrgb&w=760&h=380"
              alt="A person chopping fresh vegetables in the kitchen while preparing a meal"
              className="blog-inline-img"
              width="760"
              height="380"
              loading="lazy"
            />
            <p className="blog-img-credit">Photo: Amina Filkins / Pexels</p>
          </div>

          <h2 id="benefits" className="img-above">Nutrition and benefits</h2>

          <p>
            By weight, shallots pack more concentrated nutrients than regular onions — which makes sense, since they hold less water. A 100g serving of shallot runs about 72 calories, compared to roughly 40 for a yellow onion. It also carries more carbohydrate and natural sugar, which is part of why it tastes sweeter, a pattern similar to what shows up in{' '}
            <a href="/en/blog/beneficios-da-cebola-roxa">red onion</a>, another close relative in the allium family.
          </p>
          <ul className="item-list">
            <li><strong>Quercetin</strong> — an antioxidant found across the allium family, in higher concentration in shallots than in regular onions</li>
            <li><strong>Vitamin B6</strong> — involved in protein metabolism and neurotransmitter production</li>
            <li><strong>Manganese</strong> — a mineral used in bone formation and energy metabolism</li>
            <li><strong>Folate</strong> — present in modest amounts, but a meaningful add-on next to other sources in the diet</li>
          </ul>
          <p>
            The usual caveat applies: nobody eats a 100g serving of shallot in one sitting. A typical recipe uses one or two small minced shallots. At that scale, the nutritional edge is more symbolic than meaningful — the real value of a shallot is the flavor it brings, not what shows up on a nutrition label.
          </p>

          {/* HOW TO USE */}
          <h2 id="how-to-use">How to use shallots in the kitchen</h2>

          <p>
            Shallots work best in preparations where raw or lightly cooked onion flavor needs to stay subtle, not take over.
          </p>
          <p>
            <strong>Vinaigrettes and cold sauces.</strong> Mince it finely and stir it straight into vinegar, mustard, and olive oil. The mild flavor will not overpower a salad the way raw onion can. This is the classic shallot move — nearly every French vinaigrette calls for it.
          </p>
          <p>
            <strong>Butter-based sauces.</strong> Sautéed in butter until translucent, it becomes the base for sauces like beurre blanc. It browns quickly because it holds so little water, so watch it closely to avoid burning.
          </p>
          <p>
            <strong>Crispy fried shallots.</strong> Sliced thin and fried in oil until golden, it becomes a crunchy topping common in Southeast Asian cooking — scattered over rice, soup, or sautéed vegetables. Stored in a sealed container, it keeps for days.
          </p>
          <p>
            <strong>Roasted with meat.</strong> Cut into quarters or eighths, it holds up in a hot oven without falling apart the way diced onion tends to. It pairs well with roast chicken and roasted vegetables.
          </p>
          <p>
            <strong>When it is not worth it.</strong> For a basic rice pilaf, a pot of beans, or most everyday braises, a regular onion does the same job for a fraction of the price. Save the shallot for dishes where the subtlety actually shows.
          </p>

          {/* BUYING AND STORING */}
          <h2 id="buying-storing">How to buy and store shallots</h2>

          <p>
            Shallots show up in the produce section of most well-stocked grocery stores, usually in a small mesh bag near the onions and garlic. Farmers markets and specialty grocers tend to carry them more consistently than a small neighborhood store.
          </p>
          <p>
            When picking them out, look for firm bulbs with no soft spots or sprouting. The skin should be dry and intact — damp or moldy skin means it is already past its prime.
          </p>
          <p>
            Store them the same way you store onions: a cool, dry, well-ventilated spot, away from direct light, not in the fridge. Keep them away from potatoes — the moisture potatoes give off makes shallots rot faster. Stored properly, they last three to four weeks.
          </p>
          <p>
            Once cut, refrigerate in a sealed container and use within three days. In the{' '}
            <a href="/en/funcionalidades/despensa">pantry</a>, shallots belong right next to onion and garlic, in a well-ventilated spot out of direct light.
          </p>

          {/* FAQ */}
          <h2 id="faq">Frequently asked questions about shallots</h2>
          <ul className="faq-list">
            <li className="faq-item">
              <p className="faq-q">Is a shallot the same thing as an onion?</p>
              <p className="faq-a">
                Botanically yes — it is a cultivar group of the same species as the common onion, not a different plant. In the kitchen, it behaves differently: smaller, grows in clusters like garlic, milder and sweeter, and pricier.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Can I substitute onion for shallot in a recipe?</p>
              <p className="faq-a">
                Yes, in most cases. Use about half the amount of finely diced onion, since its flavor is stronger. It changes the subtlety of the dish slightly, but works fine in sautés, sauces, and braises.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Are shallots more expensive than onions?</p>
              <p className="faq-a">
                Yes, noticeably. They take longer to grow and yield less per plant, with smaller demand keeping supply tight. They typically run three to five times more per pound than regular onions — which is why most people buy just a few at a time.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Do shallots have more calories than onions?</p>
              <p className="faq-a">
                By weight, yes — about 72 calories per 100g versus 40 for a yellow onion. But the amount used in a recipe is small, so the real calorie difference is negligible.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">What is the difference between a shallot and a scallion?</p>
              <p className="faq-a">
                They are different plants. A scallion is harvested young with an edible green stalk attached to a small white base. A shallot is harvested mature, like an onion, with no green top at all — just a papery, copper-skinned bulb.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">How do I store shallots so they last?</p>
              <p className="faq-a">
                Same as onions: cool, dry, well-ventilated, away from light, not in the fridge. Keep them away from potatoes. Stored that way, they last three to four weeks. Once cut, refrigerate in a sealed container and use within three days.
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
            <p className="blog-cta-title">Shallot in the pantry. Onion too. List ready for when you run out.</p>
            <p className="blog-cta-desc">
              With Mise, you know what is in your <a href="/en/funcionalidades/despensa">pantry</a> before you head to the store — and build your{' '}
              <a href="/en/funcionalidades/lista-de-compras">shopping list</a> without forgetting what ran out.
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
