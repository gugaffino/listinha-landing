import RevealObserver from '../../../../components/RevealObserver'
import { BrandIcon } from '../../../../components/Icon'
import SiteNav from '../../../../components/SiteNav'

export const metadata = {
  title: 'Intermittent Fasting Meal Plan: A Real 7-Day Example',
  description: 'A 7-day intermittent fasting meal plan with real meals, what to eat in your eating window, what to skip, and how to turn it into one simple grocery list.',
  alternates: {
    canonical: 'https://www.miseemcasa.com.br/en/blog/cardapio-jejum-intermitente',
    languages: {
      pt: 'https://www.miseemcasa.com.br/pt/blog/cardapio-jejum-intermitente',
      en: 'https://www.miseemcasa.com.br/en/blog/cardapio-jejum-intermitente',
      es: 'https://www.miseemcasa.com.br/es/blog/cardapio-jejum-intermitente',
      'x-default': 'https://www.miseemcasa.com.br/pt/blog/cardapio-jejum-intermitente',
    },
  },
  openGraph: {
    title: 'Intermittent Fasting Meal Plan: A Real 7-Day Example',
    description: 'A 7-day intermittent fasting meal plan with real meals, what to eat in your eating window, what to skip, and how to turn it into one simple grocery list.',
    type: 'article',
    url: 'https://www.miseemcasa.com.br/en/blog/cardapio-jejum-intermitente',
    images: [
      {
        url: 'https://images.pexels.com/photos/12499380/pexels-photo-12499380.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630',
        width: 1200,
        height: 630,
        alt: 'Wooden table with apple slices, a calorie chart, and a glass of water laid out for meal planning',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Intermittent Fasting Meal Plan: A Real 7-Day Example',
    description: 'A 7-day intermittent fasting meal plan with real meals, what to eat in your eating window, what to skip, and how to turn it into one simple grocery list.',
    images: ['https://images.pexels.com/photos/12499380/pexels-photo-12499380.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630'],
  },
}

export const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Does intermittent fasting actually work for weight loss?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'It works mostly because it tends to cut total calories, not because skipping hours magically burns fat. Shrinking your eating window usually removes one meal or snack from the day without you having to count anything. Overeat during the open hours and the effect disappears.',
      },
    },
    {
      '@type': 'Question',
      name: 'Can I still eat breakfast on intermittent fasting?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes, as long as it falls inside your eating window. On the common 16:8 schedule, many people skip breakfast and open the window at lunch, but that is a habit, not a rule. If your hunger peaks in the morning, run the window from 7am to 3pm instead of noon to 8pm.',
      },
    },
    {
      '@type': 'Question',
      name: 'How long should a beginner fast for?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Start with 12 hours — basically sleeping and not snacking at midnight — and build up to 14:10 or 16:8 over a couple of weeks. Jumping straight to 16 hours on day one usually ends in uncontrolled hunger and quitting by Thursday.',
      },
    },
    {
      '@type': 'Question',
      name: "What can I drink during the fast without breaking it?",
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Water, black coffee, and unsweetened tea do not break a fast because they carry close to zero calories. Milk, juice, soda, and anything with sugar or protein end the fasting window the moment you take a sip.',
      },
    },
    {
      '@type': 'Question',
      name: 'Does intermittent fasting cause muscle loss?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'It can, if protein in the eating window runs too low or strength training gets dropped. Eating enough protein — roughly 0.7 to 1g per pound of body weight — and keeping up resistance exercise keeps muscle loss in line with any calorie-deficit diet.',
      },
    },
    {
      '@type': 'Question',
      name: 'Who should avoid intermittent fasting?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'People who are pregnant or breastfeeding, have type 1 diabetes, have a history of disordered eating, or take medication tied to fixed meal times should avoid it or only try it under medical supervision. Children and teenagers who are still growing should not follow this kind of restriction either.',
      },
    },
  ],
}

export const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'Intermittent Fasting Meal Plan: A Real 7-Day Example',
  description: 'A 7-day intermittent fasting meal plan with real meals, what to eat in your eating window, what to skip, and how to turn it into one simple grocery list.',
  image: 'https://images.pexels.com/photos/12499380/pexels-photo-12499380.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630',
  datePublished: '2026-11-20',
  dateModified: '2026-11-20',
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
    '@id': 'https://www.miseemcasa.com.br/en/blog/cardapio-jejum-intermitente',
  },
}

export const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.miseemcasa.com.br' },
    { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://www.miseemcasa.com.br/en/blog' },
    { '@type': 'ListItem', position: 3, name: 'Intermittent Fasting Meal Plan', item: 'https://www.miseemcasa.com.br/en/blog/cardapio-jejum-intermitente' },
  ],
}

export default function CardapioJejumIntermitenteEn() {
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
            <li className="breadcrumb-current" aria-current="page">Intermittent Fasting Meal Plan</li>
          </ol>
        </nav>

        <div className="blog-header reveal">
          <div className="blog-meta">
            <span className="blog-meta-author">Gus</span>
            <span className="blog-meta-sep">·</span>
            <time className="blog-date" dateTime="2026-11-20">Nov 20, 2026</time>
            <span className="blog-meta-sep">·</span>
            <span className="blog-read">8 min read</span>
            <span className="blog-meta-sep">·</span>
            <a href="/en/blog" className="blog-meta-link">Blog</a>
          </div>

          <h1 className="blog-h1">
            So What Do You Actually Eat on Intermittent Fasting?
          </h1>
          <p className="blog-desc">
            Intermittent fasting is not just skipping breakfast. It is deciding what goes into the open hours — and that is where most people slip, swapping coffee for a bag of chips because it is "technically allowed now". Here is a 7-day plan you can copy, no calorie math required.
          </p>

          <div className="answer-box">
            <p>
              <strong>Intermittent fasting</strong> is an eating pattern that alternates hours without food with an open eating window — the most common version is <strong>16:8</strong>: 16 hours fasting, 8 hours open.
              It decides when you eat, not what. What is actually on the plate during that window still decides whether you see any result.
            </p>
          </div>

          <img
            src="https://images.pexels.com/photos/12499380/pexels-photo-12499380.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630"
            alt="Wooden table with apple slices, a calorie chart, and a glass of water laid out for meal planning"
            className="blog-hero-img"
            width="1200"
            height="630"
            loading="eager"
          />
          <p className="blog-img-credit">Photo: Spencer Stone / Pexels</p>
        </div>

        <article className="prose">

          <nav className="toc" aria-label="Article index">
            <p className="toc-title">In this article</p>
            <ol className="toc-list">
              <li><a href="#what-is">What intermittent fasting actually is</a></li>
              <li><a href="#protocols">The most common schedules</a></li>
              <li><a href="#window">What to eat in your eating window</a></li>
              <li><a href="#avoid">What to skip</a></li>
              <li><a href="#meal-plan">A 7-day meal plan you can copy</a></li>
              <li><a href="#grocery-list">Turning it into a grocery list</a></li>
              <li><a href="#risks">Risks and who should skip it</a></li>
              <li><a href="#faq">Frequently asked questions</a></li>
            </ol>
          </nav>

          {/* WHAT IS */}
          <div className="h2-img-block">
            <img
              src="https://images.pexels.com/photos/1640771/pexels-photo-1640771.jpeg?auto=compress&cs=tinysrgb&w=760&h=380"
              alt="Glass meal prep containers with colorful, portioned meals lined up for the week"
              className="blog-inline-img"
              width="760"
              height="380"
              loading="lazy"
            />
            <p className="blog-img-credit">Photo: Ella Olsson / Pexels</p>
          </div>

          <h2 id="what-is" className="img-above">What intermittent fasting actually is</h2>

          <p>
            Intermittent fasting splits the day into two blocks: a stretch without food and an open window for eating. It is not a diet in the usual sense, because it never specifies what goes on the plate.
          </p>
          <p>
            The logic is simple. Shrinking the hours you can eat tends to lower total intake without forcing you to weigh anything. For a lot of people, skipping one meal is easier to stick with than cutting out a specific food for good.
          </p>
          <p>
            That does not mean the food inside the window stops mattering. Three donuts and a soda in an eight-hour window produce a different result than rice, beans, protein, and greens in that same stretch. Fasting decides the hour. Food decides the rest.
          </p>
          <p>
            If you already run a <a href="/en/blog/cardapio-semanal-simples-caseiro">simple weekly meal plan</a> at home, adapting it for intermittent fasting is easier than it sounds — the main change is the clock, not the ingredient list.
          </p>

          {/* PROTOCOLS */}
          <h2 id="protocols">The most common schedules</h2>

          <p>
            There are several formats of intermittent fasting. These four show up the most in daily life:
          </p>
          <ul className="item-list">
            <li><strong>16:8</strong> — 16 hours fasting, 8 hours open. The most popular, because it fits a normal routine without feeling like punishment.</li>
            <li><strong>14:10</strong> — a more forgiving 10-hour window, a solid starting point if you have never fasted before.</li>
            <li><strong>18:6</strong> — a shorter window, usually just lunch and dinner. Takes more adjustment.</li>
            <li><strong>5:2</strong> — eat normally 5 days a week and cut calories hard (roughly 500-600 kcal) on 2 non-consecutive days.</li>
          </ul>
          <p>
            For beginners, 14:10 or 16:8 are the formats least likely to cause a first-week quit. More aggressive protocols, like 18:6 or OMAD (one meal a day), usually come after a few weeks of adjustment, not as a starting line.
          </p>

          {/* WINDOW */}
          <h2 id="window">What to eat in your eating window</h2>

          <p>
            The first meal of the window sets the tone for the rest of the day. Opening with protein and fiber controls hunger far better than opening with white toast and juice.
          </p>
          <p>
            Prioritize these groups inside the window:
          </p>
          <ul className="item-list">
            <li><strong>Lean protein</strong> — chicken, fish, eggs, beans, tofu. Keeps you full and protects muscle mass.</li>
            <li><strong>Vegetables and greens</strong> — broccoli, spinach, cauliflower, tomato. Volume and fiber for few calories.</li>
            <li><strong>Whole grain carbs</strong> — brown rice, sweet potato, oats. Energy that does not run out in an hour.</li>
            <li><strong>Healthy fats</strong> — olive oil, avocado, nuts. Help with fullness and vitamin absorption.</li>
          </ul>
          <p>
            A common mistake: breaking the fast hungry and grabbing the first sweet thing in the kitchen. Real hunger calls for real food, not a sugar spike that fades in ninety minutes.
          </p>

          {/* AVOID */}
          <h2 id="avoid">What to skip in your eating window</h2>

          <p>
            Fasting all day and then eating whatever the stomach demands during the open window is the fastest way to see zero results. The body does not tell the difference between "I earned this" and "this is too much".
          </p>
          <p>
            Avoid building the window around ultra-processed food — chips, soda, fast food, bottled sauces. These stack up calories fast and deliver little fullness, which sends you straight into the hunger-binge-guilt loop.
          </p>
          <p>
            Be wary of treating the fast as a reason to reward yourself. Sixteen hours without food does not clear a family-size pizza for one person. The day's calorie total still exists, it just moved to a different clock.
          </p>

          {/* MEAL PLAN */}
          <h2 id="meal-plan">A 7-day meal plan you can copy</h2>

          <p>
            A practical example for a noon-to-8pm window (16:8), with two main meals a day. Adjust portions to your goals and swap anything you do not have on hand.
          </p>

          <ol className="tip-list">
            <li className="tip-item">
              <span className="tip-num">1</span>
              <div className="tip-body">
                <strong>Monday</strong>
                <span>Lunch: grilled chicken, brown rice, broccoli. Dinner: 3-egg omelet with spinach and tomato.</span>
              </div>
            </li>
            <li className="tip-item">
              <span className="tip-num">2</span>
              <div className="tip-body">
                <strong>Tuesday</strong>
                <span>Lunch: black beans, rice, leafy salad with olive oil. Dinner: baked fish with sweet potato and zucchini.</span>
              </div>
            </li>
            <li className="tip-item">
              <span className="tip-num">3</span>
              <div className="tip-body">
                <strong>Wednesday</strong>
                <span>Lunch: ground beef with sautéed vegetables and quinoa. Dinner: plain yogurt with oats and banana.</span>
              </div>
            </li>
            <li className="tip-item">
              <span className="tip-num">4</span>
              <div className="tip-body">
                <strong>Thursday</strong>
                <span>Lunch: grilled tofu with rice and cauliflower. Dinner: lentil soup with vegetables.</span>
              </div>
            </li>
            <li className="tip-item">
              <span className="tip-num">5</span>
              <div className="tip-body">
                <strong>Friday</strong>
                <span>Lunch: chicken breast with sweet potato mash and green salad. Dinner: scrambled eggs with cheese and tomato.</span>
              </div>
            </li>
            <li className="tip-item">
              <span className="tip-num">6</span>
              <div className="tip-body">
                <strong>Saturday</strong>
                <span>Lunch: open choice inside the window, as long as protein and vegetables make the plate. Dinner: full salad with chickpeas and tuna.</span>
              </div>
            </li>
            <li className="tip-item">
              <span className="tip-num">7</span>
              <div className="tip-body">
                <strong>Sunday</strong>
                <span>Lunch: black beans, rice, roasted vegetables. Dinner: whole-grain sandwich with turkey breast and salad.</span>
              </div>
            </li>
          </ol>

          <div className="blog-inline-cta">
            <p>This plan also fits right into Mise's <em>weekly meal plan</em>, ready to become a list.</p>
            <a href="/en/funcionalidades/cardapio-semanal" className="btn btn-primary">See weekly meal planning</a>
          </div>

          {/* GROCERY LIST */}
          <div className="h2-img-block">
            <img
              src="https://images.pexels.com/photos/5191391/pexels-photo-5191391.jpeg?auto=compress&cs=tinysrgb&w=760&h=380"
              alt="Hands writing a grocery list in a notepad on the kitchen counter"
              className="blog-inline-img"
              width="760"
              height="380"
              loading="lazy"
            />
            <p className="blog-img-credit">Photo: cottonbro studio / Pexels</p>
          </div>

          <h2 id="grocery-list" className="img-above">Turning it into a grocery list</h2>

          <p>
            A 7-day plan only works if the ingredients are actually in the kitchen when the window opens. Intermittent fasting with an empty <a href="/en/funcionalidades/despensa">pantry</a> ends the same way every time: a delivery order.
          </p>
          <p>
            Pull out the recurring ingredients — eggs, chicken, brown rice, greens, olive oil — and put them on the <a href="/en/funcionalidades/lista-de-compras">grocery list</a> before the store trip, not during it. Deciding what to buy while hungry, standing in the aisle, is the wrong moment to write a list.
          </p>
          <p>
            With the week's meals already planned, the list builds itself: each meal becomes a group of items, and anything already sitting in the pantry does not get bought twice.
          </p>

          {/* RISKS */}
          <h2 id="risks">Risks and who should skip it</h2>

          <p>
            Intermittent fasting is not for everyone. People who are pregnant, breastfeeding, or living with type 1 diabetes need medical guidance before trying it, since timing restrictions interfere directly with blood sugar control.
          </p>
          <p>
            A history of disordered eating is another important red flag — a structured fast can reinforce restriction patterns that were already a problem. Anyone on medication tied to fixed meal times should adjust that with a doctor first, not after the fact.
          </p>
          <p>
            Dizziness, sharp irritability, or an energy crash that does not improve after the first week are signs the chosen protocol is too aggressive for your body right now. Shortening the fasting window is not failure, it is an adjustment.
          </p>

          {/* FAQ */}
          <h2 id="faq">Frequently asked questions about intermittent fasting meal plans</h2>
          <ul className="faq-list">
            <li className="faq-item">
              <p className="faq-q">Does intermittent fasting actually work for weight loss?</p>
              <p className="faq-a">
                It works mostly because it tends to cut total calories, not because skipping hours magically burns fat. Shrinking your eating window usually removes one meal or snack from the day. Overeat during the open hours and the effect disappears.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Can I still eat breakfast on intermittent fasting?</p>
              <p className="faq-a">
                Yes, as long as it falls inside your window. On a 16:8 schedule, many people skip breakfast and open the window at lunch, but that is a habit, not a rule. If hunger peaks in the morning, run the window from 7am to 3pm instead.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">How long should a beginner fast for?</p>
              <p className="faq-a">
                Start with 12 hours — basically sleeping and not snacking at midnight — and build up to 14:10 or 16:8. Jumping straight to 16 hours on day one usually ends in uncontrolled hunger and quitting by Thursday.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">What can I drink during the fast without breaking it?</p>
              <p className="faq-a">
                Water, black coffee, and unsweetened tea do not break a fast, since they carry close to zero calories. Milk, juice, and anything with sugar or protein end the window the moment you take a sip.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Does intermittent fasting cause muscle loss?</p>
              <p className="faq-a">
                It can, if protein during the window runs too low or strength training gets dropped. Eating enough protein — roughly 0.7 to 1g per pound of body weight — and staying consistent with resistance training keeps muscle loss in line with any calorie-deficit diet.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Who should avoid intermittent fasting?</p>
              <p className="faq-a">
                People who are pregnant or breastfeeding, have type 1 diabetes, have a history of disordered eating, or take medication tied to fixed meal times should avoid it or only try it under medical supervision. Growing children and teenagers should skip it too.
              </p>
            </li>
          </ul>

          <div className="blog-author">
            <div className="blog-author-info">
              <p className="blog-author-name">Gus</p>
              <p className="blog-author-bio">
                Founder of Mise. Shops for groceries every week and still forgets something half the time.
                Built the app to solve the exact headache he kept having in his own kitchen.
              </p>
            </div>
          </div>

          <div className="blog-cta reveal">
            <p className="blog-cta-title">Meal plan ready. List ready. Pantry under control.</p>
            <p className="blog-cta-desc">
              With Mise, you build your <a href="/en/funcionalidades/cardapio-semanal">weekly meal plan</a>, see what is already in the pantry, and generate the{' '}
              <a href="/en/funcionalidades/lista-de-compras">grocery list</a> without buying anything twice.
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
