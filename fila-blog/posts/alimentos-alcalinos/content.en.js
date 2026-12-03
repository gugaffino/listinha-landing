import RevealObserver from '../../../../components/RevealObserver'
import { BrandIcon } from '../../../../components/Icon'
import SiteNav from '../../../../components/SiteNav'

export const metadata = {
  title: 'Alkaline Foods: The Full List and What Science Actually Says',
  description: 'Alkaline foods show up in every trendy diet. See the full list by category, how it differs from acidic foods, and what the research actually backs up.',
  alternates: {
    canonical: 'https://www.miseemcasa.com.br/en/blog/alimentos-alcalinos',
    languages: {
      pt: 'https://www.miseemcasa.com.br/pt/blog/alimentos-alcalinos',
      en: 'https://www.miseemcasa.com.br/en/blog/alimentos-alcalinos',
      es: 'https://www.miseemcasa.com.br/es/blog/alimentos-alcalinos',
      'x-default': 'https://www.miseemcasa.com.br/pt/blog/alimentos-alcalinos',
    },
  },
  openGraph: {
    title: 'Alkaline Foods: The Full List and What Science Actually Says',
    description: 'Alkaline foods show up in every trendy diet. See the full list by category, how it differs from acidic foods, and what the research actually backs up.',
    type: 'article',
    url: 'https://www.miseemcasa.com.br/en/blog/alimentos-alcalinos',
    images: [
      {
        url: 'https://images.pexels.com/photos/10289306/pexels-photo-10289306.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630',
        width: 1200,
        height: 630,
        alt: 'Colorful assortment of fresh vegetables at an outdoor market — leafy greens, roots, and produce',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Alkaline Foods: The Full List and What Science Actually Says',
    description: 'Alkaline foods show up in every trendy diet. See the full list by category, how it differs from acidic foods, and what the research actually backs up.',
    images: ['https://images.pexels.com/photos/10289306/pexels-photo-10289306.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630'],
  },
}

export const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Do alkaline foods actually change your blood pH?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'No. Blood pH stays locked between 7.35 and 7.45 at all times, regulated by the lungs and kidneys — no food changes that, up or down. What diet can shift, temporarily, is urine pH, which has no direct link to blood pH or to "detoxing" the body.',
      },
    },
    {
      '@type': 'Question',
      name: "What's the actual difference between an acidic and an alkaline food?",
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'The classification is not about taste, it is about the mineral residue left behind after digestion. Foods high in potassium, magnesium, and calcium (most vegetables and fruit) count as alkaline. Foods high in phosphorus and sulfur (meat, dairy, refined grain) count as acidic. That is why lemon, sharply acidic in the glass, ends up on the alkaline side of the list.',
      },
    },
    {
      '@type': 'Question',
      name: 'Does the alkaline diet help you lose weight?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'There is no pH mechanism that causes weight loss. What usually happens is something else: people who go on the alkaline diet cut soda, processed snacks, and refined carbs, and eat more vegetables and fruit instead. That calorie deficit and dietary shift is what drives the result, not the pH of the plate.',
      },
    },
    {
      '@type': 'Question',
      name: 'Is lemon acidic or alkaline?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Both, depending on which question you are asking. In the glass, lemon juice has a low pH and is genuinely acidic. After it gets digested and metabolized, the mineral residue it leaves behind is alkaline — rich in potassium, low in phosphorus. That is why it shows up on both lists depending on the context.',
      },
    },
    {
      '@type': 'Question',
      name: 'What are the most alkaline foods?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Spinach, kale, cucumber, celery, broccoli, watermelon, lemon, and avocado top most versions of the list. They all share one thing: minimal processing and a lot of potassium and magnesium. Raw, dark leafy greens tend to lead any version of this ranking.',
      },
    },
    {
      '@type': 'Question',
      name: 'Are there any risks to the alkaline diet?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'The real risk is not what you add, it is what you cut without a plan. Stricter versions eliminate meat, dairy, and grains entirely for being "acidic," which can leave gaps in protein, calcium, iron, and B12 if nothing replaces them. Checking with a dietitian before cutting entire food groups avoids that problem.',
      },
    },
    {
      '@type': 'Question',
      name: "Do I need to test my urine pH to know if I'm 'alkaline'?",
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'No, and the number would not mean what the test strips claim anyway. Urine pH shifts throughout the day based on your last meal and hydration, with no direct link to blood pH or to overall health.',
      },
    },
  ],
}

export const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'Alkaline Foods: The Full List and What Science Actually Says',
  description: 'Alkaline foods show up in every trendy diet. See the full list by category, how it differs from acidic foods, and what the research actually backs up.',
  image: 'https://images.pexels.com/photos/10289306/pexels-photo-10289306.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630',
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
    '@id': 'https://www.miseemcasa.com.br/en/blog/alimentos-alcalinos',
  },
}

export const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.miseemcasa.com.br' },
    { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://www.miseemcasa.com.br/en/blog' },
    { '@type': 'ListItem', position: 3, name: 'Alkaline Foods', item: 'https://www.miseemcasa.com.br/en/blog/alimentos-alcalinos' },
  ],
}

export default function AlkalineFoodsEn() {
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
            <li className="breadcrumb-current" aria-current="page">Alkaline Foods</li>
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
            Alkaline Foods: The Real List (and What Actually Changes)
          </h1>
          <p className="blog-desc">
            Every trend diet of the last twenty years has run through this one. The pitch is always the same: eating "alkaline" balances your body&apos;s pH and fixes everything from weight to energy. The food list behind it is real, and it is a good one. The pH part is a different story.
          </p>

          <div className="answer-box">
            <p>
              <strong>Alkaline foods</strong> are fruits, vegetables, and nuts that, according to the alkaline diet theory, leave a less acidic mineral residue in the body after digestion.
              Blood pH does not change with diet — it is regulated by the lungs and kidneys, full stop.
              But the alkaline food list, in practice, is just a list of real food: vegetables, fruit, whole grains, minimal processing.
            </p>
          </div>

          <img
            src="https://images.pexels.com/photos/10289306/pexels-photo-10289306.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630"
            alt="Assorted fresh fruits and vegetables on a wooden table, seen from above"
            className="blog-hero-img"
            width="1200"
            height="630"
            loading="eager"
          />
          <p className="blog-img-credit">Photo: Yelena / Pexels</p>
        </div>

        <article className="prose">

          <nav className="toc" aria-label="Article contents">
            <p className="toc-title">In this article</p>
            <ol className="toc-list">
              <li><a href="#what-are-they">What alkaline foods are</a></li>
              <li><a href="#science">What the science actually says</a></li>
              <li><a href="#veg-fruit">Alkaline vegetables and fruit list</a></li>
              <li><a href="#other-alkaline">Grains, nuts, and other alkaline foods</a></li>
              <li><a href="#acidic">Foods considered acidic</a></li>
              <li><a href="#how-to-add">How to add more to your routine</a></li>
              <li><a href="#faq">FAQ</a></li>
            </ol>
          </nav>

          {/* WHAT ARE THEY */}
          <h2 id="what-are-they">What alkaline foods are</h2>

          <p>
            The classification comes from the acid-ash hypothesis, usually estimated with the potential renal acid load, or PRAL. Once a food is digested and metabolized, it leaves behind a mineral residue. If that residue is rich in potassium, magnesium, and calcium, the food gets filed as alkaline. If it is rich in phosphorus and sulfur, it gets filed as acidic.
          </p>
          <p>
            Vegetables, fruit, and most produce fall into the first group. Meat, eggs, dairy, refined grains, and sugar fall into the second. That is why lemon — undeniably acidic in the glass — ends up on the alkaline side: what matters is not the pH of the raw food, it is the residue left behind afterward.
          </p>
          <p>
            The alkaline diet, popularized in the early 2000s, builds on a bigger claim: that modern eating makes the body more "acidic," which supposedly drives inflammation, bone loss, and even disease. Eating alkaline would correct that imbalance. It is an easy idea to follow and a much harder one to prove — which is where the research comes in.
          </p>

          {/* SCIENCE */}
          <div className="h2-img-block">
            <img
              src="https://images.pexels.com/photos/36285423/pexels-photo-36285423.jpeg?auto=compress&cs=tinysrgb&w=760&h=380"
              alt="Close-up of fresh green lettuce leaves — a classic alkaline leafy vegetable"
              className="blog-inline-img"
              width="760"
              height="380"
              loading="lazy"
            />
            <p className="blog-img-credit">Photo: Victoria Bowers / Pexels</p>
          </div>

          <h2 id="science" className="img-above">What the science actually says</h2>

          <p>
            Human blood pH sits between 7.35 and 7.45. Straying far outside that range, in either direction, is a medical emergency, not a consequence of last night&apos;s dinner. Blood buffers, lungs, and kidneys regulate that balance constantly, regardless of what is on the plate. No food, however alkaline on paper, moves that number.
          </p>
          <p>
            What diet can shift is urine pH, and only temporarily. That measures what the kidneys are excreting at that moment, not the overall state of the body. An alkaline reading on a urine test strip does not mean anything got "detoxed" — it means you had vegetables at lunch.
          </p>
          <p>
            The link to osteoporosis, one of the most repeated arguments for the diet, also does not hold up in larger reviews. The theory was that the body would pull calcium out of bone to neutralize dietary acid. More recent research does not support that mechanism as a meaningful driver of bone loss.
          </p>
          <p>
            None of this makes the alkaline food list useless. It happens to overlap almost exactly with any serious nutrition recommendation: more vegetables, more fruit, less ultra-processed food. Anyone who swaps soda and chips for broccoli and avocado feels a difference — it is just not the pH doing the work.
          </p>

          {/* VEG AND FRUIT LIST */}
          <h2 id="veg-fruit">Alkaline vegetables and fruit list</h2>

          <p>
            Here is the practical list, minus the promise that it will change your blood pH. This is the part worth keeping from the alkaline diet: real food, minimally processed, rich in potassium and magnesium.
          </p>

          <h3>Leafy greens and vegetables</h3>
          <ul className="item-list">
            <li><strong>Spinach</strong>, raw or lightly sautéed</li>
            <li><strong>Kale</strong>, raw in a smoothie or cooked</li>
            <li><strong>Arugula</strong> and watercress</li>
            <li><strong>Lettuce</strong>, any variety</li>
            <li><strong>Broccoli</strong> and cauliflower</li>
            <li><strong>Cucumber</strong> and celery</li>
          </ul>

          <h3>Root vegetables and fruit</h3>
          <ul className="item-list">
            <li><strong>Carrot</strong> and beet</li>
            <li><strong>Zucchini</strong></li>
            <li><strong>Garlic</strong> and ginger</li>
            <li><strong>Lemon</strong>, despite being acidic in the glass</li>
            <li><strong>Watermelon</strong> and papaya</li>
            <li><strong>Avocado</strong></li>
          </ul>

          <div className="h2-img-block">
            <img
              src="https://images.pexels.com/photos/30740199/pexels-photo-30740199.jpeg?auto=compress&cs=tinysrgb&w=760&h=380"
              alt="Colorful arrangement of assorted tropical fruits including bananas, apples, pineapple, and citrus"
              className="blog-inline-img"
              width="760"
              height="380"
              loading="lazy"
            />
            <p className="blog-img-credit">Photo: Th2city Santana / Pexels</p>
          </div>

          <h2 id="other-alkaline" className="img-above">Grains, nuts, and other alkaline foods</h2>

          <p>
            Outside the produce aisle, the list gets a lot shorter. Most grains and proteins are classed as neutral or acidic, but a few specific items land on the alkaline side:
          </p>
          <ul className="item-list">
            <li><strong>Almonds</strong>, often cited as alkaline, although some tables place them on the acidic side</li>
            <li><strong>Quinoa</strong>, one of the few grains rated neutral to alkaline</li>
            <li><strong>Lentils</strong> show up on some lists, but PRAL calculations lean acidic</li>
            <li><strong>Olive oil</strong>, used as the default fat across most versions of the diet</li>
          </ul>
          <p>
            One caveat worth flagging: different sources disagree a fair amount on this part of the list, because the acid-load calculation is not standardized across researchers. When in doubt, the rule of thumb "closer to how it grew, more alkaline" covers most cases.
          </p>

          {/* ACIDIC */}
          <h2 id="acidic">Foods considered acidic</h2>

          <p>
            On the other side of the list are foods high in phosphorus, sulfur, and animal protein. That does not mean they should be cut — it just means they land in the opposite column of the table.
          </p>
          <ul className="item-list">
            <li><strong>Meat</strong>, red and white</li>
            <li><strong>Eggs</strong></li>
            <li><strong>Dairy</strong>, like milk and cheese</li>
            <li><strong>Refined grains</strong>, like white rice and white flour</li>
            <li><strong>Refined sugar</strong> and sweets</li>
            <li><strong>Coffee</strong> and alcohol, on popular diet lists (tables disagree)</li>
          </ul>
          <p>
            A diet that eliminates this entire group without a replacement plan runs a real risk of falling short on protein, iron, calcium, and B12. The point is not to ban these foods — it is to balance the plate with more vegetables and fruit around them.
          </p>

          {/* HOW TO ADD */}
          <h2 id="how-to-add">How to add more to your routine</h2>

          <p>
            Forgetting the spinach in the crisper drawer until it wilts is the most common fate of any vegetable bought with good intentions. The problem is rarely willpower — it is not knowing what you already have at home.
          </p>
          <p>
            Three practical habits cover most of the ground: first, fill half the plate with vegetables, raw or cooked, at every main meal, no calorie counting or pH chart required. Second, swap one ultra-processed meal a week for one built around whole grains and fresh produce. Third, always keep one leafy green and one acidic-but-alkaline fruit like lemon on hand in the pantry, so it gets used before it turns.
          </p>
          <p>
            That third habit is usually where it breaks down. With the <a href="/en/funcionalidades/despensa">pantry</a> organized and visible, it is easier to remember what is already there before buying more of the same at the store. And once the <a href="/en/funcionalidades/cardapio-semanal">weekly meal plan</a> already includes the right vegetables, the <a href="/en/funcionalidades/lista-de-compras">shopping list</a> comes out ready, without relying on remembering it on the spot.
          </p>
          <p>
            If the goal is to organize all of this by category before you even leave the house, the <a href="/en/blog/lista-de-compras-saudavel">healthy grocery list</a> guide covers produce, protein, and grains in a way that leaves fewer forgotten items at the bottom of the bag.
          </p>

          {/* FAQ */}
          <h2 id="faq">Frequently asked questions about alkaline foods</h2>
          <ul className="faq-list">
            <li className="faq-item">
              <p className="faq-q">Do alkaline foods actually change your blood pH?</p>
              <p className="faq-a">
                No. Blood pH stays locked between 7.35 and 7.45, regulated by the lungs and kidneys. No food changes that. What can shift, temporarily, is urine pH — with no link to "detoxing" the body.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">What&apos;s the actual difference between an acidic and an alkaline food?</p>
              <p className="faq-a">
                The classification comes from the mineral residue left after digestion, not from taste. More potassium, magnesium, and calcium: alkaline. More phosphorus and sulfur: acidic. That is why lemon, acidic in the glass, ends up on the alkaline side.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Does the alkaline diet help you lose weight?</p>
              <p className="faq-a">
                There is no pH mechanism that causes weight loss. People on the diet usually cut ultra-processed food and eat more vegetables and fruit instead — that shift drives the result, not the pH of the plate.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Is lemon acidic or alkaline?</p>
              <p className="faq-a">
                Both. In the glass, it has a low pH and is genuinely acidic. Once metabolized, the mineral residue it leaves is alkaline, rich in potassium.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">What are the most alkaline foods?</p>
              <p className="faq-a">
                Spinach, kale, cucumber, celery, broccoli, watermelon, lemon, and avocado top most lists. They all share minimal processing and a lot of potassium and magnesium.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Are there any risks to the alkaline diet?</p>
              <p className="faq-a">
                The risk is cutting entire groups — meat, dairy, grains — without a replacement plan, which can leave gaps in protein, calcium, and B12. Check with a dietitian before eliminating whole food categories.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Do I need to test my urine pH to know if I&apos;m &quot;alkaline&quot;?</p>
              <p className="faq-a">
                No. Urine pH shifts throughout the day based on your last meal and hydration, with no direct link to being more or less healthy.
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
            <h2>Vegetables in the pantry. Meal plan ready. List with no effort.</h2>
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
