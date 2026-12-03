import RevealObserver from '../../../../components/RevealObserver'
import { BrandIcon } from '../../../../components/Icon'
import SiteNav from '../../../../components/SiteNav'

export const metadata = {
  title: 'Intermittent Fasting Meal Plan: What to Eat and When',
  description: 'A 7-day intermittent fasting meal plan for the 16:8 method: what to eat in your window, what actually breaks a fast, and a full weekly grocery list to copy.',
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
    title: 'Intermittent Fasting Meal Plan: What to Eat and When',
    description: 'A 7-day intermittent fasting meal plan for the 16:8 method: what to eat in your window, what actually breaks a fast, and a full weekly grocery list to copy.',
    type: 'article',
    url: 'https://www.miseemcasa.com.br/en/blog/cardapio-jejum-intermitente',
    images: [
      {
        url: 'https://images.pexels.com/photos/1640771/pexels-photo-1640771.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630',
        width: 1200,
        height: 630,
        alt: 'Glass containers with colorful meal-prepped bowls of chickpeas, rice, and vegetables lined up for the week',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Intermittent Fasting Meal Plan: What to Eat and When',
    description: 'A 7-day intermittent fasting meal plan for the 16:8 method: what to eat in your window, what actually breaks a fast, and a full weekly grocery list to copy.',
    images: ['https://images.pexels.com/photos/1640771/pexels-photo-1640771.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630'],
  },
}

export const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'What is intermittent fasting?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Intermittent fasting is an eating pattern that alternates a period without calories with a window where you eat normally. The most common version is 16:8 — 16 hours fasting, 8 hours of eating window. It does not define what you eat, only when. What goes on the plate inside that window still matters the most.',
      },
    },
    {
      '@type': 'Question',
      name: 'Can I drink coffee while fasting?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Black coffee, plain tea, and water do not break a fast — they carry close to zero calories. The problem is what gets added afterward: milk, sugar, flavored creamer, or even a splash of honey already counts as food. If the goal is a strict fast, the drink needs to stay black and unsweetened.',
      },
    },
    {
      '@type': 'Question',
      name: 'What actually breaks a fast?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Anything with meaningful calories breaks a fast, even in a small amount. That includes milk in coffee, juice, broth, sugar-free candy with maltitol, a protein shake, or a piece of fruit eaten "just to hold off hunger." The body does not track intention — it tracks calories arriving.',
      },
    },
    {
      '@type': 'Question',
      name: 'Does intermittent fasting help with weight loss?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'It can help, mostly because it tends to reduce total calories eaten in a day — not through some separate metabolic trick. Someone who eats the same total calories just squeezed into a shorter window will not necessarily lose weight. Results vary by person; a dietitian can help track what is actually happening.',
      },
    },
    {
      '@type': 'Question',
      name: 'How long does it take to adjust to 16:8?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Most people feel noticeable hunger for the first 3 to 7 days, especially around the time breakfast used to happen. After that, appetite tends to recalibrate to the new pattern. Starting with a wider window, like 14:10, and narrowing it over a couple of weeks usually makes the adjustment easier.',
      },
    },
    {
      '@type': 'Question',
      name: 'Who should not try intermittent fasting?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Pregnant or breastfeeding people, anyone with a history of disordered eating, people on insulin or other medications that require regular food intake, and growing children or teens should avoid fasting or only attempt it under direct medical supervision. Outside those groups, checking with a doctor first is still worth doing.',
      },
    },
  ],
}

export const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'Intermittent Fasting Meal Plan: What to Eat and When',
  description: 'A 7-day intermittent fasting meal plan for the 16:8 method: what to eat in your window, what actually breaks a fast, and a full weekly grocery list to copy.',
  image: 'https://images.pexels.com/photos/1640771/pexels-photo-1640771.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630',
  datePublished: '2026-11-16',
  dateModified: '2026-11-16',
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

export default function IntermittentFastingEn() {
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
            <time className="blog-date" dateTime="2026-11-16">Nov 16, 2026</time>
            <span className="blog-meta-sep">·</span>
            <span className="blog-read">7 min read</span>
            <span className="blog-meta-sep">·</span>
            <a href="/en/blog" className="blog-meta-link">Blog</a>
          </div>

          <h1 className="blog-h1">
            Intermittent Fasting 16:8: A Full Week of Meals That Actually Work
          </h1>
          <p className="blog-desc">
            Deciding to fast is the easy part. Deciding, every single day at noon, what goes into the only eight hours you are allowed to eat — that wears people out faster than the hunger does. This plan handles the hard part: what to eat in the window, what quietly breaks a fast, and a full week ready to copy.
          </p>

          <div className="answer-box">
            <p>
              An <strong>intermittent fasting meal plan</strong> on the 16:8 method concentrates food into two or three meals inside an 8-hour window — usually between noon and 8pm.
              Outside the window: water, black coffee, and plain tea. Inside it: enough protein, fiber, and healthy fat to actually hold hunger off until the next day.
            </p>
          </div>

          <img
            src="https://images.pexels.com/photos/1640771/pexels-photo-1640771.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630"
            alt="Glass containers with colorful meal-prepped bowls of chickpeas, rice, and vegetables lined up for the week"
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
              <li><a href="#what-is-it">What intermittent fasting actually is</a></li>
              <li><a href="#eating-window">What to eat in the eating window</a></li>
              <li><a href="#breaks-fast">What breaks a fast without you noticing</a></li>
              <li><a href="#meal-plan">7-day meal plan (16:8)</a></li>
              <li><a href="#grocery-list">Grocery list for the week</a></li>
              <li><a href="#mistakes">Common mistakes when starting out</a></li>
              <li><a href="#faq">FAQ</a></li>
            </ol>
          </nav>

          {/* WHAT IS IT */}
          <div className="h2-img-block">
            <img
              src="https://images.pexels.com/photos/2127830/pexels-photo-2127830.jpeg?auto=compress&cs=tinysrgb&w=760&h=380"
              alt="A quiet morning scene with a cup of black coffee — the kind of drink allowed during a fasting window"
              className="blog-inline-img"
              width="760"
              height="380"
              loading="lazy"
            />
            <p className="blog-img-credit">Photo: Gül Işık / Pexels</p>
          </div>

          <h2 id="what-is-it" className="img-above">What intermittent fasting actually is</h2>

          <p>
            Intermittent fasting is not a diet in the traditional sense. It does not say what you can or cannot eat. It says when. The most popular version is 16:8 — 16 hours with no calories, 8 hours of open window.
          </p>
          <p>
            In practice, most people skip breakfast and open the window around noon, closing it around 8pm. Variations exist — 14:10 for beginners, 18:6 for people already adjusted, OMAD (one meal a day) for those who want to go further. None of them is objectively better. Whichever one you can actually stick with past two weeks is the right one.
          </p>
          <p>
            The logic behind it is simple: fewer eating hours tend to mean fewer chances to graze on something that was not planned. But that only works if the food inside the window is real food — protein, vegetables, carbs with fiber attached. Sixteen hours of fasting followed by instant noodles at 8pm does not change much.
          </p>
          <p>
            Fasting itself is the easy decision. The hard part is Tuesday at noon, genuinely hungry, with no idea what is going on the plate. That is usually where people quit — not the restriction itself, but making that same decision from scratch every day.
          </p>

          {/* EATING WINDOW */}
          <h2 id="eating-window">What to eat in the eating window</h2>

          <p>
            With fewer meals in the day, each one needs to carry more weight. That changes what is worth putting on the plate — this is not the moment for food that fills you up fast and leaves an hour later.
          </p>

          <h3>What to prioritize in your first meal</h3>
          <ul className="item-list">
            <li><strong>Protein</strong> — eggs, chicken, beef, fish, plain Greek yogurt. It does the most work keeping hunger away between meals.</li>
            <li><strong>Fiber</strong> — vegetables, legumes, oats. It slows digestion and stretches out the feeling of being full.</li>
            <li><strong>Healthy fat</strong> — olive oil, avocado, nuts. Helps you avoid getting hungry again two hours later.</li>
            <li><strong>Water before eating</strong> — a full glass before the first bite helps tell thirst apart from hunger.</li>
          </ul>

          <h3>What to avoid right when the window opens</h3>
          <ul className="item-list">
            <li>Refined carbs on their own — white toast, juice, pastries. Fills fast, empties even faster.</li>
            <li>A huge meal meant to "make up" for the fasting hours — it overloads digestion and triggers an energy crash.</li>
            <li>Skipping protein and going straight for something sweet — hunger comes back inside two hours.</li>
          </ul>

          {/* WHAT BREAKS A FAST */}
          <h2 id="breaks-fast">What breaks a fast without you noticing</h2>

          <p>
            The confusing part is not usually what to eat — it is what, without really deciding to, already counts as eating. Small calories are still calories.
          </p>

          <ul className="item-list">
            <li><strong>Allowed outside the window</strong> — water, black coffee, plain tea, sparkling water with no sweetener.</li>
            <li><strong>Breaks the fast</strong> — milk in coffee, sugar, honey, juice, broth, a protein shake, sugar-free candy with maltitol.</li>
            <li><strong>Gray area</strong> — zero-calorie artificial sweeteners and sugar-free gum. Most approaches tolerate them, but it is not unanimous.</li>
          </ul>

          <p>
            Practical rule of thumb: if it carries real calories, the fast is over. There is no middle ground for "just a little bit" — the body responds to calories arriving, not to the intention behind them.
          </p>

          {/* MEAL PLAN */}
          <div className="h2-img-block">
            <img
              src="https://images.pexels.com/photos/1640775/pexels-photo-1640775.jpeg?auto=compress&cs=tinysrgb&w=760&h=380"
              alt="Glass meal-prep containers filled with lentils, tomatoes, and olives lined up for the week ahead"
              className="blog-inline-img"
              width="760"
              height="380"
              loading="lazy"
            />
            <p className="blog-img-credit">Photo: Ella Olsson / Pexels</p>
          </div>

          <h2 id="meal-plan" className="img-above">7-day meal plan (16:8)</h2>

          <p>
            The plan below assumes a noon-to-8pm window, with two main meals and a snack in between. If your window sits at a different time, just shift the same meals. Protein repeats on purpose — grilled chicken from one day comes back shredded the next, so less sits forgotten in the fridge.
          </p>

          <ol className="tip-list">
            <li className="tip-item">
              <div className="tip-num">1</div>
              <div className="tip-body">
                <strong>Monday</strong>
                <span>
                  Noon: Grilled chicken + brown rice + broccoli<br />
                  4pm: Greek yogurt with almonds<br />
                  7:30pm: Cheese omelet with mixed greens
                </span>
              </div>
            </li>
            <li className="tip-item">
              <div className="tip-num">2</div>
              <div className="tip-body">
                <strong>Tuesday</strong>
                <span>
                  Noon: Grilled tilapia + mashed squash + sautéed kale<br />
                  4pm: Avocado with salt and lime<br />
                  7:30pm: Shredded chicken with sautéed vegetables
                </span>
              </div>
            </li>
            <li className="tip-item">
              <div className="tip-num">3</div>
              <div className="tip-body">
                <strong>Wednesday</strong>
                <span>
                  Noon: Ground beef + black beans + rice + salad<br />
                  4pm: Two hard-boiled eggs<br />
                  7:30pm: Vegetable soup with shredded chicken
                </span>
              </div>
            </li>
            <li className="tip-item">
              <div className="tip-num">4</div>
              <div className="tip-body">
                <strong>Thursday</strong>
                <span>
                  Noon: Chicken breast + sweet potato + green beans<br />
                  4pm: Greek yogurt with chia seeds<br />
                  7:30pm: Spinach and cheese omelet
                </span>
              </div>
            </li>
            <li className="tip-item">
              <div className="tip-num">5</div>
              <div className="tip-body">
                <strong>Friday</strong>
                <span>
                  Noon: Baked fish + rice + tomato-cucumber salad<br />
                  4pm: A handful of mixed nuts<br />
                  7:30pm: Homemade bunless burger with salad
                </span>
              </div>
            </li>
            <li className="tip-item">
              <div className="tip-num">6</div>
              <div className="tip-body">
                <strong>Saturday</strong>
                <span>
                  Noon: Grilled steak + rice + garlic-sautéed broccoli<br />
                  4pm: Fruit with Greek yogurt<br />
                  7:30pm: Omelet with ham and cheese
                </span>
              </div>
            </li>
            <li className="tip-item">
              <div className="tip-num">7</div>
              <div className="tip-body">
                <strong>Sunday</strong>
                <span>
                  Noon: Roast chicken + boiled potatoes + green salad<br />
                  4pm: Two hard-boiled eggs<br />
                  7:30pm: Creamy vegetable soup
                </span>
              </div>
            </li>
          </ol>

          <p>
            The 4pm snack is optional — it exists to help people still adjusting to the window, not as a requirement. To build this straight into your own{' '}
            <a href="/en/funcionalidades/cardapio-semanal">weekly meal plan</a>{' '}
            and get the shopping list generated automatically instead of copying it line by line, Mise handles that part.
          </p>

          {/* GROCERY LIST */}
          <h2 id="grocery-list">Grocery list for the week</h2>

          <p>
            Most people who plan meals at all do it meal by meal, not week by week — and deciding a fasting window&apos;s meals from scratch every single day is the same fatigue, just repeated daily at noon. The list below covers the seven days above for one person. To adjust it and check off what is already in your{' '}
            <a href="/en/funcionalidades/despensa">pantry</a>, you can bring it straight into Mise&apos;s{' '}
            <a href="/en/funcionalidades/lista-de-compras">shopping list</a>.
          </p>

          <div className="copy-box">
            <div className="copy-box-header">
              <span className="copy-box-title">Grocery list — 16:8 fasting week</span>
            </div>
            <div className="copy-list-cols">
              <div className="copy-list-group">
                <h4>Protein</h4>
                <ul>
                  <li>Chicken breast or thighs (3 lb)</li>
                  <li>Ground beef (1 lb)</li>
                  <li>White fish or tilapia (1 lb)</li>
                  <li>Steak (1 lb)</li>
                  <li>Eggs (2 dozen)</li>
                  <li>Plain Greek yogurt (1 quart)</li>
                  <li>Burger patties (2)</li>
                  <li>Sliced ham and cheese</li>
                </ul>
              </div>
              <div className="copy-list-group">
                <h4>Vegetables</h4>
                <ul>
                  <li>Broccoli</li>
                  <li>Kale</li>
                  <li>Squash</li>
                  <li>Green beans</li>
                  <li>Spinach</li>
                  <li>Tomato and cucumber</li>
                  <li>Mixed greens</li>
                  <li>Soup vegetables (carrot, celery, onion)</li>
                </ul>
              </div>
              <div className="copy-list-group">
                <h4>Fiber-rich carbs</h4>
                <ul>
                  <li>Brown rice (2 lb)</li>
                  <li>Black beans (1 lb)</li>
                  <li>Sweet potatoes (2 lb)</li>
                  <li>Potatoes (1 lb)</li>
                </ul>
              </div>
              <div className="copy-list-group">
                <h4>Pantry and snacks</h4>
                <ul>
                  <li>Mixed nuts (8 oz)</li>
                  <li>Chia seeds (4 oz)</li>
                  <li>Avocado (3)</li>
                  <li>Coffee</li>
                  <li>Plain tea</li>
                  <li>Olive oil</li>
                  <li>Seasonal fruit</li>
                </ul>
              </div>
            </div>
          </div>

          {/* MISTAKES */}
          <h2 id="mistakes">Common mistakes when starting out</h2>

          <ul className="item-list">
            <li><strong>Jumping straight to 16:8</strong> — going from no fasting at all to 16 hours overnight usually causes strong hunger and a Tuesday quit. Starting at 12:12 or 14:10 and narrowing the window over a few weeks works better.</li>
            <li><strong>Overeating at the first meal</strong> — eating too fast and too much because "the fast earned it." The stomach fills up before you notice, and the rest of the day turns uncomfortable.</li>
            <li><strong>Training hard fasted with no adjustment period</strong> — people new to this feel a real energy dip. Fasted training can work once the body adapts, not in week one.</li>
            <li><strong>Ignoring what the body is saying</strong> — strong dizziness, constant headaches, or irritability beyond normal are not "part of the process." They mean the window needs adjusting, or fasting needs to stop.</li>
          </ul>

          {/* FAQ */}
          <h2 id="faq">Frequently asked questions about intermittent fasting</h2>
          <ul className="faq-list">
            <li className="faq-item">
              <p className="faq-q">What is intermittent fasting?</p>
              <p className="faq-a">
                An eating pattern that alternates a period without calories with a window where you eat normally. The most common version is 16:8 — 16 hours fasting, 8 hours of window. It defines when to eat, not what — that part still matters most.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Can I drink coffee while fasting?</p>
              <p className="faq-a">
                Black coffee, plain tea, and water do not break a fast. What gets added after is the issue: milk, sugar, or creamer already counts as food. For a strict fast, keep the drink black and unsweetened.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">What actually breaks a fast?</p>
              <p className="faq-a">
                Anything with real calories, even a small amount — milk in coffee, juice, broth, a protein shake, or fruit eaten "just to hold off hunger." The body responds to calories arriving, not to intention.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Does intermittent fasting help with weight loss?</p>
              <p className="faq-a">
                It can, mostly because it tends to cut total daily calories, not through a separate mechanism. Eating the same amount of food just packed into fewer hours will not necessarily lead to weight loss. Results vary by person.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">How long does it take to adjust to 16:8?</p>
              <p className="faq-a">
                Most people feel real hunger for the first 3 to 7 days, especially around the old breakfast time. After that, appetite tends to adjust. Starting with a wider window and narrowing it gradually makes it easier.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Who should not try intermittent fasting?</p>
              <p className="faq-a">
                Pregnant or breastfeeding people, anyone with a history of disordered eating, people on insulin or similar medication, and growing kids or teens should avoid it or only try it under direct medical supervision.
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
            <p className="blog-cta-title">Fasting decided. The window&apos;s meal plan, too.</p>
            <p className="blog-cta-desc">
              With Mise, you build the{' '}
              <a href="/en/funcionalidades/cardapio-semanal">weekly meal plan</a> once and the{' '}
              <a href="/en/funcionalidades/lista-de-compras">shopping list</a> shows up on its own — no re-deciding at noon every day.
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
