import RevealObserver from '../../../../components/RevealObserver'
import { BrandIcon } from '../../../../components/Icon'
import SiteNav from '../../../../components/SiteNav'

export const metadata = {
  title: 'What Is Gin: Types, How to Drink It, and How to Store It',
  description: 'Gin is a juniper-flavored spirit behind the gin and tonic. See the main styles, how it differs from vodka, how to cook with it, and how to buy and store it.',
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
    title: 'What Is Gin: Types, How to Drink It, and How to Store It',
    description: 'Gin is a juniper-flavored spirit behind the gin and tonic. See the main styles, how it differs from vodka, how to cook with it, and how to buy and store it.',
    type: 'article',
    url: 'https://www.miseemcasa.com.br/en/blog/o-que-e-gim',
    images: [
      {
        url: 'https://images.pexels.com/photos/8551435/pexels-photo-8551435.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630',
        width: 1200,
        height: 630,
        alt: 'Three gin cocktails garnished with lemon wheels and flowers on a bar counter',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'What Is Gin: Types, How to Drink It, and How to Store It',
    description: 'Gin is a juniper-flavored spirit behind the gin and tonic. See the main styles, how it differs from vodka, how to cook with it, and how to buy and store it.',
    images: ['https://images.pexels.com/photos/8551435/pexels-photo-8551435.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630'],
  },
}

export const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Does gin need to be refrigerated?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'No. At around 40% ABV, gin preserves itself at room temperature, away from direct light and excess heat. Chilling the bottle before serving is a matter of taste, not a storage requirement.',
      },
    },
    {
      '@type': 'Question',
      name: 'Can gin go bad?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Gin does not spoil the way food does — the high alcohol content stops microorganisms from growing. What happens over time, especially after opening, is that the botanicals lose aroma. It gets duller, not dangerous.',
      },
    },
    {
      '@type': 'Question',
      name: 'What is the difference between gin and jenever?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Jenever is the Dutch spirit that gin evolved from. It has a stronger malt backbone and a heavier, more grain-forward flavor, closer to a lightly aged whiskey. English-style gin, which became popular later, is drier and puts juniper front and center. They are related, not the same drink.',
      },
    },
    {
      '@type': 'Question',
      name: 'Is a gin and tonic fattening?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'A single shot of gin has very few calories on its own — the tonic water is what carries the sugar. A standard gin and tonic runs around 150-180 calories, mostly from regular tonic. Switching to a sugar-free tonic cuts most of that without changing the core flavor.',
      },
    },
    {
      '@type': 'Question',
      name: 'Is domestic or craft gin as good as imported gin?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Often, yes. Small-batch distilleries have grown fast over the last decade, using local botanicals that no big imported brand can replicate. Many craft bottles also cost less than an imported label of similar quality.',
      },
    },
    {
      '@type': 'Question',
      name: 'Can I swap gin for vodka in a cocktail recipe?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'It depends on the drink. In a Negroni or a Martini, juniper is the main flavor — swapping in vodka changes the drink entirely. In cocktails where the spirit is mostly a neutral base, the swap works better. Rule of thumb: if gin is the star, do not swap it.',
      },
    },
  ],
}

export const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'What Is Gin: Types, How to Drink It, and How to Store It',
  description: 'Gin is a juniper-flavored spirit behind the gin and tonic. See the main styles, how it differs from vodka, how to cook with it, and how to buy and store it.',
  image: 'https://images.pexels.com/photos/8551435/pexels-photo-8551435.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630',
  datePublished: '2026-12-03',
  dateModified: '2026-12-03',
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
    { '@type': 'ListItem', position: 3, name: 'What Is Gin', item: 'https://www.miseemcasa.com.br/en/blog/o-que-e-gim' },
  ],
}

export default function GimEn() {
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
            <li className="breadcrumb-current" aria-current="page">What Is Gin</li>
          </ol>
        </nav>

        <div className="blog-header reveal">
          <div className="blog-meta">
            <span className="blog-meta-author">Gus</span>
            <span className="blog-meta-sep">·</span>
            <time className="blog-date" dateTime="2026-12-03">December 3, 2026</time>
            <span className="blog-meta-sep">·</span>
            <span className="blog-read">7 min read</span>
            <span className="blog-meta-sep">·</span>
            <a href="/en/blog" className="blog-meta-link">Blog</a>
          </div>

          <h1 className="blog-h1">
            Gin: The Spirit That Got Trendy Again (and How to Actually Use It)
          </h1>
          <p className="blog-desc">
            Every bar has a gin list now. Few people know why the bottle with the botanical-looking label costs three times as much as the one next to it, and even fewer know gin belongs in more than just a glass. Here is the useful version, no sommelier talk required.
          </p>

          <div className="answer-box">
            <p>
              <strong>Gin</strong> is a distilled spirit flavored with <strong>juniper</strong> — without that berry, it is not gin, it is vodka with a nicer label.
              The base is usually neutral grain alcohol, redistilled with a mix of botanicals that varies from brand to brand.
              It is served straight, shaken into classics like the Negroni and the Martini, or in the most-ordered drink on the list: the gin and tonic.
            </p>
          </div>

          <img
            src="https://images.pexels.com/photos/8551435/pexels-photo-8551435.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630"
            alt="Three gin cocktails garnished with lemon wheels and flowers on a bar counter"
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
              <li><a href="#how-made">How gin is made</a></li>
              <li><a href="#types">Types of gin</a></li>
              <li><a href="#gin-vodka">Gin vs. vodka: what is the difference</a></li>
              <li><a href="#how-to-drink">How to drink gin</a></li>
              <li><a href="#in-the-kitchen">Gin in the kitchen</a></li>
              <li><a href="#buying-storing">How to buy and store it</a></li>
              <li><a href="#faq">FAQ</a></li>
            </ol>
          </nav>

          {/* WHAT IS IT */}
          <h2 id="what-is-it">What gin is</h2>

          <p>
            Gin is a distilled spirit that needs one thing to exist: juniper. It is the berry-like cone of a coniferous shrub, resinous and slightly bitter, and it is legally required — without juniper as the dominant flavor, a spirit cannot be labeled gin anywhere.
          </p>
          <p>
            The base is neutral alcohol, usually distilled from grains like barley, corn, or wheat. That alcohol goes through a second distillation together with juniper and other botanicals: orange and lemon peel, coriander seed, angelica root, cardamom, licorice. The exact mix is each brand&apos;s secret.
          </p>
          <p>
            ABV usually falls between 37.5% and 47%, with most bottles sitting around 40-43%. Stronger than wine, gentler than an undiluted straight spirit.
          </p>
          <p>
            The story starts in 17th-century Holland, where gin&apos;s ancestor — jenever — was first sold as medicine, not a happy-hour order. English soldiers picked up the taste during campaigns on the continent and brought it home, and England did the rest: by around 1720, London was drinking enough gin to trigger a full-blown social crisis. Gin cooled off for decades after that, then came roaring back with the craft cocktail revival of the 2010s, and it never really left again.
          </p>

          {/* HOW MADE */}
          <div className="h2-img-block">
            <img
              src="https://images.pexels.com/photos/68563/pexels-photo-68563.jpeg?auto=compress&cs=tinysrgb&w=760&h=380"
              alt="Wooden spoons filled with aromatic spices and botanicals on a table"
              className="blog-inline-img"
              width="760"
              height="380"
              loading="lazy"
            />
            <p className="blog-img-credit">Photo: Miguel Á. Padriñán / Pexels</p>
          </div>

          <h2 id="how-made" className="img-above">How gin is made</h2>

          <p>
            The process has two stages. First, a distiller produces neutral alcohol — typically through fermenting and distilling grain, sometimes grapes or potatoes. On its own, that liquid barely has any flavor.
          </p>
          <p>
            Then comes the redistillation with botanicals. The most common method loads juniper and the other ingredients straight into the still with the alcohol, or suspends them in a vapor basket that the alcohol passes through before it condenses. That second method captures more delicate aromas and shows up often in floral, contemporary-style gins.
          </p>
          <p>
            Craft distilleries have exploded over the last decade, from small operations in the US to producers across Latin America and beyond. Local distillers reach for botanicals a big international brand cannot use — regional citrus, native herbs, tropical fruit — building a flavor profile that has nothing to do with copying a London label.
          </p>

          {/* TYPES */}
          <h2 id="types">Types of gin</h2>

          <p>
            The liquor aisle confuses anyone who has never bought gin before. Here are the main styles:
          </p>
          <ul className="item-list">
            <li><strong>London Dry Gin</strong> — the most popular and best-selling style. Dry, with no sugar added after distillation, juniper up front. The name is a style, not a location — it does not have to be made in London.</li>
            <li><strong>Old Tom Gin</strong> — an older, slightly sweetened style that nearly disappeared in the 20th century and got revived by classic cocktail bars.</li>
            <li><strong>Plymouth Gin</strong> — a protected name: only gin made in the city of Plymouth, England, can use it. Earthier and softer than London Dry.</li>
            <li><strong>Navy Strength Gin</strong> — bottled at a higher ABV, usually 57%, a holdover from the British Navy tradition of keeping gin strong enough that a leaked bottle would not ruin the ship&apos;s gunpowder.</li>
            <li><strong>Contemporary gin</strong> — the newest and most common category among craft brands, where other botanicals (fruit, flowers, spices) share the spotlight with juniper instead of staying in the background.</li>
          </ul>

          {/* GIN VS VODKA */}
          <h2 id="gin-vodka">Gin vs. vodka: what is the difference</h2>

          <p>
            Both spirits usually start from the same place: neutral grain alcohol. The difference is what happens next.
          </p>
          <p>
            Vodka gets filtered and refined to be as neutral and flavorless as possible — the cleaner it tastes, the better it is considered. Gin goes the opposite direction: it takes that same neutral alcohol and deliberately transforms it, infusing juniper and other botanicals until it develops a strong personality.
          </p>
          <p>
            That matters in the glass. Vodka is a blank canvas — it pairs with almost anything because it brings no flavor of its own to compete. Gin shows up with an opinion already formed. A Negroni without gin&apos;s herbal bitterness simply stops being a Negroni.
          </p>

          {/* HOW TO DRINK */}
          <div className="h2-img-block">
            <img
              src="https://images.pexels.com/photos/36630828/pexels-photo-36630828.jpeg?auto=compress&cs=tinysrgb&w=760&h=380"
              alt="Two vibrant cocktails with berries and ice on a bar counter"
              className="blog-inline-img"
              width="760"
              height="380"
              loading="lazy"
            />
            <p className="blog-img-credit">Photo: Mohamed Olwy / Pexels</p>
          </div>

          <h2 id="how-to-drink" className="img-above">How to drink gin</h2>

          <p>
            <strong>Gin and tonic.</strong> The most-ordered drink on most cocktail menus. Classic ratio: 1 part gin to 2-3 parts tonic water, plenty of ice — big cubes melt slower and dilute the drink less — and a garnish that matches that gin&apos;s botanicals: lemon peel for a citrus-forward bottle, cucumber or rosemary for a more herbal one.
          </p>
          <p>
            <strong>Negroni.</strong> Equal parts gin, Campari, and sweet vermouth, served over ice with an orange peel. Bitter, strong, no apologies.
          </p>
          <p>
            <strong>Martini.</strong> Gin and dry vermouth in a ratio that ranges from 5:1 down to nearly all gin with a rinse of vermouth, served ice-cold, with an olive or a lemon twist.
          </p>
          <p>
            <strong>Gin Fizz.</strong> Gin, lemon juice, simple syrup, and soda water, shaken with ice. Lighter and less bitter than the others.
          </p>
          <p>
            Ordering &quot;the gin, the one over there, I forget the name&quot; at a bar with a long gin list tends to earn a quiet, judging look from the bartender. Knowing at least the style avoids that whole scene.
          </p>

          {/* IN THE KITCHEN */}
          <h2 id="in-the-kitchen">Gin in the kitchen</h2>

          <p>
            Gin is not just a glass thing. The botanicals that flavor the spirit work just as well in savory and sweet cooking.
          </p>
          <p>
            <strong>Cured salmon.</strong> A quick gravlax-style cure uses salt, sugar, dill, and a shot of gin instead of the traditional vodka — juniper and citrus peel pair well with rich, fatty fish.
          </p>
          <p>
            <strong>Macerated fruit.</strong> Strawberries or melon with a splash of gin and a bit of sugar, left in the fridge for an hour, pick up a perfume the fruit does not have on its own. It works well as the base for a simple dessert.
          </p>
          <p>
            <strong>Pan sauce reduction.</strong> A splash of gin flambéed in the pan with butter and lemon juice makes a fast sauce for grilled fish — the same logic as using white wine, with an extra herbal lift.
          </p>

          {/* BUYING AND STORING */}
          <h2 id="buying-storing">How to buy and store gin</h2>

          <p>
            A solid domestic or craft gin usually runs $20-35 for a standard bottle at most liquor stores. Premium imported labels easily go for $35-60 or more. Price does not always track quality in the glass — plenty of domestic gin holds up against imported bottles that cost twice as much.
          </p>
          <p>
            No refrigeration needed. Store the bottle upright, cap sealed tight, away from direct light and heat — a kitchen cabinet or home bar shelf works fine. The high alcohol content preserves it on its own; what fades over time, especially after opening, is aroma intensity. It is worth giving that corner of the{' '}
            <a href="/en/funcionalidades">kitchen setup</a> the same fixed spot you give everything else — easy to find without hunting for it.
          </p>
          <p>
            A 750ml bottle covers dozens of gin and tonics. It does not go bad — the usual problem with a bottle running low is something else entirely: a good Friday night moving faster than expected.
          </p>

          {/* FAQ */}
          <h2 id="faq">Frequently asked questions about gin</h2>
          <ul className="faq-list">
            <li className="faq-item">
              <p className="faq-q">Does gin need to be refrigerated?</p>
              <p className="faq-a">
                No. At around 40% ABV, gin preserves itself at room temperature, away from direct light and excess heat. Chilling it before serving is a matter of taste, not a storage requirement.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Can gin go bad?</p>
              <p className="faq-a">
                Gin does not spoil the way food does — the high alcohol content stops microorganisms from growing. Over time, especially after opening, the botanicals just lose aroma. It gets duller, not dangerous.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">What is the difference between gin and jenever?</p>
              <p className="faq-a">
                Jenever is the Dutch spirit gin evolved from, with a stronger malt backbone and a heavier, more grain-forward flavor. English-style gin, popularized later, is drier and puts juniper front and center. Related spirits, not the same drink.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Is a gin and tonic fattening?</p>
              <p className="faq-a">
                A shot of gin has very few calories on its own — regular tonic water is what carries the sugar. A standard gin and tonic runs around 150-180 calories. Sugar-free tonic cuts most of that without changing the core flavor.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Is domestic or craft gin as good as imported gin?</p>
              <p className="faq-a">
                Often, yes. Small-batch distillers have grown fast over the last decade, using local botanicals no big imported brand can replicate, frequently at a lower price than an equivalent imported bottle.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Can I swap gin for vodka in a cocktail recipe?</p>
              <p className="faq-a">
                It depends on the drink. In a Negroni or a Martini, juniper is the main flavor, so swapping in vodka changes the drink entirely. In cocktails where the spirit is mostly a neutral base, the swap works better.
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
            <h2>Gin in the pantry. Tonic too. List already made for Friday.</h2>
            <p>
              With Mise, you know what is in your <a href="/en/funcionalidades/despensa">pantry</a> before you head to the store — and build your{' '}
              <a href="/en/funcionalidades/lista-de-compras">shopping list</a> without forgetting what ran out.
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
