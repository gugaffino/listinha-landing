import RevealObserver from '../../../../components/RevealObserver'
import { BrandIcon } from '../../../../components/Icon'
import SiteNav from '../../../../components/SiteNav'
import CopyButton from '../../../../components/CopyButton'

export const metadata = {
  title: 'Cleaning Supplies Shopping List: What Every Home Needs',
  description: 'A cleaning supplies list by room: bathroom, kitchen, all-purpose, and laundry. See the monthly cost, what you keep buying twice, and how to store it all.',
  alternates: {
    canonical: 'https://www.miseemcasa.com.br/en/blog/lista-de-compras-limpeza',
    languages: {
      pt: 'https://www.miseemcasa.com.br/pt/blog/lista-de-compras-limpeza',
      en: 'https://www.miseemcasa.com.br/en/blog/lista-de-compras-limpeza',
      es: 'https://www.miseemcasa.com.br/es/blog/lista-de-compras-limpeza',
      'x-default': 'https://www.miseemcasa.com.br/pt/blog/lista-de-compras-limpeza',
    },
  },
  openGraph: {
    title: 'Cleaning Supplies Shopping List: What Every Home Needs',
    description: 'A cleaning supplies list by room: bathroom, kitchen, all-purpose, and laundry. See the monthly cost, what you keep buying twice, and how to store it all.',
    type: 'article',
    url: 'https://www.miseemcasa.com.br/en/blog/lista-de-compras-limpeza',
    images: [
      {
        url: 'https://images.pexels.com/photos/4124939/pexels-photo-4124939.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630',
        width: 1200,
        height: 630,
        alt: 'Empty shopping cart in a supermarket aisle — time to build the cleaning supplies list',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Cleaning Supplies Shopping List: What Every Home Needs',
    description: 'A cleaning supplies list by room: bathroom, kitchen, all-purpose, and laundry. See the monthly cost, what you keep buying twice, and how to store it all.',
    images: ['https://images.pexels.com/photos/4124939/pexels-photo-4124939.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630'],
  },
}

export const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'What cleaning supplies should every home always have?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'The essentials cover 4 areas: bathroom (bleach, disinfectant, toilet bowl cleaner), kitchen (dish soap, sponge, degreaser), all-purpose (rubbing alcohol, multi-surface cleaner, rubber gloves), and laundry (detergent, fabric softener). Cover those four groups and most everyday messes have an answer.',
      },
    },
    {
      '@type': 'Question',
      name: 'How much does a cleaning supplies shopping list cost per month?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'For someone living alone, around $15 to $25 a month. For a couple, around $25 to $40. For a family of four, around $45 to $65. The total depends on home size and whether there are pets or small kids in the house.',
      },
    },
    {
      '@type': 'Question',
      name: 'How do I keep a cleaning list separate from the grocery list?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'The simplest way is a dedicated category inside the same app or notebook, not a second list you forget to open. The problem was never having two lists. It was lumping everything into one column and losing track of what is already half-full at home.',
      },
    },
    {
      '@type': 'Question',
      name: 'Can one all-purpose cleaner replace most of these products?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Partly. A good all-purpose cleaner handles counters, stovetops, and tile. It does not replace bleach in the bathroom, laundry detergent, or a degreaser on heavy pan grease. It cuts down on the number of bottles, but it does not zero out the other three categories.',
      },
    },
    {
      '@type': 'Question',
      name: 'How often should I restock cleaning supplies?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Fast-use items — dish soap, laundry detergent, sponges, trash bags — go on the monthly list. Concentrated items — bleach, disinfectant, floor wax — last longer and only need restocking every 2-3 months. Buying both on the same schedule every month is exactly how bottles end up half-full and forgotten.',
      },
    },
    {
      '@type': 'Question',
      name: 'How should I organize cleaning supplies under the sink?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Use a removable caddy or bin — it makes it easy to pull everything out and wipe down the cabinet floor. Group by area (kitchen, bathroom, laundry) instead of by product type. Spray bottles stay upright in front; bulk refills go in the back. Labeling anything concentrated prevents a bad dilution mistake in a hurry.',
      },
    },
  ],
}

export const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'Cleaning Supplies Shopping List: What Every Home Needs',
  description: 'A cleaning supplies list by room: bathroom, kitchen, all-purpose, and laundry. See the monthly cost, what you keep buying twice, and how to store it all.',
  image: 'https://images.pexels.com/photos/4124939/pexels-photo-4124939.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630',
  datePublished: '2026-12-14',
  dateModified: '2026-12-14',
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
    '@id': 'https://www.miseemcasa.com.br/en/blog/lista-de-compras-limpeza',
  },
}

export const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.miseemcasa.com.br' },
    { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://www.miseemcasa.com.br/en/blog' },
    { '@type': 'ListItem', position: 3, name: 'Cleaning Supplies Shopping List', item: 'https://www.miseemcasa.com.br/en/blog/lista-de-compras-limpeza' },
  ],
}

const copyText = `CLEANING SUPPLIES SHOPPING LIST

BATHROOM
Bleach
Disinfectant
Toilet bowl cleaner
Hand sanitizer
Bathroom sponge
Small squeegee

KITCHEN
Dish soap
Steel wool pad
All-purpose sponge
Bar or liquid soap
Degreaser
Trash bags

ALL-PURPOSE
Rubbing alcohol
Multi-surface cleaner
Microfiber cloth
Floor cloth / mop head
Rubber gloves
Floor disinfectant

LAUNDRY
Laundry detergent
Fabric softener
Stain remover
Non-chlorine bleach`

export default function LimpezaEn() {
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
            <li className="breadcrumb-current" aria-current="page">Cleaning Supplies Shopping List</li>
          </ol>
        </nav>

        <div className="blog-header reveal">
          <div className="blog-meta">
            <span className="blog-meta-author">Gus</span>
            <span className="blog-meta-sep">·</span>
            <time className="blog-date" dateTime="2026-12-14">Dec 14, 2026</time>
            <span className="blog-meta-sep">·</span>
            <span className="blog-read">7 min read</span>
            <span className="blog-meta-sep">·</span>
            <a href="/en/blog" className="blog-meta-link">Blog</a>
          </div>

          <h1 className="blog-h1">
            The Cleaning List That Keeps You From Buying Doubles
          </h1>
          <p className="blog-desc">
            Some homes have four half-empty bottles of disinfectant and zero laundry detergent. That is not a missing list — it is the wrong list. Once cleaning supplies get mixed in with produce and pantry items, nobody remembers what is already sitting under the sink. Here is the list split by category, with real cost and a way to store it without the chaos.
          </p>

          <div className="answer-box">
            <p>
              <strong>A cleaning supplies shopping list</strong> covers 4 areas: bathroom, kitchen, all-purpose, and laundry — somewhere between 18 and 24 items, depending on home size.
              The most common mistake is not forgetting a product. It is buying a new sponge when there are already five under the sink, while running out of dish soap that nobody noticed was gone.
            </p>
          </div>

          <img
            src="https://images.pexels.com/photos/4124939/pexels-photo-4124939.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630"
            alt="Empty shopping cart in a supermarket aisle — time to build the cleaning supplies list"
            className="blog-hero-img"
            width="1200"
            height="630"
            loading="eager"
          />
          <p className="blog-img-credit">Photo: Christian Naccarato / Pexels</p>
        </div>

        <article className="prose">

          <nav className="toc" aria-label="Article contents">
            <p className="toc-title">In this article</p>
            <ol className="toc-list">
              <li><a href="#why-separate">Why keep cleaning off the grocery list</a></li>
              <li><a href="#list-by-category">The full list by category</a></li>
              <li><a href="#double-buying">What you keep buying twice</a></li>
              <li><a href="#monthly-cost">How much it costs per month</a></li>
              <li><a href="#do-they-expire">Cleaning products expire too</a></li>
              <li><a href="#how-to-store">How to store it without the mess</a></li>
              <li><a href="#faq">FAQ</a></li>
            </ol>
          </nav>

          {/* WHY SEPARATE */}
          <h2 id="why-separate">Why keep cleaning off the grocery list</h2>

          <p>
            A generic shopping list treats cleaning supplies as an afterthought buried between produce and pantry staples. The result is predictable: dish soap only makes the list once the bottle is already bone dry, never before. Nobody plans for cleaning supplies — people just react once something runs out.
          </p>
          <p>
            Splitting the list by category changes that pattern. Instead of trying to recall every item at once, you check one area at a time: open the bathroom cabinet, note what is low, write it down. Then do the same in the kitchen. It is fewer decisions at once — and decision fatigue is exactly what makes grocery runs exhausting.
          </p>
          <p>
            It also fixes the opposite problem, which is just as common as forgetting something: buying too much. Someone who skips categories ends up grabbing a second disinfectant because they could not remember if there was one at home — and there was, just a different scent, buried at the back of the cabinet.
          </p>
          <p>
            The <a href="/en/funcionalidades/lista-de-compras">Mise shopping list</a> already keeps cleaning supplies in their own category automatically. You check it area by area without scrolling through food items to find what counts as cleaning.
          </p>
          <p>
            Figuring out what is missing in the cleaning supplies is just one more decision stacked on top of what to cook and what is left in the pantry. Splitting it into its own category pulls that decision out of the pile and makes it quick to settle, one area at a time.
          </p>

          {/* LIST BY CATEGORY */}
          <div className="h2-img-block">
            <img
              src="https://images.pexels.com/photos/8845104/pexels-photo-8845104.jpeg?auto=compress&cs=tinysrgb&w=760&h=380"
              alt="Woman writing a shopping list in a notebook on the kitchen counter"
              className="blog-inline-img"
              width="760"
              height="380"
              loading="lazy"
            />
            <p className="blog-img-credit">Photo: Yaroslav Shuraev / Pexels</p>
          </div>

          <h2 id="list-by-category" className="img-above">The full list by category</h2>

          <p>
            Click &quot;Copy list&quot; and paste it straight into a notes app or text message. Cross off what you already have at home before heading out — whatever is left is what you actually need.
          </p>

          <div className="copy-box">
            <div className="copy-box-header">
              <span className="copy-box-title">Cleaning supplies shopping list — 20 items</span>
              <CopyButton text={copyText} />
            </div>
            <div className="copy-list-cols">
              <div className="copy-list-group">
                <h4>Bathroom</h4>
                <ul>
                  <li>Bleach</li><li>Disinfectant</li>
                  <li>Toilet bowl cleaner</li><li>Hand sanitizer</li>
                  <li>Bathroom sponge</li><li>Small squeegee</li>
                </ul>
              </div>
              <div className="copy-list-group">
                <h4>Kitchen</h4>
                <ul>
                  <li>Dish soap</li><li>Steel wool pad</li>
                  <li>All-purpose sponge</li><li>Bar or liquid soap</li>
                  <li>Degreaser</li><li>Trash bags</li>
                </ul>
              </div>
              <div className="copy-list-group">
                <h4>All-purpose</h4>
                <ul>
                  <li>Rubbing alcohol</li><li>Multi-surface cleaner</li>
                  <li>Microfiber cloth</li><li>Floor cloth or mop head</li>
                  <li>Rubber gloves</li><li>Floor disinfectant</li>
                </ul>
              </div>
              <div className="copy-list-group">
                <h4>Laundry</h4>
                <ul>
                  <li>Laundry detergent</li><li>Fabric softener</li>
                  <li>Stain remover</li><li>Non-chlorine bleach</li>
                </ul>
              </div>
            </div>
          </div>

          <p>
            Anyone who mixes everything into one list tends to grab whatever catches their eye first in the aisle, not what is actually missing at home. Splitting by category fixes that before the store, not during it.
          </p>
          <p>
            This list is the floor, not the ceiling. A home with a toddler adds an extra disinfectant for floors and toys. A home with a pet adds an odor neutralizer. Everything else stays the same.
          </p>

          {/* DOUBLE BUYING */}
          <h2 id="double-buying">What you keep buying twice without noticing</h2>

          <p>
            There is an almost universal pattern under the sink: three half-used bottles of disinfectant in different scents, and zero laundry detergent. Nobody decided to shop this way — it just builds up, one trip at a time, without ever checking what is already there.
          </p>
          <p>
            The items that duplicate most often in practice:
          </p>
          <ul className="item-list">
            <li><strong>All-purpose sponges</strong> — they come in packs of 3 or 4 and last for weeks. There is almost always a forgotten stash somewhere.</li>
            <li><strong>Scented disinfectant</strong> — bought on impulse when a new scent shows up on the shelf, even with an open bottle already at home.</li>
            <li><strong>Hand sanitizer</strong> — turned into an automatic restock item in 2020, but few homes actually use it at the pace they keep buying it.</li>
            <li><strong>Trash bags</strong> — the wrong size gets bought, then the right size gets bought separately, leaving the first box sitting unused.</li>
          </ul>
          <p>
            That pile-up is not just clutter. It multiplies what you spend without multiplying what actually gets solved — every bottle sitting in the cabinet is money parked on a shelf, not in your hand.
          </p>
          <p>
            The opposite also happens: laundry detergent and dish soap, which get used constantly, fall off the list precisely because they seem too obvious to write down. Check those two first, before any scented or restock-style item.
          </p>

          {/* MONTHLY COST */}
          <h2 id="monthly-cost">How much it costs per month</h2>

          <p>
            Cleaning supplies are usually a small slice of the grocery budget. The average US household spends about $877 a year on housekeeping supplies — roughly $73 a month — according to Bureau of Labor Statistics data (2024). That figure includes items like paper towels alongside cleaning products, so cleaning alone tends to run lower.
          </p>

          <table className="cost-table">
            <thead>
              <tr>
                <th>Household</th>
                <th>Fast-use items</th>
                <th>Concentrated (every 2-3 months)</th>
                <th>Estimated monthly total</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>1 person</td>
                <td>$12–18</td>
                <td>$3–7</td>
                <td>$15–25</td>
              </tr>
              <tr>
                <td>Couple</td>
                <td>$20–28</td>
                <td>$5–12</td>
                <td>$25–40</td>
              </tr>
              <tr>
                <td>Family of 4</td>
                <td>$35–48</td>
                <td>$10–17</td>
                <td>$45–65</td>
              </tr>
            </tbody>
          </table>

          <p>
            Fast-use items — dish soap, laundry detergent, sponges, trash bags — go on the list every month because they genuinely run out. Concentrated items — bleach, disinfectant, floor wax — last longer and do not need to repeat every single week. Mixing the two schedules is exactly why bottles pile up while the basics run dry.
          </p>
          <p>
            Concentrated products look pricier on the shelf, but they stretch 2 to 4 times further than ready-to-use versions, depending on the dilution. The savings show up over 2-3 months, not on the first purchase — which is why the sticker price looks high and the payoff is easy to miss later.
          </p>
          <p>
            Ready-to-use solves things fast when something runs out mid-week, but it costs more per ounce in the long run. Mixing both types on the list, while knowing which is which, is what actually lowers the total without dropping a single category.
          </p>
          <p>
            Cleaning supplies look like a small line item month to month, but it adds up fast when nobody is tracking the stock. Three impulse-bought disinfectants cost the same as the dish soap that ran out — except one solves a problem and the other just takes up space under the sink.
          </p>
          <p>
            Want to cut the total without dropping a category? The habits in{' '}
            <a href="/en/blog/como-economizar-no-mercado">how to save money on groceries</a>{' '}
            apply just as well to cleaning supplies — store-brand basics make the biggest dent here.
          </p>

          {/* DO THEY EXPIRE */}
          <h2 id="do-they-expire">Cleaning products expire too</h2>

          <p>
            Yes, cleaning products expire. Bleach loses a meaningful share of its disinfecting power within the first year at room temperature — even unopened. Once opened, that loss happens faster.
          </p>
          <p>
            That explains why the bottle forgotten at the back of the cabinet rarely works as well as expected once it finally gets used. Sitting stock is not just clutter. It is also less effective when you actually reach for it.
          </p>
          <p>
            Practical rule: buy the amount you will use in 2-3 months, not the giant jug assuming it will save money. A concentrated product that never gets opened delivers no savings at all — it just takes up space until it goes bad.
          </p>

          {/* HOW TO STORE */}
          <div className="h2-img-block">
            <img
              src="https://images.pexels.com/photos/7262983/pexels-photo-7262983.jpeg?auto=compress&cs=tinysrgb&w=760&h=380"
              alt="Glass jars organized on a wooden shelf — an example of grouping by category"
              className="blog-inline-img"
              width="760"
              height="380"
              loading="lazy"
            />
            <p className="blog-img-credit">Photo: Sarah Chai / Pexels</p>
          </div>

          <h2 id="how-to-store" className="img-above">How to store it without the under-sink mess</h2>

          <p>
            Under the sink tends to be the messiest cabinet in the house — mostly because nobody looks in there until something is needed in a hurry. Four simple adjustments fix most of it.
          </p>

          <ul className="tip-list">
            <li className="tip-item">
              <span className="tip-num">1</span>
              <div className="tip-body">
                <strong>One bin per area, not per product type</strong>
                <span>
                  Group bathroom, kitchen, and laundry supplies into separate, removable bins. It
                  makes it easy to pull everything out to wipe down the cabinet floor — and to see
                  what you already have before buying more.
                </span>
              </div>
            </li>
            <li className="tip-item">
              <span className="tip-num">2</span>
              <div className="tip-body">
                <strong>Spray bottles stay up front</strong>
                <span>
                  Whatever gets used every week should be visible. Bulk refills and concentrates go
                  in the back, out of the way of daily use.
                </span>
              </div>
            </li>
            <li className="tip-item">
              <span className="tip-num">3</span>
              <div className="tip-body">
                <strong>Label anything concentrated</strong>
                <span>
                  A concentrate diluted wrong either works poorly or damages a surface. A label with
                  the water ratio prevents a mistake made in a rush.
                </span>
              </div>
            </li>
            <li className="tip-item">
              <span className="tip-num">4</span>
              <div className="tip-body">
                <strong>Check cleaning stock before you leave the house</strong>
                <span>
                  Same logic as the <a href="/en/funcionalidades/despensa">pantry</a>: two minutes
                  looking in the cabinet stops you from buying a third bottle of the same scent.
                  To organize the rest of the house with the same method, the{' '}
                  <a href="/en/blog/como-organizar-a-despensa">pantry organization guide</a>{' '}
                  has the full 7-step process.
                </span>
              </div>
            </li>
            <li className="tip-item">
              <span className="tip-num">5</span>
              <div className="tip-body">
                <strong>Write the purchase date on concentrates</strong>
                <span>
                  Bleach and disinfectant rarely show a visible expiration once opened. A date
                  written on the bottle with a permanent marker makes it easy to know when to
                  replace it, instead of relying on memory.
                </span>
              </div>
            </li>
          </ul>

          <p>
            A new-scented disinfectant will always show up on the shelf. Knowing there is already one at home is what keeps the extra bottle off the list.
          </p>

          {/* FAQ */}
          <h2 id="faq">Frequently asked questions about cleaning supplies shopping lists</h2>
          <ul className="faq-list">
            <li className="faq-item">
              <p className="faq-q">What cleaning supplies should every home always have?</p>
              <p className="faq-a">
                The essentials cover 4 areas: <strong>bathroom</strong> (bleach, disinfectant, toilet
                bowl cleaner), <strong>kitchen</strong> (dish soap, sponge, degreaser),{' '}
                <strong>all-purpose</strong> (rubbing alcohol, multi-surface cleaner, rubber gloves),
                and <strong>laundry</strong> (detergent, fabric softener). Cover those four groups
                and most everyday messes have an answer.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">How much does a cleaning supplies shopping list cost per month?</p>
              <p className="faq-a">
                For someone living alone, around <strong>$15 to $25 a month</strong>. For a couple,
                around $25 to $40. For a family of four, around $45 to $65. The total depends on
                home size and whether there are pets or small kids in the house.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">How do I keep a cleaning list separate from the grocery list?</p>
              <p className="faq-a">
                The simplest way is a dedicated category inside the same app or notebook, not a
                second list you forget to open. The problem was never having two lists. It was
                lumping everything into one column and losing track of what is already half-full
                at home.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Can one all-purpose cleaner replace most of these products?</p>
              <p className="faq-a">
                Partly. A good all-purpose cleaner handles counters, stovetops, and tile. It does
                not replace bleach in the bathroom, laundry detergent, or a degreaser on heavy pan
                grease. It cuts down on bottles, but it does not zero out the other three
                categories.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">How often should I restock cleaning supplies?</p>
              <p className="faq-a">
                Fast-use items — dish soap, laundry detergent, sponges, trash bags — go on the
                monthly list. Concentrated items — bleach, disinfectant, floor wax — last longer
                and only need restocking every 2-3 months. Buying both on the same schedule every
                month is exactly how bottles end up half-full and forgotten.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">How should I organize cleaning supplies under the sink?</p>
              <p className="faq-a">
                Use a removable caddy or bin — it makes it easy to pull everything out and wipe
                down the cabinet floor. Group by area (kitchen, bathroom, laundry) instead of by
                product type. Spray bottles stay upright in front; bulk refills go in the back.
                Labeling anything concentrated prevents a bad dilution mistake in a hurry.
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
            <h2>Cleaning kept apart from food. A list ready to check in a minute.</h2>
            <p>
              With Mise, your <a href="/en/funcionalidades/lista-de-compras">shopping list</a> already
              keeps cleaning supplies in their own category — and the{' '}
              <a href="/en/funcionalidades/despensa">pantry</a> flags what is running low before it
              actually runs out.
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
