import RevealObserver from '../../../../components/RevealObserver'
import { BrandIcon } from '../../../../components/Icon'
import SiteNav from '../../../../components/SiteNav'

export const metadata = {
  title: 'Grocery List for 2 People: Quantities and Monthly Cost',
  description: 'A grocery list for 2 people needs its own math, not a family list cut in half. What to buy by category, monthly cost estimates, and how to stop wasting food.',
  alternates: {
    canonical: 'https://www.miseemcasa.com.br/en/blog/lista-de-compras-para-2-pessoas',
    languages: {
      pt: 'https://www.miseemcasa.com.br/pt/blog/lista-de-compras-para-2-pessoas',
      en: 'https://www.miseemcasa.com.br/en/blog/lista-de-compras-para-2-pessoas',
      es: 'https://www.miseemcasa.com.br/es/blog/lista-de-compras-para-2-pessoas',
      'x-default': 'https://www.miseemcasa.com.br/pt/blog/lista-de-compras-para-2-pessoas',
    },
  },
  openGraph: {
    title: 'Grocery List for 2 People: Quantities and Monthly Cost',
    description: 'A grocery list for 2 people needs its own math, not a family list cut in half. What to buy by category, monthly cost estimates, and how to stop wasting food.',
    type: 'article',
    url: 'https://www.miseemcasa.com.br/en/blog/lista-de-compras-para-2-pessoas',
    images: [
      {
        url: 'https://images.pexels.com/photos/8845104/pexels-photo-8845104.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630',
        width: 1200,
        height: 630,
        alt: 'Woman writing a grocery list by hand at the kitchen counter',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Grocery List for 2 People: Quantities and Monthly Cost',
    description: 'A grocery list for 2 people needs its own math, not a family list cut in half. What to buy by category, monthly cost estimates, and how to stop wasting food.',
    images: ['https://images.pexels.com/photos/8845104/pexels-photo-8845104.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630'],
  },
}

export const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'How much does a grocery list for 2 people cost per month?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'A couple in the US spends roughly $700 to $950 a month on groceries under the USDA moderate-cost food plan (2024 estimates), covering produce, protein, dairy, pantry staples, and household items. The exact number depends heavily on region and how often the couple cooks at home versus eating out.',
      },
    },
    {
      '@type': 'Question',
      name: 'Is a grocery list for a couple the same as for any 2 people sharing a home?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Pretty much. What shapes the list is the eating habit, not the relationship. Two people who cook and share meals follow the same quantity logic, whether they are partners, roommates, or siblings. The real difference shows up when each person cooks separately — then the list looks more like two single-person lists added together.',
      },
    },
    {
      '@type': 'Question',
      name: 'Is it worth buying the large size when there are only two of you?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'It depends on the item. For pantry staples and cleaning supplies — rice, pasta, dish soap, toilet paper — the large size almost always pays off, because those do not spoil. For fresh produce, dairy, and bread, a large size usually turns into waste before two people finish it. A practical rule: if it will not spoil within 3 months, buy the bigger size.',
      },
    },
    {
      '@type': 'Question',
      name: 'How much rice, pasta, and eggs should 2 people buy per month?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'For a couple cooking most meals at home, a reasonable baseline is 3 lb of rice, 2 lb of dried pasta, and 18-24 eggs per month. That covers a grain side most days and eggs for roughly one meal a day per person. Scale it down if one of you eats out for lunch often.',
      },
    },
    {
      '@type': 'Question',
      name: 'How do you avoid waste when shopping for just two people?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Buy produce and bread weekly, not for the whole month — those are the items most likely to spoil before they get used. Freeze meat and bread in two-person portions the day you buy them. And be skeptical of "buy 2, get 1 free" deals on perishables: a deal that turns into trash is not actually savings.',
      },
    },
    {
      '@type': 'Question',
      name: 'What changes if one of you travels for work or barely cooks?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Cut back on fresh produce and protein during travel weeks, buying for whoever is actually going to eat it. Keep pantry staples and cleaning supplies at the normal amount, since those do not depend on who is home that particular week. It helps to check the pantry for what is already there before restocking, so you do not double up without noticing.',
      },
    },
    {
      '@type': 'Question',
      name: 'Can you reuse the same monthly grocery list for 2 people every month?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'The pantry and cleaning base stays nearly identical month to month. Produce and fresh protein change based on what is on sale and what is on the weekly menu. Keeping a template list and adjusting the fresh items each time is faster than building the list from scratch.',
      },
    },
  ],
}

export const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'Grocery List for 2 People: Quantities and Monthly Cost',
  description: 'A grocery list for 2 people needs its own math, not a family list cut in half. What to buy by category, monthly cost estimates, and how to stop wasting food.',
  image: 'https://images.pexels.com/photos/8845104/pexels-photo-8845104.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630',
  datePublished: '2026-09-11',
  dateModified: '2026-09-11',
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
    '@id': 'https://www.miseemcasa.com.br/en/blog/lista-de-compras-para-2-pessoas',
  },
}

export const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.miseemcasa.com.br' },
    { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://www.miseemcasa.com.br/en/blog' },
    { '@type': 'ListItem', position: 3, name: 'Grocery List for 2 People', item: 'https://www.miseemcasa.com.br/en/blog/lista-de-compras-para-2-pessoas' },
  ],
}

export default function GroceryListTwoPeopleEn() {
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
            <li className="breadcrumb-current" aria-current="page">Grocery List for 2 People</li>
          </ol>
        </nav>

        <div className="blog-header reveal">
          <div className="blog-meta">
            <span className="blog-meta-author">Gus</span>
            <span className="blog-meta-sep">·</span>
            <time className="blog-date" dateTime="2026-09-11">Sep 11, 2026</time>
            <span className="blog-meta-sep">·</span>
            <span className="blog-read">7 min read</span>
            <span className="blog-meta-sep">·</span>
            <a href="/en/blog" className="blog-meta-link">Blog</a>
          </div>

          <h1 className="blog-h1">
            Grocery List for 2 People: The Right Amount in Every Category
          </h1>
          <p className="blog-desc">
            Two people are not "half a family." Shopping for a household of two needs its own logic — not the amount for someone living alone, and not a family-of-four list divided in two. Here is what to buy, how much, and what it actually costs each month.
          </p>

          <div className="answer-box">
            <p>
              A <strong>grocery list for 2 people</strong> calls for smaller amounts of produce and fresh dairy, but bulk sizes still work well for pantry staples and cleaning supplies — because those do not spoil before they get used.
              A couple spends on average between <strong>$700 and $950 a month</strong> on groceries, based on USDA moderate-cost food plan estimates (2024).
            </p>
          </div>

          <img
            src="https://images.pexels.com/photos/8845104/pexels-photo-8845104.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630"
            alt="Woman writing a grocery list by hand at the kitchen counter"
            className="blog-hero-img"
            width="1200"
            height="630"
            loading="eager"
          />
          <p className="blog-img-credit">Photo: Yaroslav Shuraev / Pexels</p>
        </div>

        <article className="prose">

          <nav className="toc" aria-label="Article contents">
            <p className="toc-title">In this article</p>
            <ol className="toc-list">
              <li><a href="#why-different">Why a 2-person list is not "half a family"</a></li>
              <li><a href="#list-by-category">Grocery list by category</a></li>
              <li><a href="#monthly-cost">How much it costs per month</a></li>
              <li><a href="#80-20-rule">The 80/20 rule: monthly vs. weekly</a></li>
              <li><a href="#common-mistakes">Common mistakes when shopping for 2</a></li>
              <li><a href="#adjust-profile">How to adjust it to your situation</a></li>
              <li><a href="#faq">FAQ</a></li>
            </ol>
          </nav>

          {/* WHY DIFFERENT */}
          <h2 id="why-different">Why a 2-person list is not "half a family"</h2>

          <p>
            Two people tend to shop wrong in two opposite ways. One couple buys the family-size, four-person bag of rice and finds half of it still sitting there a month later. Another buys too little out of fear of waste and ends up back at the store three times in the same week.
          </p>
          <p>
            Most <strong>grocery list</strong> guides online solve for two extremes: someone living alone, or a family with kids. The middle ground — two adults sharing a kitchen — almost never gets its own list, even though it is one of the most common household types doing the shopping.
          </p>
          <p>
            The problem is not dividing a family list by two. Perishable items do not scale that way: produce and fresh dairy spoil on a fixed timeline, no matter how many people are eating. Pantry staples and cleaning products, on the other hand, sit in the cabinet for months without issue, so buying more of those usually still pays off even for a household of two.
          </p>
          <p>
            This guide separates the items worth buying in bulk from the ones that call for a weekly trip, with an estimated quantity for each category and what it adds up to by the end of the month.
          </p>

          {/* LIST BY CATEGORY */}
          <div className="h2-img-block">
            <img
              src="https://images.pexels.com/photos/4124939/pexels-photo-4124939.jpeg?auto=compress&cs=tinysrgb&w=760&h=380"
              alt="Shopping cart in a well-lit supermarket aisle"
              className="blog-inline-img"
              width="760"
              height="380"
              loading="lazy"
            />
            <p className="blog-img-credit">Photo: Christian Naccarato / Pexels</p>
          </div>

          <h2 id="list-by-category" className="img-above">Grocery list by category</h2>

          <p>
            The quantities below assume a couple cooking most meals at home. Scale down if one of you eats out for lunch often, or scale up if you cook to have leftovers for the week.
          </p>

          <h3>Pantry staples (monthly shop)</h3>
          <ul className="item-list">
            <li><strong>Rice</strong> — 3 lb</li>
            <li><strong>Dried pasta</strong> — 2 lb</li>
            <li><strong>Canned or dried beans</strong> — 2 lb</li>
            <li><strong>Sugar</strong> — 2 lb</li>
            <li><strong>Coffee</strong> — 1 lb</li>
            <li><strong>Cooking oil or olive oil</strong> — 32 oz</li>
            <li><strong>All-purpose flour</strong> — 2 lb</li>
          </ul>

          <h3>Protein (monthly, with freezing)</h3>
          <ul className="item-list">
            <li><strong>Chicken</strong> — 4 lb</li>
            <li><strong>Ground beef or beef cuts</strong> — 3 lb</li>
            <li><strong>Eggs</strong> — 18-24</li>
            <li><strong>Canned tuna</strong> — 4 cans</li>
            <li><strong>Fish</strong> — 2 lb (optional)</li>
          </ul>

          <h3>Dairy (monthly or biweekly)</h3>
          <ul className="item-list">
            <li><strong>Milk</strong> — 1.5 gallons</li>
            <li><strong>Cheese</strong> — 1 lb</li>
            <li><strong>Yogurt</strong> — 8 cups</li>
            <li><strong>Butter</strong> — 1 lb</li>
          </ul>

          <h3>Produce (weekly — do not stock up for the month)</h3>
          <ul className="item-list">
            <li><strong>Onions and garlic</strong> — restock weekly</li>
            <li><strong>Seasonal fruit</strong> — 2 lb a week</li>
            <li><strong>Leafy greens</strong> — 1 bunch a week</li>
            <li><strong>Potatoes and carrots</strong> — 2 lb each every two weeks</li>
          </ul>

          <h3>Cleaning and household (monthly, lasts longer)</h3>
          <ul className="item-list">
            <li><strong>Dish soap</strong> — 2 bottles</li>
            <li><strong>Laundry detergent</strong> — 1 bottle</li>
            <li><strong>Toilet paper</strong> — 12 rolls</li>
            <li><strong>Hand soap</strong> — 4 bottles</li>
            <li><strong>All-purpose cleaner</strong> — 1 bottle</li>
          </ul>

          {/* MONTHLY COST */}
          <h2 id="monthly-cost">How much it costs per month</h2>

          <p>
            The figures below follow the USDA moderate-cost food plan for a couple aged 19-50 (2024 estimates), covering the categories most households actually shop for.
          </p>

          <table className="cost-table">
            <thead>
              <tr>
                <th>Category</th>
                <th>Monthly cost (couple)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Produce</td>
                <td>$150–200</td>
              </tr>
              <tr>
                <td>Meat and protein</td>
                <td>$220–300</td>
              </tr>
              <tr>
                <td>Dairy</td>
                <td>$90–130</td>
              </tr>
              <tr>
                <td>Pantry staples</td>
                <td>$140–190</td>
              </tr>
              <tr>
                <td>Household and cleaning</td>
                <td>$100–130</td>
              </tr>
              <tr>
                <td>Total monthly estimate</td>
                <td>$700–950</td>
              </tr>
            </tbody>
          </table>

          <p>
            For comparison, USDA and ReFED estimates put wasted food at roughly $1,500 a year for a family of four — about $750 for a two-person household. Shopping-behavior research also suggests people without a list end up spending noticeably more, often somewhere in the 15-25% range, which alone explains a good chunk of the gap between the low and high end of that table.
          </p>

          {/* 80/20 RULE */}
          <div className="h2-img-block">
            <img
              src="https://images.pexels.com/photos/10568352/pexels-photo-10568352.jpeg?auto=compress&cs=tinysrgb&w=760&h=380"
              alt="Glass jars of rice, pasta, and grains organized in a pantry"
              className="blog-inline-img"
              width="760"
              height="380"
              loading="lazy"
            />
            <p className="blog-img-credit">Photo: Ron Lach / Pexels</p>
          </div>

          <h2 id="80-20-rule" className="img-above">The 80/20 rule: what to buy monthly, what to buy weekly</h2>

          <p>
            The idea is simple: about 80% of the monthly grocery budget goes toward things that do not spoil — pantry staples, cleaning supplies, toiletries, frozen items. The other 20% is produce and some dairy, which only makes sense to buy for a few days at a time.
          </p>
          <p>
            Doing the big monthly shop in one trip cuts down on repeat visits — and repeat visits are where a budget quietly leaks. Studies on shopping behavior point to a handful of unplanned items on nearly every trip; fewer trips mean fewer chances to come home with a snack nobody asked for.
          </p>
          <p>
            Produce stays on the weekly shopping trip, ideally the same day each time. That keeps fruit and vegetables fresh without leftovers turning into trash by the weekend. If there is time, planning the <a href="/en/funcionalidades/cardapio-semanal">weekly menu</a> before you shop means the produce list comes from what you will actually cook, not from what looks healthy on the shelf.
          </p>

          {/* COMMON MISTAKES */}
          <h2 id="common-mistakes">Common mistakes when shopping for 2</h2>

          <p>
            The most expensive mistake is buying a recipe meant for four and trying to cook it for two. Leftovers pile up until everyone is tired of them, or a portion gets tossed because nobody wants to freeze a third serving of the same dish.
          </p>
          <p>
            The opposite mistake is just as costly: buying too little out of fear of waste, then ending up at the store nearly every day. That costs more time and more money — each quick "just one thing" trip tends to be the most expensive shopping of the month, because it opens the door to impulse buys.
          </p>
          <p>
            Then there is the "buy 2, get 1 free" deal on something perishable. It looks like savings right up until the third one goes bad in the fridge untouched. Wasted food already costs an average household hundreds of dollars a year — a poorly timed deal is part of that math.
          </p>

          {/* ADJUST PROFILE */}
          <h2 id="adjust-profile">How to adjust it to your situation</h2>

          <p>
            A couple that cooks nearly every meal at home can use the full table above with no adjustment. When one person eats out most weekdays, cut produce and fresh protein by roughly 30% — pantry staples and cleaning supplies stay at the normal amount, since they do not depend on who is home that particular week.
          </p>
          <p>
            When one of you travels for work often, it helps to check the <a href="/en/funcionalidades/despensa">pantry</a> for what is already there before restocking, so you do not double up on something only one person uses. And if the routine shifts week to week, having a template list ready to adjust is a lot faster than building it from scratch every time.
          </p>

          {/* FAQ */}
          <h2 id="faq">Frequently asked questions about grocery lists for 2 people</h2>
          <ul className="faq-list">
            <li className="faq-item">
              <p className="faq-q">How much does a grocery list for 2 people cost per month?</p>
              <p className="faq-a">
                A couple spends on average $700 to $950 a month, covering produce, protein, dairy, pantry staples, and household items (USDA moderate-cost plan estimates, 2024). The exact number depends on region and how often the couple cooks at home.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Is a grocery list for a couple the same as for any 2 people sharing a home?</p>
              <p className="faq-a">
                Pretty much. What shapes the list is the eating habit, not the relationship. Two people who cook and eat together follow the same quantity logic. The difference shows up when each cooks separately — then the list looks more like two single-person lists added together.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Is it worth buying the large size when there are only two of you?</p>
              <p className="faq-a">
                Depends on the item. Pantry staples and cleaning supplies almost always pay off in bulk, since they do not spoil. Fresh produce and dairy in bulk usually turn into waste. Practical rule: if it will not spoil in 3 months, buy the bigger size.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">How much rice, pasta, and eggs should 2 people buy per month?</p>
              <p className="faq-a">
                For a couple cooking most meals at home: 3 lb of rice, 2 lb of dried pasta, and 18-24 eggs a month. Scale down if one of you eats out for lunch often.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">How do you avoid waste when shopping for just two people?</p>
              <p className="faq-a">
                Buy produce and bread weekly, not for the whole month. Freeze meat and bread in two-person portions the day you buy them. And be skeptical of "buy 2, get 1 free" deals on perishables — a deal that turns into trash is not savings.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">What changes if one of you travels for work or barely cooks?</p>
              <p className="faq-a">
                Cut back on fresh produce and protein during travel weeks. Keep pantry staples and cleaning supplies at the normal amount, since they do not depend on who is home. Check what is already in the pantry before buying more.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Can you reuse the same monthly grocery list for 2 people every month?</p>
              <p className="faq-a">
                The pantry and cleaning base stays nearly the same month to month. Produce and fresh protein change with sales and the weekly menu. A template list you adjust each time is faster than starting from scratch.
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
            <p className="blog-cta-title">The right amount for two. No leftovers, no shortfalls.</p>
            <p className="blog-cta-desc">
              With Mise, you build your <a href="/en/funcionalidades/lista-de-compras">shopping list</a> from
              what is already in your <a href="/en/funcionalidades/despensa">pantry</a> — and skip buying
              more of what has not run out yet.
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
