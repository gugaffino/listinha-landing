import RevealObserver from '../../../../components/RevealObserver'
import { BrandIcon } from '../../../../components/Icon'
import SiteNav from '../../../../components/SiteNav'

export const metadata = {
  title: 'Intermittent Fasting Meal Plan: A Real 7-Day Guide',
  description: 'An intermittent fasting meal plan for people who actually cook: what to eat in the 8-hour window, what to skip, a 7-day plan, and a ready shopping list.',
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
    title: 'Intermittent Fasting Meal Plan: A Real 7-Day Guide',
    description: 'An intermittent fasting meal plan for people who actually cook: what to eat in the 8-hour window, what to skip, a 7-day plan, and a ready shopping list.',
    type: 'article',
    url: 'https://www.miseemcasa.com.br/en/blog/cardapio-jejum-intermitente',
    images: [
      {
        url: 'https://images.pexels.com/photos/1640775/pexels-photo-1640775.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630',
        width: 1200,
        height: 630,
        alt: 'Glass containers with corn, olives, tomatoes, and lentils lined up for the week&apos;s meals',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Intermittent Fasting Meal Plan: A Real 7-Day Guide',
    description: 'An intermittent fasting meal plan for people who actually cook: what to eat in the 8-hour window, what to skip, a 7-day plan, and a ready shopping list.',
    images: ['https://images.pexels.com/photos/1640775/pexels-photo-1640775.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630'],
  },
}

export const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Does the 16:8 intermittent fasting method work for people who cook at home?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'It works better for people who cook than for people who rely on restaurants, because you control exactly what goes into the two meals in your window. The catch is planning: with fewer meals in the day, each one has to carry more weight — protein, good fat, and vegetables, not just fast carbs.',
      },
    },
    {
      '@type': 'Question',
      name: 'What can I drink during the 16-hour fasting window?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Water, plain black coffee, and unsweetened tea do not break the fast, since they carry zero or near-zero calories. Sparkling water works too. The problem starts with anything that has calories — milk, sugar, caloric sweeteners, juice, soda.',
      },
    },
    {
      '@type': 'Question',
      name: 'Does coffee with sweetener break the fast?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'It depends on the sweetener. Pure stevia or sucralose, in normal amounts, have an insignificant calorie and blood-sugar effect, and most protocols treat them as acceptable. Sugar and honey carry real calories and do break the fast. When in doubt, plain coffee is the safest bet.',
      },
    },
    {
      '@type': 'Question',
      name: 'Does intermittent fasting actually help you lose weight?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'It helps when the result is a calorie deficit over the week — fasting works mainly because it cuts the number of meals where you could overeat. It is not metabolic magic: doubling your portions across the two meals in the window cancels the effect. Treat it as a planning tool, not a shortcut.',
      },
    },
    {
      '@type': 'Question',
      name: 'Can I work out while fasting?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Light to moderate exercise — walking, light strength training, mobility work — is usually fine while fasted, especially near the end of the fasting window. High-intensity or very long sessions may need an adjustment; training right before your first meal tends to work better than training mid-fast.',
      },
    },
    {
      '@type': 'Question',
      name: 'Who should avoid intermittent fasting?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Pregnant or breastfeeding people, anyone with a history of disordered eating, people with diabetes on insulin, and children should not do intermittent fasting without medical supervision. Anyone managing a health condition with medication should also talk to a doctor before changing their eating pattern.',
      },
    },
    {
      '@type': 'Question',
      name: 'How long does it take for the body to adjust to fasting?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Most people find the first 3-5 days the hardest, with strong hunger by late morning. After 1-2 weeks of a consistent routine, appetite usually adjusts to the new schedule. Starting with a wider window (10-12 hours) and narrowing it gradually makes the adjustment easier.',
      },
    },
  ],
}

export const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'Intermittent Fasting Meal Plan: A Real 7-Day Guide',
  description: 'An intermittent fasting meal plan for people who actually cook: what to eat in the 8-hour window, what to skip, a 7-day plan, and a ready shopping list.',
  image: 'https://images.pexels.com/photos/1640775/pexels-photo-1640775.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630',
  datePublished: '2026-09-28',
  dateModified: '2026-09-28',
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
            <time className="blog-date" dateTime="2026-09-28">Sep 28, 2026</time>
            <span className="blog-meta-sep">·</span>
            <span className="blog-read">8 min read</span>
            <span className="blog-meta-sep">·</span>
            <a href="/en/blog" className="blog-meta-link">Blog</a>
          </div>

          <h1 className="blog-h1">
            Intermittent Fasting: A 7-Day Meal Plan So You Are Not Guessing Every Morning
          </h1>
          <p className="blog-desc">
            Skipping breakfast is the easy part. The hard part is reaching noon with no idea what goes into the two meals you have left. Here is a ready intermittent fasting meal plan — no macro spreadsheet, no coach voice, just what to eat, when to eat it, and what to put on the shopping list.
          </p>

          <div className="answer-box">
            <p>
              <strong>Intermittent fasting</strong> is an eating pattern that alternates a period without food with a window for meals — the most common protocol is <strong>16:8</strong>: 16 hours fasting, 8 hours to eat, usually somewhere between noon and 8pm.
              That window normally fits two main meals.
              The plan below covers all 7 days with meals ready to copy.
            </p>
          </div>

          <img
            src="https://images.pexels.com/photos/1640775/pexels-photo-1640775.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630"
            alt="Glass containers with corn, olives, tomatoes, and lentils lined up for the week's meals"
            className="blog-hero-img"
            width="1200"
            height="630"
            loading="eager"
          />
          <p className="blog-img-credit">Photo: Ella Olsson / Pexels</p>
        </div>

        <article className="prose">

          <nav className="toc" aria-label="Article contents">
            <p className="toc-title">In this article</p>
            <ol className="toc-list">
              <li><a href="#what-it-is">What intermittent fasting means in practice</a></li>
              <li><a href="#what-to-eat">What to eat (and skip) in the window</a></li>
              <li><a href="#meal-plan">7-day meal plan</a></li>
              <li><a href="#shopping-list">Weekly shopping list</a></li>
              <li><a href="#mistakes">Mistakes that derail the fast</a></li>
              <li><a href="#faq">FAQ</a></li>
            </ol>
          </nav>

          {/* WHAT IT IS */}
          <h2 id="what-it-is">What intermittent fasting means in practice</h2>

          <p>
            Intermittent fasting does not define what you eat. It defines when. The most popular protocol is 16:8: 16 hours without food, meals concentrated in an 8-hour window — usually noon to 8pm, so dinner wraps up before bed and the fast runs through the night, which is unfed time anyway.
          </p>
          <p>
            In practice, that means skipping breakfast and eating two main meals: one around midday, one in the late afternoon or early evening. People who train early often shift the window earlier, say 10am to 6pm. The exact hours matter less than staying consistent.
          </p>
          <p>
            Here is the part nobody warns you about: skipping breakfast gets easy after the first week. What stays hard is deciding, every single day, what fills the two meals you have left. With fewer meals, each one carries more weight — a bad lunch has no leftover dinner to fall back on.
          </p>
          <p>
            Surveys on grocery habits consistently find that close to two-thirds of shoppers walk into the store with no list at all. Pair that with a fasting schedule that cuts five meals down to two, and decision fatigue doubles. This meal plan solves that before you open the fridge hungry.
          </p>

          {/* WHAT TO EAT */}
          <div className="h2-img-block">
            <img
              src="https://images.pexels.com/photos/12499380/pexels-photo-12499380.jpeg?auto=compress&cs=tinysrgb&w=760&h=380"
              alt="Table with apple slices, a calorie chart, and a glass of water for tracking the eating window"
              className="blog-inline-img"
              width="760"
              height="380"
              loading="lazy"
            />
            <p className="blog-img-credit">Photo: Spencer Stone / Pexels</p>
          </div>

          <h2 id="what-to-eat" className="img-above">What to eat (and skip) in the window</h2>

          <p>
            With two meals instead of three or four, each plate needs to hold hunger for longer. Protein and good fat do that job better than refined carbs on their own.
          </p>

          <ul className="item-list">
            <li><strong>Protein</strong> — eggs, chicken, beef, fish, cheese, plain yogurt. The base of every meal&apos;s staying power.</li>
            <li><strong>Good fats</strong> — olive oil, avocado, nuts, seeds. They hold off hunger until the next window.</li>
            <li><strong>Vegetables and fiber</strong> — greens, salads, cooked veggies. Volume on the plate without piling on calories.</li>
            <li><strong>Real carbs</strong> — rice, sweet potato, beans, in moderate amounts. Fuel, not the enemy.</li>
            <li><strong>Water, coffee, and unsweetened tea</strong> — the only drinks that will not break the fast outside the window.</li>
          </ul>

          <p>
            What comes off the plate during the fast is not sugar itself — it is anything with calories outside the window. Coffee with milk, juice, soda, candy, sweetened gum: all of it breaks the fast, even in small amounts.
          </p>
          <p>
            Inside the window, the real rule is not repeating the classic mistake: compensating for 16 hours without food with one huge plate that spikes hunger before the next meal. Fiber and protein at the start of the meal help avoid that.
          </p>

          {/* 7-DAY PLAN */}
          <h2 id="meal-plan">7-day meal plan</h2>

          <p>
            The plan below uses a noon-to-8pm window, two meals a day. Shift the hours to fit your own routine — what matters is keeping the 8-hour window and reusing the same ingredients in different shapes, so you are not spending extra time or money at the store.
          </p>

          <ol className="tip-list">
            <li className="tip-item">
              <div className="tip-num">1</div>
              <div className="tip-body">
                <strong>Monday</strong>
                <span>
                  Meal 1 (noon): Grilled chicken, rice, and leafy greens<br />
                  Meal 2 (7:30pm): Cheese omelet with avocado
                </span>
              </div>
            </li>
            <li className="tip-item">
              <div className="tip-num">2</div>
              <div className="tip-body">
                <strong>Tuesday</strong>
                <span>
                  Meal 1 (noon): Ground beef, beans, and sautéed zucchini<br />
                  Meal 2 (7:30pm): Plain yogurt with nuts and a boiled egg
                </span>
              </div>
            </li>
            <li className="tip-item">
              <div className="tip-num">3</div>
              <div className="tip-body">
                <strong>Wednesday</strong>
                <span>
                  Meal 1 (noon): Grilled tilapia, sweet potato, and broccoli<br />
                  Meal 2 (7:30pm): Shredded chicken wrap with salad
                </span>
              </div>
            </li>
            <li className="tip-item">
              <div className="tip-num">4</div>
              <div className="tip-body">
                <strong>Thursday</strong>
                <span>
                  Meal 1 (noon): Chicken curry with rice<br />
                  Meal 2 (7:30pm): Spinach and cheese omelet
                </span>
              </div>
            </li>
            <li className="tip-item">
              <div className="tip-num">5</div>
              <div className="tip-body">
                <strong>Friday</strong>
                <span>
                  Meal 1 (noon): Roast beef, beans, and sautéed kale<br />
                  Meal 2 (7:30pm): Tuna salad with olive oil and egg
                </span>
              </div>
            </li>
            <li className="tip-item">
              <div className="tip-num">6</div>
              <div className="tip-body">
                <strong>Saturday</strong>
                <span>
                  Meal 1 (noon): Bun-less homemade burger with salad<br />
                  Meal 2 (7:30pm): Baked fish with roasted vegetables
                </span>
              </div>
            </li>
            <li className="tip-item">
              <div className="tip-num">7</div>
              <div className="tip-body">
                <strong>Sunday</strong>
                <span>
                  Meal 1 (noon): Roast chicken, rice, and green beans<br />
                  Meal 2 (7:30pm): Tomato and cheese omelet
                </span>
              </div>
            </li>
          </ol>

          <p>
            Swap any protein for whatever you already have at home — the shape of the meal matters more than the exact ingredient. To build this plan directly in the app and generate the week&apos;s shopping list automatically, Mise&apos;s{' '}
            <a href="/en/funcionalidades/cardapio-semanal">weekly meal plan</a> does it for you.
          </p>

          {/* SHOPPING LIST */}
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

          <h2 id="shopping-list" className="img-above">Weekly shopping list</h2>

          <p>
            The list below covers all seven days of the plan above, for one person. Double it for two.
          </p>

          <ul className="item-list">
            <li><strong>Protein</strong> — chicken (2 lb), ground beef (1 lb), tilapia (2 fillets), canned tuna (2 cans), eggs (1 dozen), fish for baking (2 fillets)</li>
            <li><strong>Dairy</strong> — cheese, plain yogurt</li>
            <li><strong>Carbs</strong> — rice, beans, sweet potato, wrap bread</li>
            <li><strong>Vegetables</strong> — leafy greens, broccoli, kale, green beans, zucchini, tomato</li>
            <li><strong>Extras</strong> — avocado, nuts, olive oil, curry powder</li>
          </ul>

          <p>
            To avoid buying rice you already have in the cabinet, check your{' '}
            <a href="/en/funcionalidades/despensa">pantry</a> in Mise first, then turn only what is missing into a{' '}
            <a href="/en/funcionalidades/lista-de-compras">shopping list</a>.
          </p>

          {/* MISTAKES */}
          <h2 id="mistakes">Mistakes that derail the fast</h2>

          <p>
            Most fasting slip-ups are not about willpower. They are about planning — the same everyday decisions, just with less time to make them.
          </p>

          <ul className="item-list">
            <li><strong>Breaking the fast with sweetened coffee</strong> — even one spoonful of sugar counts.</li>
            <li><strong>Showing up to the first meal starving</strong> — that almost always means overeating and feeling rough afterward.</li>
            <li><strong>Training hard without adjusting the schedule</strong> — intense workouts late in a long fast tend to hurt more than help.</li>
            <li><strong>Having nothing ready in the pantry</strong> — deciding what to cook while hungry is a recipe for ordering delivery.</li>
            <li><strong>Shifting the window every day</strong> — the body adapts to a routine, not to a random schedule.</li>
          </ul>

          <p>
            The 8-hour window is not as rigid as it looks on paper. What actually makes a difference is repeating the same hours day after day — everything else settles on its own after a week or two.
          </p>

          {/* FAQ */}
          <h2 id="faq">Frequently asked questions about intermittent fasting</h2>
          <ul className="faq-list">
            <li className="faq-item">
              <p className="faq-q">Does the 16:8 intermittent fasting method work for people who cook at home?</p>
              <p className="faq-a">
                It works better for people who cook than for people who rely on restaurants, because you control exactly what goes into the two meals in your window. The catch is planning: with fewer meals, each one has to carry more weight — protein, good fat, and vegetables, not just fast carbs.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">What can I drink during the 16-hour fasting window?</p>
              <p className="faq-a">
                Water, plain black coffee, and unsweetened tea do not break the fast, since they carry zero or near-zero calories. Sparkling water works too. The problem starts with anything that has calories — milk, sugar, caloric sweeteners, juice, soda.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Does coffee with sweetener break the fast?</p>
              <p className="faq-a">
                It depends on the sweetener. Pure stevia or sucralose, in normal amounts, have an insignificant calorie effect, and most protocols treat them as acceptable. Sugar and honey carry real calories and do break the fast. When in doubt, plain coffee is safest.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Does intermittent fasting actually help you lose weight?</p>
              <p className="faq-a">
                It helps when the result is a calorie deficit over the week — fasting works mainly because it cuts the number of meals where you could overeat. It is not metabolic magic: doubling portions across the two meals cancels the effect.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Can I work out while fasting?</p>
              <p className="faq-a">
                Light to moderate exercise is usually fine while fasted, especially near the end of the fasting window. High-intensity or very long sessions may need an adjustment — training right before your first meal tends to work better.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Who should avoid intermittent fasting?</p>
              <p className="faq-a">
                Pregnant or breastfeeding people, anyone with a history of disordered eating, people with diabetes on insulin, and children should not fast without medical supervision. Anyone managing a health condition with medication should talk to a doctor first.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">How long does it take for the body to adjust to fasting?</p>
              <p className="faq-a">
                Most people find the first 3-5 days hardest, with strong hunger by late morning. After 1-2 weeks of a consistent routine, appetite usually adjusts. Starting with a wider window (10-12 hours) and narrowing it gradually makes it easier.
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
            <p className="blog-cta-title">Weekly meal plan done. Shopping list too.</p>
            <p className="blog-cta-desc">
              With Mise, you build your <a href="/en/funcionalidades/cardapio-semanal">weekly meal plan</a> and the{' '}
              <a href="/en/funcionalidades/lista-de-compras">shopping list</a> writes itself, checked against what is already in your pantry.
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
