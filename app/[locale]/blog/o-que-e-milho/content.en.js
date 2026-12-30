import RevealObserver from '../../../../components/RevealObserver'
import { BrandIcon } from '../../../../components/Icon'
import SiteNav from '../../../../components/SiteNav'

export const metadata = {
  title: 'Is Corn a Fruit, Vegetable, or Grain? The Direct Answer',
  description: 'Corn is a fruit in botany, gets treated as a vegetable when picked fresh, and counts as a grain once it dries and gets milled. The real classification, nutrition, and how to use it.',
  alternates: {
    canonical: 'https://www.miseemcasa.com.br/en/blog/o-que-e-milho',
    languages: {
      pt: 'https://www.miseemcasa.com.br/pt/blog/o-que-e-milho',
      en: 'https://www.miseemcasa.com.br/en/blog/o-que-e-milho',
      es: 'https://www.miseemcasa.com.br/es/blog/o-que-e-milho',
      'x-default': 'https://www.miseemcasa.com.br/pt/blog/o-que-e-milho',
    },
  },
  openGraph: {
    title: 'Is Corn a Fruit, Vegetable, or Grain? The Direct Answer',
    description: 'Corn is a fruit in botany, gets treated as a vegetable when picked fresh, and counts as a grain once it dries and gets milled. The real classification, nutrition, and how to use it.',
    type: 'article',
    url: 'https://www.miseemcasa.com.br/en/blog/o-que-e-milho',
    images: [
      {
        url: 'https://images.pexels.com/photos/21287734/pexels-photo-21287734.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630',
        width: 1200,
        height: 630,
        alt: 'Fresh yellow corn ears still wrapped in husk, close-up',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Is Corn a Fruit, Vegetable, or Grain? The Direct Answer',
    description: 'Corn is a fruit in botany, gets treated as a vegetable when picked fresh, and counts as a grain once it dries and gets milled. The real classification, nutrition, and how to use it.',
    images: ['https://images.pexels.com/photos/21287734/pexels-photo-21287734.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630'],
  },
}

export const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Is corn a fruit, vegetable, or grain?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'It depends who is asking. In botany, each kernel is a dry fruit called a caryopsis. In agriculture and nutrition labeling, corn counts as a grain, alongside wheat and rice. In the kitchen, fresh sweet corn gets treated as a vegetable, and it only becomes a pantry grain once it is dried and milled.',
      },
    },
    {
      '@type': 'Question',
      name: 'Is corn gluten-free?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. Corn is naturally gluten-free, same as rice and potatoes. The risk shows up in processed products that mix corn with wheat, or that get made on shared equipment with gluten-containing grains — check the label before assuming every corn product is safe for celiac disease.',
      },
    },
    {
      '@type': 'Question',
      name: 'Does corn make you gain weight?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'One ear of boiled sweet corn has under 100 calories — it is not an inherently calorie-dense food. The problem is what gets added: popcorn drowned in butter, or a big plate of fried cornmeal fritters. In a normal portion, corn fits a balanced diet fine, and its fiber even helps blunt blood sugar spikes.',
      },
    },
    {
      '@type': 'Question',
      name: 'Is corn a carb or a protein?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Mostly carbohydrate. It has a small but real amount of protein — about 3g per 100g in boiled sweet corn — but it is not a complete protein source. It does not replace beans, meat, or eggs for that job; it belongs on the plate as an energy side, not a protein one.',
      },
    },
    {
      '@type': 'Question',
      name: 'Is canned corn or fresh corn better?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'The base nutrition is similar, but canned corn usually carries a lot more sodium from the brine. Fresh corn on the cob keeps more intact fiber and no preservatives, but it only lasts a few days in the fridge. Neither one is wrong — it is a call about convenience and how much sodium fits your day.',
      },
    },
    {
      '@type': 'Question',
      name: 'Does cornmeal have more calories than fresh corn?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'By weight, yes: raw cornmeal runs around 370 calories per 100g, versus under 100 calories for boiled sweet corn, because drying concentrates everything into a smaller volume. But nobody eats 100g of raw cornmeal — the actual portion in cooked polenta or cornbread dilutes that gap a lot.',
      },
    },
  ],
}

export const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'Is Corn a Fruit, Vegetable, or Grain? The Direct Answer',
  description: 'Corn is a fruit in botany, gets treated as a vegetable when picked fresh, and counts as a grain once it dries and gets milled. The real classification, nutrition, and how to use it.',
  image: 'https://images.pexels.com/photos/21287734/pexels-photo-21287734.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630',
  datePublished: '2026-12-30',
  dateModified: '2026-12-30',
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
    '@id': 'https://www.miseemcasa.com.br/en/blog/o-que-e-milho',
  },
}

export const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.miseemcasa.com.br' },
    { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://www.miseemcasa.com.br/en/blog' },
    { '@type': 'ListItem', position: 3, name: 'Corn', item: 'https://www.miseemcasa.com.br/en/blog/o-que-e-milho' },
  ],
}

export default function CornEn() {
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
            <li className="breadcrumb-current" aria-current="page">Corn</li>
          </ol>
        </nav>

        <div className="blog-header reveal">
          <div className="blog-meta">
            <span className="blog-meta-author">Gus</span>
            <span className="blog-meta-sep">·</span>
            <time className="blog-date" dateTime="2026-12-30">Dec 30, 2026</time>
            <span className="blog-meta-sep">·</span>
            <span className="blog-read">7 min read</span>
            <span className="blog-meta-sep">·</span>
            <a href="/en/blog" className="blog-meta-link">Blog</a>
          </div>

          <h1 className="blog-h1">
            Fruit, Vegetable, or Grain: What Corn Actually Is
          </h1>
          <p className="blog-desc">
            You have probably eaten corn in four different forms in the same week — on the cob, out of a can, as popcorn, and baked into cornbread — without ever stopping to notice it was the same plant every time. The classification answer changes depending on who is asking, and none of the versions is wrong.
          </p>

          <div className="answer-box">
            <p>
              <strong>Corn</strong> is, in botany, a dry <strong>fruit</strong> called a caryopsis. In agriculture and on nutrition labels, it counts as a <strong>grain</strong>, right alongside wheat and rice.
              In the kitchen, fresh sweet corn works as a <strong>vegetable</strong> — and only turns into a pantry grain once it dries and gets milled.
            </p>
          </div>

          <img
            src="https://images.pexels.com/photos/21287734/pexels-photo-21287734.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630"
            alt="Fresh yellow corn ears still wrapped in husk, close-up"
            className="blog-hero-img"
            width="1200"
            height="630"
            loading="eager"
          />
          <p className="blog-img-credit">Photo: Simão Moreira / Pexels</p>
        </div>

        <article className="prose">

          <nav className="toc" aria-label="Article contents">
            <p className="toc-title">In this article</p>
            <ol className="toc-list">
              <li><a href="#what-is-it">What corn is</a></li>
              <li><a href="#fruit-veg-grain">Fruit, vegetable, or grain</a></li>
              <li><a href="#gluten">Is corn gluten-free</a></li>
              <li><a href="#nutrition">Corn nutrition facts</a></li>
              <li><a href="#weight-gain">Does it cause weight gain? Carb or protein</a></li>
              <li><a href="#canned-fresh">Canned corn vs. fresh corn</a></li>
              <li><a href="#how-to-use">How to use corn in the kitchen</a></li>
              <li><a href="#buying-storing">How to buy and store it</a></li>
              <li><a href="#faq">FAQ</a></li>
            </ol>
          </nav>

          {/* WHAT IS IT */}
          <h2 id="what-is-it">What corn is</h2>

          <p>
            Corn (<em>Zea mays</em>) is a grass-family plant domesticated roughly 9,000 years ago by Indigenous peoples in what is now Mexico, bred from a wild plant called teosinte. Today it is one of the three most widely grown grains on the planet, alongside wheat and rice.
          </p>
          <p>
            The ear you buy at the store is the plant&apos;s female flower structure. Each individual kernel, packed tight in rows around the cob, is technically a seed — and that seed is exactly the thing that changes category depending on who is doing the classifying.
          </p>
          <p>
            Corn shows up in nearly a dozen forms at any US grocery store: on the cob, canned, frozen, as cornmeal, grits, popcorn, and cornstarch. Most people never stop to notice they all come from the same plant.
          </p>

          {/* FRUIT, VEGETABLE, GRAIN */}
          <div className="h2-img-block">
            <img
              src="https://images.pexels.com/photos/37321079/pexels-photo-37321079.jpeg?auto=compress&cs=tinysrgb&w=760&h=380"
              alt="Colorful variety of fresh vegetables on display at an outdoor market stall"
              className="blog-inline-img"
              width="760"
              height="380"
              loading="lazy"
            />
            <p className="blog-img-credit">Photo: Muhamad Guruh Budi Hartono / Pexels</p>
          </div>

          <h2 id="fruit-veg-grain" className="img-above">Fruit, vegetable, or grain</h2>

          <p>
            The answer changes depending on which ruler you use. In botany, every kernel of corn is a dry fruit called a caryopsis — the hull (pericarp) is fused directly to the seed, with no fleshy pulp separating the two. That technically makes corn a fruit, the same way wheat and rice are.
          </p>
          <p>
            In agriculture and on a nutrition label, corn is treated as a grain. It belongs to the group of staple crops that, once dried and milled, become flour, cornmeal, and animal feed — this is the classification you will see in USDA data and crop reports.
          </p>
          <p>
            In the kitchen, the ruler changes again. Fresh sweet corn, picked while still soft and sugary, gets grouped with vegetables — alongside peas and green beans, which are also technically botanical fruits treated as produce on the plate. Dried, milled corn is what actually becomes a grain in the pantry.
          </p>
          <p>
            The direct answer: a fruit in botany, a vegetable when fresh, a grain when dried. All three are correct — they just depend on the context.
          </p>

          {/* GLUTEN */}
          <h2 id="gluten">Is corn gluten-free</h2>

          <p>
            Yes. Corn is naturally gluten-free, in the same bucket as rice and potatoes. The risk shows up in processed products that mix corn with wheat — some breakfast cereals and snacks do this — or that get made on shared lines with gluten-containing grains.
          </p>
          <p>
            If you cook for someone with celiac disease, check the label before assuming every corn product is automatically safe. The grain itself was never the problem.
          </p>

          {/* NUTRITION */}
          <div className="h2-img-block">
            <img
              src="https://images.pexels.com/photos/8963981/pexels-photo-8963981.jpeg?auto=compress&cs=tinysrgb&w=760&h=380"
              alt="Close-up bowl of multigrain cereal with milk"
              className="blog-inline-img"
              width="760"
              height="380"
              loading="lazy"
            />
            <p className="blog-img-credit">Photo: RDNE Stock project / Pexels</p>
          </div>

          <h2 id="nutrition" className="img-above">Corn nutrition facts</h2>

          <p>
            The kernel splits into three layers, each with a different nutritional job. The pericarp, the outer hull, holds most of the fiber. The endosperm, the biggest slice of the kernel, is mostly carbohydrate. The germ, the innermost part, carries the protein, vitamins, and minerals.
          </p>

          <table className="cost-table">
            <thead>
              <tr>
                <th>Form of corn (100g)</th>
                <th>Calories</th>
                <th>Standout</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Boiled sweet corn</td>
                <td>~98 kcal</td>
                <td>3.2g protein · 2.4g fat</td>
              </tr>
              <tr>
                <td>Raw cornmeal</td>
                <td>~370 kcal</td>
                <td>79.5g carbs · 3.9g fiber</td>
              </tr>
            </tbody>
          </table>

          <p>
            The kernel also carries B-vitamins (thiamine, niacin, folate), plus phosphorus, potassium, zinc, and vitamin E. The less-talked-about standouts are lutein and zeaxanthin — carotenoids that appear to help protect the retina against age-related macular degeneration.
          </p>

          {/* WEIGHT GAIN / CARB OR PROTEIN */}
          <h2 id="weight-gain">Does corn cause weight gain? Carb or protein</h2>

          <p>
            Corn is mostly carbohydrate. It carries a small but real amount of protein — about 3g per 100g in boiled sweet corn — but it is not a complete protein source. It does not replace beans, meat, or eggs for that job; it belongs on the plate as an energy side, not a protein one.
          </p>
          <p>
            Does it cause weight gain? Wrong question. The right one is how much you eat and what it comes with. One ear of boiled sweet corn runs under 100 calories. A plate of popcorn drenched in butter is an entirely different conversation.
          </p>
          <p>
            Anyone managing diabetes or watching the scale should control the portion, not cut the food entirely — corn&apos;s fiber helps blunt the blood sugar spike that pure starch would cause on its own.
          </p>

          {/* CANNED VS FRESH */}
          <h2 id="canned-fresh">Canned corn vs. fresh corn</h2>

          <p>
            The base nutrition is similar between the two. The real difference is sodium: canned corn usually carries a lot of salt from the brine, sometimes sugar too — worth checking the label if that matters to you.
          </p>
          <p>
            Fresh corn on the cob comes with more intact fiber and no preservatives, but it only lasts a few days in the fridge before losing its sweetness — the kernel&apos;s natural sugar converts to starch as time passes. In practice, neither choice is wrong. It comes down to convenience, prep time, and how much sodium fits your day.
          </p>

          {/* HOW TO USE */}
          <h2 id="how-to-use">How to use corn in the kitchen</h2>

          <p>
            The same plant turns into completely different things depending on how it gets processed. It is worth keeping more than one form in the pantry, since each one covers a different meal in your <a href="/en/funcionalidades/cardapio-semanal">weekly plan</a>.
          </p>

          <ul className="item-list">
            <li><strong>On the cob:</strong> boiled or grilled, plain or with butter and lime</li>
            <li><strong>Canned:</strong> salads, fried rice, a quick omelet</li>
            <li><strong>Grits or polenta:</strong> cornmeal cooked low and slow, savory or sweet</li>
            <li><strong>Cornbread:</strong> the same milled corn used in the Brazilian <a href="/en/blog/beneficios-do-cuscuz">steamed corn couscous</a>, baked instead of steamed</li>
            <li><strong>Masa/corn flour:</strong> the base for tortillas and tamales</li>
            <li><strong>Popcorn:</strong> the whole kernel popped, a whole-grain snack if you go easy on the butter</li>
            <li><strong>Cornstarch:</strong> extracted from the kernel, used to thicken sauces and fillings</li>
          </ul>

          {/* BUYING AND STORING */}
          <h2 id="buying-storing">How to buy and store corn</h2>

          <p>
            On the cob, look for green, tight husks with no dark spots, and kernels that feel firmly packed when you press lightly with your fingers. Dried-out or yellowing husks usually mean the corn is past its prime.
          </p>
          <p>
            Dry forms like cornmeal, grits, and masa belong in a sealed container in the <a href="/en/funcionalidades/despensa">pantry</a>, away from moisture. Opened cornmeal keeps for about 3-6 months at room temperature before losing freshness; in the freezer, it lasts much longer than that.
          </p>
          <p>
            Fresh corn on the cob is the most perishable form on this list: eat it within 2-3 days in the fridge, since sweetness drops fast as starch takes over the kernel&apos;s natural sugar.
          </p>

          {/* FAQ */}
          <h2 id="faq">Frequently asked questions about corn</h2>
          <ul className="faq-list">
            <li className="faq-item">
              <p className="faq-q">Is corn a fruit, vegetable, or grain?</p>
              <p className="faq-a">
                It depends who is asking. In botany, each kernel is a dry fruit called a caryopsis. In agriculture and on nutrition labels, corn counts as a grain, alongside wheat and rice. In the kitchen, fresh sweet corn gets treated as a vegetable, and it only becomes a pantry grain once dried and milled.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Is corn gluten-free?</p>
              <p className="faq-a">
                Yes. Corn is naturally gluten-free, same as rice and potatoes. The risk shows up in processed products that mix corn with wheat, or that get made on shared equipment with gluten-containing grains — check the label to be sure.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Does corn make you gain weight?</p>
              <p className="faq-a">
                One ear of boiled sweet corn has under 100 calories — it is not inherently calorie-dense. The problem is what gets added: popcorn drowned in butter, or a big plate of fried cornmeal fritters. In a normal portion, corn fits a balanced diet fine.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Is corn a carb or a protein?</p>
              <p className="faq-a">
                Mostly carbohydrate. It has a small but real amount of protein — about 3g per 100g in boiled sweet corn — but it is not a complete protein source. It does not replace beans, meat, or eggs when protein is the goal.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Is canned corn or fresh corn better?</p>
              <p className="faq-a">
                The base nutrition is similar, but canned corn usually carries a lot more sodium from the brine. Fresh corn keeps more intact fiber and no preservatives, but it only lasts a few days in the fridge. Neither is wrong — it is a convenience call.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Does cornmeal have more calories than fresh corn?</p>
              <p className="faq-a">
                By weight, yes: raw cornmeal runs around 370 calories per 100g, versus under 100 calories for boiled sweet corn, since drying concentrates everything into less volume. But nobody eats 100g of raw cornmeal — the real portion in cooked cornbread dilutes that gap a lot.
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
            <h2>Cornmeal in the pantry. Corn in the fridge. The list knows which is which.</h2>
            <p>
              With Mise, you know what is in your <a href="/en/funcionalidades/despensa">pantry</a> before you head to the store — and build your{' '}
              <a href="/en/funcionalidades/lista-de-compras">shopping list</a> without buying another can of corn you already had.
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
