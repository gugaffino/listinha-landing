import RevealObserver from '../../../../components/RevealObserver'
import { BrandIcon } from '../../../../components/Icon'
import SiteNav from '../../../../components/SiteNav'

export const metadata = {
  title: 'Intermittent Fasting Meal Plan: What to Eat and When',
  description: 'An intermittent fasting meal plan with ready examples for 16:8, 18:6, and 5:2 — what to eat in your eating window, what breaks a fast, and a weekly menu.',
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
    description: 'Ready examples for 16:8, 18:6, and 5:2, what to eat in your eating window, and what actually breaks a fast.',
    type: 'article',
    url: 'https://www.miseemcasa.com.br/en/blog/cardapio-jejum-intermitente',
    images: [
      {
        url: 'https://images.pexels.com/photos/12499380/pexels-photo-12499380.jpeg?auto=compress&cs=tinysrgb&h=630&w=1200',
        width: 1200,
        height: 630,
        alt: 'Wooden table with apple slices, a glass of water, and meal-plan notes',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Intermittent Fasting Meal Plan: What to Eat and When',
    description: 'Ready examples for 16:8, 18:6, and 5:2, what to eat in your eating window, and what actually breaks a fast.',
    images: ['https://images.pexels.com/photos/12499380/pexels-photo-12499380.jpeg?auto=compress&cs=tinysrgb&h=630&w=1200'],
  },
}

export const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Does coffee break intermittent fasting?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Black coffee without sugar does not break a fast — it is essentially flavored water with caffeine. Coffee with milk, cream, sugar, or a calorie-containing sweetener does break it, because it delivers calories before your eating window opens.',
      },
    },
    {
      '@type': 'Question',
      name: 'Can I work out while fasted?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Light to moderate exercise while fasted works fine for most people once they adjust. Heavy training tends to go better closer to the eating window, or right after the first meal, especially for beginners.',
      },
    },
    {
      '@type': 'Question',
      name: 'Is intermittent fasting safe for everyone?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'No. Pregnant or breastfeeding people, anyone under 18, people with diabetes or a history of disordered eating, and people on insulin or other medications timed around meals should not start intermittent fasting without medical or nutritional guidance. Beyond those cases, it is still worth checking with a professional before changing your eating schedule.',
      },
    },
    {
      '@type': 'Question',
      name: 'How long until I see results from intermittent fasting?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'It varies by person, but changes typically show up within the first 2 to 4 weeks — as long as the eating window does not turn into calorie compensation for the hours spent fasting.',
      },
    },
    {
      '@type': 'Question',
      name: 'Do I need to count calories while doing intermittent fasting?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Not required, but it helps in the first few weeks to calibrate how big your meals should be inside the window. Once you get a feel for the plate, your eye replaces the calculator.',
      },
    },
    {
      '@type': 'Question',
      name: 'What is the best time to start your eating window?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Whatever actually fits your routine. Most people open the window around noon and close it in the evening, but there is no universally correct time — what matters is holding the same window on most days.',
      },
    },
    {
      '@type': 'Question',
      name: 'Can I do intermittent fasting without following a specific diet?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. Intermittent fasting is about timing, not about banning a food group. It works alongside whatever you normally eat — the adjustment is in portion size and meal timing, not necessarily the menu itself.',
      },
    },
  ],
}

export const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'Intermittent Fasting Meal Plan: What to Eat and When',
  description: 'An intermittent fasting meal plan with ready examples for 16:8, 18:6, and 5:2 — what to eat in your eating window, what breaks a fast, and a weekly menu.',
  image: 'https://images.pexels.com/photos/12499380/pexels-photo-12499380.jpeg?auto=compress&cs=tinysrgb&h=630&w=1200',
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

export default function IntermittentFastingMealPlanEn() {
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
            <time className="blog-date" dateTime="__DATE_ISO__">__DATE_EN__</time>
            <span className="blog-meta-sep">·</span>
            <span className="blog-read">8 min read</span>
            <span className="blog-meta-sep">·</span>
            <a href="/en/blog" className="blog-meta-link">Blog</a>
          </div>

          <h1 className="blog-h1">
            Intermittent fasting: how to plan meals for your eating window
          </h1>
          <p className="blog-desc">
            Intermittent fasting isn&apos;t about what you cut from the plate. It&apos;s about when the
            plate shows up. The most common mistake isn&apos;t getting the timing wrong — it&apos;s
            opening the eating window with no plan and letting whatever&apos;s closest become the
            first meal of the day.
          </p>

          <div className="answer-box">
            <p>
              An <strong>intermittent fasting meal plan</strong> organizes what you eat inside the
              eating window — never what you eat while fasting, since fasting means eating nothing
              at all. The most common protocols are <strong>16:8, 18:6, and 5:2</strong>; what
              changes between them is the size of the window, not the ingredient list.
            </p>
          </div>

          <img
            src="https://images.pexels.com/photos/12499380/pexels-photo-12499380.jpeg?auto=compress&cs=tinysrgb&h=630&w=1200"
            alt="Wooden table with apple slices, a glass of water, and meal-plan notes"
            className="blog-hero-img"
            width="1200"
            height="630"
            loading="eager"
          />
          <p className="blog-img-credit">Photo: Spencer Stone / Pexels</p>
        </div>

        <article className="prose">

          <nav className="toc" aria-label="Article contents">
            <p className="toc-title">In this article</p>
            <ol className="toc-list">
              <li><a href="#what-is-it">What intermittent fasting actually means</a></li>
              <li><a href="#protocols">The most common protocols (16:8, 18:6, 5:2, OMAD)</a></li>
              <li><a href="#what-to-eat">What to eat in your eating window</a></li>
              <li><a href="#breaks-fast">What breaks a fast (and what doesn&apos;t)</a></li>
              <li><a href="#sample-day">A sample day, in practice</a></li>
              <li><a href="#week">A weekly menu to copy</a></li>
              <li><a href="#mistakes">Common mistakes when you&apos;re starting out</a></li>
              <li><a href="#groceries">Groceries for sticking with intermittent fasting</a></li>
              <li><a href="#faq">FAQ</a></li>
            </ol>
          </nav>

          {/* WHAT IS IT */}
          <h2 id="what-is-it">What intermittent fasting actually means</h2>

          <p>
            Intermittent fasting doesn&apos;t cut a food group. It cuts the clock. You don&apos;t stop
            eating rice, bread, or pasta — you concentrate meals into part of the day and go
            without anything but water, black coffee, and unsweetened tea the rest of the time.
          </p>
          <p>
            The most common mix-up is treating intermittent fasting like a diet with ingredient
            rules, the way low carb or vegetarian works. It isn&apos;t. It&apos;s a schedule. What you
            eat inside the window still follows the same logic as always — protein, vegetables,
            good fat, carbs sized to fit the rest of your day.
          </p>
          <p>
            Hunger usually isn&apos;t the biggest problem for people starting out. The biggest problem
            is hitting noon hungry, opening the fridge with no plan, and letting whatever&apos;s
            closest become lunch — including the leftover bread from the weekend. A ready meal
            plan solves exactly that moment.
          </p>

          {/* PROTOCOLS */}
          <div className="h2-img-block">
            <img
              src="https://images.pexels.com/photos/12955498/pexels-photo-12955498.jpeg?auto=compress&cs=tinysrgb&h=380&w=760"
              alt="Close-up of assorted fresh vegetables, including lettuce and beets, at a market"
              className="blog-inline-img"
              width="760"
              height="380"
              loading="lazy"
            />
            <p className="blog-img-credit">Photo: Atlantic Ambience / Pexels</p>
          </div>

          <h2 id="protocols" className="img-above">The most common protocols (16:8, 18:6, 5:2, OMAD)</h2>
          <p>
            Every protocol does the same thing — splits the day into a fasting window and an
            eating window. What changes is the size of each one.
          </p>

          <div className="profile-grid">
            <div className="profile-card">
              <div className="profile-card-head">
                <div className="profile-card-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                  </svg>
                </div>
                <span className="profile-card-name">16:8</span>
              </div>
              <ul>
                <li>16 hours fasting, 8-hour eating window</li>
                <li>The most common and easiest to stick with</li>
                <li>Skip breakfast or dinner — not both</li>
                <li>The default starting point if you&apos;ve never fasted</li>
              </ul>
            </div>

            <div className="profile-card">
              <div className="profile-card-head">
                <div className="profile-card-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
                  </svg>
                </div>
                <span className="profile-card-name">18:6</span>
              </div>
              <ul>
                <li>18 hours fasting, 6-hour eating window</li>
                <li>A tighter version of 16:8</li>
                <li>Fits lunch and dinner, barely room for a snack</li>
                <li>Better after a few weeks of getting used to 16:8</li>
              </ul>
            </div>

            <div className="profile-card">
              <div className="profile-card-head">
                <div className="profile-card-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="4" width="18" height="18" rx="2" />
                    <line x1="16" y1="2" x2="16" y2="6" />
                    <line x1="8" y1="2" x2="8" y2="6" />
                    <line x1="3" y1="10" x2="21" y2="10" />
                  </svg>
                </div>
                <span className="profile-card-name">5:2</span>
              </div>
              <ul>
                <li>5 normal eating days, 2 days of strict restriction</li>
                <li>No fasting every day — you plan by the week, not the hour</li>
                <li>The 2 restricted days don&apos;t need to be consecutive</li>
                <li>Demands planning the week, not just the day</li>
              </ul>
            </div>

            <div className="profile-card">
              <div className="profile-card-head">
                <div className="profile-card-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2" />
                    <path d="M7 2v20" />
                    <path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7" />
                  </svg>
                </div>
                <span className="profile-card-name">OMAD</span>
              </div>
              <ul>
                <li>One meal a day, roughly a 1-hour eating window</li>
                <li>The most extreme of the common protocols</li>
                <li>Not a starting point — for people who&apos;ve tried the others first</li>
                <li>Needs a carefully built plate, not something you wing</li>
              </ul>
            </div>
          </div>

          {/* WHAT TO EAT */}
          <h2 id="what-to-eat">What to eat in your eating window</h2>
          <p>
            Fasting solves the timing. It doesn&apos;t solve the plate. Once the window opens, what
            goes on it still decides whether hunger comes back in an hour or you get through the
            rest of the day without thinking about food.
          </p>
          <ul className="item-list">
            <li><strong>Protein at every meal</strong> — 25 to 40g per plate (eggs, chicken, meat, fish, plain yogurt). It&apos;s what holds fullness until the next window opens.</li>
            <li><strong>Half the plate in vegetables</strong> — greens, whatever&apos;s in season, whatever&apos;s left from the last grocery run. Covers fiber and micronutrients without taking up much stomach space.</li>
            <li><strong>Good fat, in moderation</strong> — olive oil, avocado, nuts. Helps hold off hunger without weighing the meal down.</li>
            <li><strong>Quality carbs, not zero carbs</strong> — rice, sweet potato, oats, in a portion that fits the rest of your day.</li>
            <li><strong>Water, black coffee, and unsweetened tea</strong> — including outside the window. Staying hydrated keeps you from mistaking thirst for hunger.</li>
          </ul>
          <p>
            Intermittent fasting isn&apos;t a pass to make up for 8 hours of a closed window with two
            slices of pizza and dessert. The clock changes. The calorie math doesn&apos;t.
          </p>

          {/* WHAT BREAKS A FAST */}
          <h2 id="breaks-fast">What breaks a fast (and what doesn&apos;t)</h2>
          <p>
            The practical rule is simple: anything with meaningful calories breaks the fast.
            Everything else usually doesn&apos;t.
          </p>

          <h3>Doesn&apos;t break a fast</h3>
          <ul className="item-list">
            <li>Water, still or sparkling</li>
            <li>Black coffee, no sugar, no milk</li>
            <li>Unsweetened tea</li>
            <li>Water with a slice of lemon</li>
          </ul>

          <h3>Breaks a fast</h3>
          <ul className="item-list">
            <li>Coffee with milk, cream, or sugar</li>
            <li>Fruit juice, even without added sugar</li>
            <li>Regular soda (diet soda has almost no calories, but many protocols cut it too)</li>
            <li>Sugared gum</li>
            <li>Anything you ate while telling yourself &quot;it&apos;s just a bite&quot;</li>
          </ul>

          <div className="blog-inline-cta">
            <p>Meal planning turned into a mental spreadsheet. <em>It shouldn&apos;t.</em></p>
            <a href="https://listinha-puce.vercel.app" className="btn btn-primary" target="_blank" rel="noopener">
              Start free →
            </a>
          </div>

          {/* SAMPLE DAY */}
          <div className="h2-img-block">
            <img
              src="https://images.pexels.com/photos/1640775/pexels-photo-1640775.jpeg?auto=compress&cs=tinysrgb&h=380&w=760"
              alt="Colorful meal prep bowls with chickpeas, olives, tomato, and lentils"
              className="blog-inline-img"
              width="760"
              height="380"
              loading="lazy"
            />
            <p className="blog-img-credit">Photo: Ella Olsson / Pexels</p>
          </div>

          <h2 id="sample-day" className="img-above">A sample day, in practice (16:8)</h2>
          <p>
            One example of a real day with a noon-to-8pm eating window — the most common setup
            for someone just starting out.
          </p>

          <table className="cost-table">
            <thead>
              <tr>
                <th>Time</th>
                <th>Meal</th>
                <th>What&apos;s on the plate</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>12:00 pm</td>
                <td>First meal</td>
                <td>Leafy salad, 2 hard-boiled eggs, avocado</td>
              </tr>
              <tr>
                <td>3:30 pm</td>
                <td>Snack</td>
                <td>Plain yogurt with nuts</td>
              </tr>
              <tr>
                <td>7:30 pm</td>
                <td>Last meal of the window</td>
                <td>Grilled chicken, rice, garlic-sautéed broccoli</td>
              </tr>
              <tr>
                <td>8:00 pm onward</td>
                <td>Fasting window</td>
                <td>Water, tea, black coffee if you need it</td>
              </tr>
            </tbody>
          </table>

          {/* WEEKLY MENU */}
          <h2 id="week">A weekly menu to copy</h2>
          <p>
            This menu assumes two main meals a day, inside a 16:8 eating window. Shift the
            timing for your own protocol — the logic of the plate stays the same.
          </p>

          <ol className="tip-list">
            <li className="tip-item">
              <div className="tip-num">1</div>
              <div className="tip-body">
                <strong>Monday</strong>
                <span>
                  M1: Spinach and cheese omelet with salad<br />
                  M2: Grilled chicken with sautéed vegetables
                </span>
              </div>
            </li>
            <li className="tip-item">
              <div className="tip-num">2</div>
              <div className="tip-body">
                <strong>Tuesday</strong>
                <span>
                  M1: Plain yogurt with unsweetened granola and fruit<br />
                  M2: Ground beef with zucchini and brown rice
                </span>
              </div>
            </li>
            <li className="tip-item">
              <div className="tip-num">3</div>
              <div className="tip-body">
                <strong>Wednesday</strong>
                <span>
                  M1: Leafy salad with tuna and egg<br />
                  M2: Baked fish with sweet potato and broccoli
                </span>
              </div>
            </li>
            <li className="tip-item">
              <div className="tip-num">4</div>
              <div className="tip-body">
                <strong>Thursday</strong>
                <span>
                  M1: Oat pancakes with peanut butter<br />
                  M2: Shredded chicken with mashed root vegetable and green beans
                </span>
              </div>
            </li>
            <li className="tip-item">
              <div className="tip-num">5</div>
              <div className="tip-body">
                <strong>Friday</strong>
                <span>
                  M1: Chicken wrap with salad<br />
                  M2: Homemade bunless burger with roasted sweet potato
                </span>
              </div>
            </li>
            <li className="tip-item">
              <div className="tip-num">6</div>
              <div className="tip-body">
                <strong>Saturday</strong>
                <span>
                  M1: Scrambled eggs with tomato and cheese<br />
                  M2: Roasted pork ribs with sautéed cabbage
                </span>
              </div>
            </li>
            <li className="tip-item">
              <div className="tip-num">7</div>
              <div className="tip-body">
                <strong>Sunday</strong>
                <span>
                  M1: Egg and cheese flatbread<br />
                  M2: Grilled fish with rice and salad
                </span>
              </div>
            </li>
          </ol>

          <p>
            This menu can — and should — be adapted to what&apos;s in your pantry and what&apos;s on
            sale that week. To build your own{' '}
            <a href="/en/funcionalidades/cardapio-semanal">weekly meal plan</a>{' '}
            and generate the grocery list automatically, that&apos;s what Mise does.
          </p>

          {/* MISTAKES */}
          <h2 id="mistakes">Common mistakes when you&apos;re starting out</h2>
          <p>
            Most people who quit intermittent fasting in the first week don&apos;t quit from hunger.
            They quit from having no plan the moment the window opens.
          </p>

          <ol className="tip-list">
            <li className="tip-item">
              <div className="tip-num">1</div>
              <div className="tip-body">
                <strong>Making up for the closed window by overeating in the open one</strong>
                <span>
                  Fasting for 16 hours doesn&apos;t buy a license to eat all day in 8. The calorie
                  math still applies — only the timing changes.
                </span>
              </div>
            </li>
            <li className="tip-item">
              <div className="tip-num">2</div>
              <div className="tip-body">
                <strong>Training hard while fasted before adjusting</strong>
                <span>
                  The first few weeks call for light exercise. Your body is still learning to
                  run without the meal you cut from the morning.
                </span>
              </div>
            </li>
            <li className="tip-item">
              <div className="tip-num">3</div>
              <div className="tip-body">
                <strong>Confusing thirst with hunger</strong>
                <span>
                  Some of the hunger in the early hours of a fast may just be thirst. A glass of water solves more of it than you&apos;d expect.
                </span>
              </div>
            </li>
            <li className="tip-item">
              <div className="tip-num">4</div>
              <div className="tip-body">
                <strong>Thinking coffee loaded with milk still counts as fasting</strong>
                <span>
                  It doesn&apos;t. Coffee with enough milk has plenty of calories to break a fast —
                  your body doesn&apos;t distinguish between &quot;breakfast&quot; and &quot;a drink carrying
                  protein and fat.&quot;
                </span>
              </div>
            </li>
            <li className="tip-item">
              <div className="tip-num">5</div>
              <div className="tip-body">
                <strong>Having nothing ready when the window opens</strong>
                <span>
                  Walking into a hungry moment with no plan is exactly how anything on hand
                  becomes the first meal of the day — including whatever wasn&apos;t the plan at all.
                </span>
              </div>
            </li>
          </ol>

          {/* GROCERIES */}
          <div className="h2-img-block">
            <img
              src="https://images.pexels.com/photos/8845104/pexels-photo-8845104.jpeg?auto=compress&cs=tinysrgb&h=380&w=760"
              alt="Woman writing in a notebook on a kitchen counter"
              className="blog-inline-img"
              width="760"
              height="380"
              loading="lazy"
            />
            <p className="blog-img-credit">Photo: Yaroslav Shuraev / Pexels</p>
          </div>

          <h2 id="groceries" className="img-above">Groceries for sticking with intermittent fasting</h2>
          <p>
            Intermittent fasting doesn&apos;t require any special ingredient. It requires having
            protein and vegetables ready to go the moment the window opens — because that moment
            is exactly what decides whether the plan holds or turns into delivery.
          </p>
          <ul className="item-list">
            <li>Eggs, chicken, and a fish or beef option to rotate through the week</li>
            <li>Plain yogurt and nuts for the snack between meals</li>
            <li>Greens and vegetables that hold up all week — broccoli, zucchini, carrots</li>
            <li>Brown rice, sweet potato, or oats for the quality carb</li>
            <li>Olive oil, avocado, and a handful of nuts or seeds</li>
          </ul>
          <p>
            Connecting your{' '}
            <a href="/en/funcionalidades/lista-de-compras">grocery list</a>{' '}
            to what&apos;s already in your{' '}
            <a href="/en/funcionalidades/despensa">pantry</a>{' '}
            keeps you from buying chicken on Monday and finding an unopened pack in the back of
            the freezer on Thursday. To go beyond intermittent fasting, the{' '}
            <a href="/en/blog/cardapio-semanal-simples-caseiro">simple weekly meal plan guide</a>{' '}
            shows how to plan the whole week without deciding everything at the last minute.
          </p>

          {/* FAQ */}
          <h2 id="faq">Frequently asked questions about intermittent fasting meal plans</h2>

          <ul className="faq-list">
            <li className="faq-item">
              <p className="faq-q">Does coffee break intermittent fasting?</p>
              <p className="faq-a">
                Black coffee without sugar does <strong>not</strong> break a fast — it&apos;s
                essentially flavored water with caffeine. Coffee with milk, cream, or a
                calorie-containing sweetener does, because it delivers calories before the
                eating window opens.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Can I work out while fasted?</p>
              <p className="faq-a">
                Light to moderate exercise while fasted works fine for most people once they
                adjust. Heavy training tends to go better closer to the eating window, or right
                after the first meal, especially for beginners.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Is intermittent fasting safe for everyone?</p>
              <p className="faq-a">
                No. <strong>Pregnant or breastfeeding people, anyone under 18, people with diabetes or a history of disordered eating</strong>, and people on insulin or other medications timed around meals should not start
                without medical or nutritional guidance.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">How long until I see results from intermittent fasting?</p>
              <p className="faq-a">
                It varies by person, but changes typically show up within the first{' '}
                <strong>2 to 4 weeks</strong> — as long as the eating window doesn&apos;t turn into
                calorie compensation for the hours spent fasting.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Do I need to count calories while doing intermittent fasting?</p>
              <p className="faq-a">
                Not required, but it helps in the first few weeks to calibrate how big your
                meals should be inside the window. Once you get a feel for the plate, your eye
                replaces the calculator.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">What is the best time to start your eating window?</p>
              <p className="faq-a">
                Whatever actually fits your routine. Most people open the window around noon and
                close it in the evening, but there&apos;s no universally correct time — what
                matters is holding the same window on most days.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Can I do intermittent fasting without following a specific diet?</p>
              <p className="faq-a">
                Yes. Intermittent fasting is about <strong>timing</strong>, not about banning a
                food group. It works alongside whatever you normally eat — the adjustment is in
                portion size and meal timing.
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
                Founder of Mise. Tried intermittent fasting and learned the hard part isn&apos;t
                not eating — it&apos;s knowing what to cook the moment the window opens.
              </p>
            </div>
          </div>

          <div className="blog-cta reveal">
            <h2>
              No more deciding the menu on the fly.<br />
              <em>Use Mise.</em>
            </h2>
            <p>
              Plan the week&apos;s meals, generate the grocery list automatically, and know exactly
              what to cook the moment your eating window opens.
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
