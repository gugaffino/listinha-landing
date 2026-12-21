import RevealObserver from '../../../../components/RevealObserver'
import { BrandIcon } from '../../../../components/Icon'
import SiteNav from '../../../../components/SiteNav'

export const metadata = {
  title: 'Ravioli 101: What It Is, Fillings, and How to Cook It',
  description: 'Ravioli is Italian stuffed pasta sealed into squares or rounds. See how it differs from gnocchi and tortellini, the best fillings, and how to cook it well.',
  alternates: {
    canonical: 'https://www.miseemcasa.com.br/en/blog/o-que-e-ravioli',
    languages: {
      pt: 'https://www.miseemcasa.com.br/pt/blog/o-que-e-ravioli',
      en: 'https://www.miseemcasa.com.br/en/blog/o-que-e-ravioli',
      es: 'https://www.miseemcasa.com.br/es/blog/o-que-e-ravioli',
      'x-default': 'https://www.miseemcasa.com.br/pt/blog/o-que-e-ravioli',
    },
  },
  openGraph: {
    title: 'Ravioli 101: What It Is, Fillings, and How to Cook It',
    description: 'Ravioli is Italian stuffed pasta sealed into squares or rounds. See how it differs from gnocchi and tortellini, the best fillings, and how to cook it well.',
    type: 'article',
    url: 'https://www.miseemcasa.com.br/en/blog/o-que-e-ravioli',
    images: [
      {
        url: 'https://images.pexels.com/photos/7489007/pexels-photo-7489007.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630',
        width: 1200,
        height: 630,
        alt: 'Eggs, flour, and a rolling pin on a wooden table — ingredients for fresh ravioli dough',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Ravioli 101: What It Is, Fillings, and How to Cook It',
    description: 'Ravioli is Italian stuffed pasta sealed into squares or rounds. See how it differs from gnocchi and tortellini, the best fillings, and how to cook it well.',
    images: ['https://images.pexels.com/photos/7489007/pexels-photo-7489007.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630'],
  },
}

export const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Is ravioli the same thing as gnocchi?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'No. Ravioli is flour-and-egg dough, stuffed and sealed, boiled in water. Gnocchi has no filling at all — it is potato (or pumpkin, or ricotta) mixed with flour and shaped into small dumplings. They share a pot of boiling water, not a technique.',
      },
    },
    {
      '@type': 'Question',
      name: 'What is the difference between ravioli and tortellini?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'The filling is similar, but the shape and origin differ. Ravioli is square or round and flat. Tortellini is a small ring, folded and wrapped around a finger, originally from Bologna and Modena, traditionally served in broth rather than sauce.',
      },
    },
    {
      '@type': 'Question',
      name: 'Should I buy fresh or frozen ravioli?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Fresh has thinner, softer dough, but only lasts 2-3 days in the fridge. Frozen lasts months and cooks straight from the freezer, no thawing needed — the dough is slightly thicker to survive freezing. For everyday cooking, frozen works fine. For a special dinner, fresh is worth the extra step.',
      },
    },
    {
      '@type': 'Question',
      name: 'How long does ravioli take to cook?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Fresh ravioli cooks in 3-4 minutes and floats to the surface when done. Frozen takes 6-9 minutes straight from the freezer, no thawing. Exact timing varies by brand and dough thickness, so check the package as a guide.',
      },
    },
    {
      '@type': 'Question',
      name: 'What sauce goes with ravioli?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'It depends on the filling. Cheese or pumpkin ravioli pairs with brown butter and sage, which stays light. Meat ravioli can handle tomato sauce or ragu. The rule: a delicate filling wants a light sauce, a heavy filling can take a heavier one.',
      },
    },
    {
      '@type': 'Question',
      name: 'Can you freeze homemade ravioli?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. Lay the raw ravioli flat on a floured tray, not touching each other, and freeze for 1-2 hours before bagging them. That step keeps them from fusing into one solid block. Cook straight from frozen, no thawing required.',
      },
    },
    {
      '@type': 'Question',
      name: 'Does ravioli contain gluten?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Traditional ravioli does, since the dough is wheat flour and egg. Gluten-free versions exist using rice flour, corn flour, or a dedicated gluten-free blend — the texture turns out a bit more delicate, but the filling stays the same.',
      },
    },
  ],
}

export const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'Ravioli 101: What It Is, Fillings, and How to Cook It',
  description: 'Ravioli is Italian stuffed pasta sealed into squares or rounds. See how it differs from gnocchi and tortellini, the best fillings, and how to cook it well.',
  image: 'https://images.pexels.com/photos/7489007/pexels-photo-7489007.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630',
  datePublished: '2026-12-21',
  dateModified: '2026-12-21',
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
    '@id': 'https://www.miseemcasa.com.br/en/blog/o-que-e-ravioli',
  },
}

export const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.miseemcasa.com.br' },
    { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://www.miseemcasa.com.br/en/blog' },
    { '@type': 'ListItem', position: 3, name: 'What Is Ravioli', item: 'https://www.miseemcasa.com.br/en/blog/o-que-e-ravioli' },
  ],
}

export default function RavioliEn() {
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
            <li className="breadcrumb-current" aria-current="page">What Is Ravioli</li>
          </ol>
        </nav>

        <div className="blog-header reveal">
          <div className="blog-meta">
            <span className="blog-meta-author">Gus</span>
            <span className="blog-meta-sep">·</span>
            <time className="blog-date" dateTime="2026-12-21">Dec 21, 2026</time>
            <span className="blog-meta-sep">·</span>
            <span className="blog-read">7 min read</span>
            <span className="blog-meta-sep">·</span>
            <a href="/en/blog" className="blog-meta-link">Blog</a>
          </div>

          <h1 className="blog-h1">
            Ravioli Is Not Gnocchi and It Is Not Tortellini
          </h1>
          <p className="blog-desc">
            Anyone calls any stuffed little pasta square "ravioli." It usually is not. Here is the real difference between ravioli, gnocchi, and tortellini, the fillings that actually work, and how to cook it without turning dinner into a bowl of burst pasta soup.
          </p>

          <div className="answer-box">
            <p>
              <strong>Ravioli</strong> is fresh Italian pasta made from flour and egg, stuffed and sealed into a square or round shape, boiled in water, and served with sauce.
              The dough is the envelope; the filling is the whole point — cheese, meat, pumpkin, or greens, depending on the region of Italy.
              Do not confuse it with gnocchi, which has no filling, or tortellini, which is smaller and ring-shaped.
            </p>
          </div>

          <img
            src="https://images.pexels.com/photos/7489007/pexels-photo-7489007.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630"
            alt="Eggs, flour, and a rolling pin on a wooden table — ingredients for fresh ravioli dough"
            className="blog-hero-img"
            width="1200"
            height="630"
            loading="eager"
          />
          <p className="blog-img-credit">Photo: Gustavo Fring / Pexels</p>
        </div>

        <article className="prose">

          <nav className="toc" aria-label="Article contents">
            <p className="toc-title">In this article</p>
            <ol className="toc-list">
              <li><a href="#what-is-it">What ravioli is</a></li>
              <li><a href="#difference">Ravioli vs. gnocchi vs. tortellini</a></li>
              <li><a href="#fillings">Fillings: what actually goes inside</a></li>
              <li><a href="#fresh-frozen">Fresh, dried, or frozen: which to pick</a></li>
              <li><a href="#how-to-cook">How to cook ravioli without tearing it</a></li>
              <li><a href="#sauce">Sauce: what actually pairs with ravioli</a></li>
              <li><a href="#buying-storing">How to buy and store it</a></li>
              <li><a href="#faq">FAQ</a></li>
            </ol>
          </nav>

          {/* WHAT IS IT */}
          <div className="h2-img-block">
            <img
              src="https://images.pexels.com/photos/37332211/pexels-photo-37332211.jpeg?auto=compress&cs=tinysrgb&w=760&h=380"
              alt="Hands mixing eggs and flour in a bowl to make fresh pasta dough"
              className="blog-inline-img"
              width="760"
              height="380"
              loading="lazy"
            />
            <p className="blog-img-credit">Photo: Gu Ko / Pexels</p>
          </div>

          <h2 id="what-is-it" className="img-above">What ravioli is</h2>

          <p>
            Ravioli is fresh Italian pasta, made from flour and egg, stuffed and sealed into a square — sometimes round, depending on the cutter used. The crimped edge you see on most packages is not decoration. It seals better and keeps the filling from escaping while it boils.
          </p>
          <p>
            Where the name comes from is debated. One theory ties "raviolo" to "rava," turnip in the Genoese dialect — not because turnip was ever the filling, but because the word became slang for "small wrapped thing" in parts of Italy. The dish itself is older than any certainty about its etymology.
          </p>
          <p>
            The dough is different from the dried pasta in a box. Boxed spaghetti and penne are usually just semolina and water. Ravioli dough includes egg, which makes it softer, more elastic, and strong enough to roll out thin without tearing — exactly what you need to wrap a filling.
          </p>
          <p>
            Stuffed dough is not an Italian invention alone. Polish pierogi, Japanese gyoza, Chinese jiaozi, and Russian pelmeni follow the same logic: thin dough wrapped around a filling, then boiled or pan-fried. Different cultures landed on the same answer to a similar problem — how to make a filling stretch further and last longer.
          </p>

          {/* DIFFERENCE */}
          <h2 id="difference">Ravioli vs. gnocchi vs. tortellini</h2>

          <p>
            All three show up on the same Italian menu, which is exactly why the names get mixed up. They are different families of pasta, with their own origin and technique.
          </p>
          <p>
            <strong>Gnocchi has no filling.</strong> It is mashed cooked potato, or pumpkin, or ricotta, mixed with flour and shaped into small ovals — usually with that signature fork mark. There is no traditional "stuffed gnocchi." If it has filling inside, it is a different pasta entirely.
          </p>
          <p>
            <strong>Tortellini is smaller and ring-shaped, folded around a finger.</strong> It comes from Bologna and Modena, traditionally filled with meat — prosciutto, mortadella, parmesan — and classically served in broth, not sauce. The shape is said to resemble a belly button, and there is a local legend about exactly that.
          </p>
          <p>
            <strong>Ravioli is the broader umbrella term.</strong> Square or round, flat, with sealed edges and a filling that varies by region — cheese and spinach in the north, pumpkin around Mantua. If the stuffed pasta in front of you is not a small ring and not an unstuffed dumpling, it is probably ravioli.
          </p>

          {/* FILLINGS */}
          <div className="h2-img-block">
            <img
              src="https://images.pexels.com/photos/34278817/pexels-photo-34278817.jpeg?auto=compress&cs=tinysrgb&w=760&h=380"
              alt="A board with a variety of fresh cheeses, the kind used to fill stuffed pasta"
              className="blog-inline-img"
              width="760"
              height="380"
              loading="lazy"
            />
            <p className="blog-img-credit">Photo: Justin Agyarko / Pexels</p>
          </div>

          <h2 id="fillings" className="img-above">Fillings: what actually goes inside</h2>

          <p>
            The filling is the reason the dough exists, not an afterthought. Four classics cover almost everything you will find ready-made or want to try at home.
          </p>
          <p>
            <strong>Ricotta and spinach.</strong> The most common option at the store and the safest pick if you do not know what you will like. Light, lightly salted, pairs well with brown butter and sage or a simple tomato sauce.
          </p>
          <p>
            <strong>Meat.</strong> Ground beef sautéed with onion and parmesan, sometimes with a touch of nutmeg. It can handle a heavier sauce — tomato, ragu, or a full bolognese if you have time.
          </p>
          <p>
            <strong>Pumpkin.</strong> Most associated with the traditional recipe from Mantua, in northern Italy. Sweet and earthy, it is paired on purpose with melted butter and a few sage leaves — the contrast is the whole point.
          </p>
          <p>
            <strong>Cheese and ham, or a four-cheese blend.</strong> A richer, saltier version. It works well with a light white sauce or just butter, since the filling already carries plenty of flavor on its own.
          </p>

          {/* FRESH, DRIED, FROZEN */}
          <h2 id="fresh-frozen">Fresh, dried, or frozen: which to pick</h2>

          <p>
            Grocery stores usually stock three versions, and each one solves a different situation.
          </p>
          <p>
            <strong>Fresh</strong> sits in the refrigerated section, with thinner, softer dough. It lasts 2-3 days in the fridge once opened and cooks in 3-4 minutes. Pick it when you will use it within two days and want the most delicate texture.
          </p>
          <p>
            <strong>Frozen</strong> has slightly thicker dough, built to survive freezing without tearing. It lasts months in the freezer and cooks straight from frozen, in 6-9 minutes. It is the everyday option: there is always a bag ready for when the{' '}
            <a href="/en/funcionalidades/cardapio-semanal">week gets tight</a> and dinner needs to happen fast.
          </p>
          <p>
            <strong>Dried</strong> shelf-stable pasta (the kind of boxed tortellini you see at room temperature) exists but is less common for ravioli specifically. It lasts months without refrigeration, but the texture turns firmer — nowhere close to fresh.
          </p>

          {/* HOW TO COOK */}
          <h2 id="how-to-cook">How to cook ravioli without tearing it</h2>

          <p>
            Ravioli is not regular noodles, and treating it like one is the most common first-timer mistake.
          </p>
          <p>
            <strong>Salted water, gentle boil, not a rolling boil.</strong> An aggressive boil knocks ravioli against the pot and against itself, and stuffed dough does not take that repeated impact as well as a smooth strand of spaghetti. Lower the heat to keep a moderate simmer.
          </p>
          <p>
            <strong>Do not overcrowd the pot.</strong> Ravioli needs room to float freely. Cook it in batches if your pot is small — crammed together, pieces stick and the ones underneath cook longer than the ones on top.
          </p>
          <p>
            <strong>Done means floating.</strong> Fresh rises to the surface in 3-4 minutes. Frozen, straight from the freezer, takes 6-9 minutes. If you are unsure, pull one out and cut it in half — the dough should be soft all the way through, with no raw core.
          </p>
          <p>
            <strong>Drain carefully.</strong> Use a slotted spoon instead of dumping everything into a colander. Dumping it breaks the sealed edge, and the filling goes straight into the sink water — a sad end for a filling you spent time making.
          </p>

          {/* SAUCE */}
          <h2 id="sauce">Sauce: what actually pairs with ravioli</h2>

          <p>
            The rule is simple: a delicate filling wants a light sauce, a heavy filling can carry a heavy one. Flipping that rule is the fastest way to waste a good filling.
          </p>
          <p>
            <strong>Brown butter and sage</strong> is the classic match for ricotta, spinach, and pumpkin. Melt butter until it turns lightly golden, drop in sage leaves, and spoon it over — do not drown it.
          </p>
          <p>
            <strong>Tomato sauce or ragu</strong> works with meat filling, which has enough body to hold up under something heavier.
          </p>
          <p>
            <strong>Cream or a light white sauce</strong> suits cheese-and-ham filling, since it does not fight the salt the filling already brings.
          </p>

          {/* BUYING AND STORING */}
          <h2 id="buying-storing">How to buy and store ravioli</h2>

          <p>
            Store-bought ravioli lives in the fresh pasta case or the freezer aisle at most grocery stores. Typical price: around $5-8 for a 9-10oz package, varying by filling and brand — cheese-and-ham versions tend to cost more than ricotta and spinach.
          </p>
          <p>
            Fresh pasta stays in its original packaging or a sealed container, used within 2-3 days. Frozen stays in the freezer until the printed date and should never be thawed before cooking — thawed dough goes soft and sticks to itself.
          </p>
          <p>
            Making it at home: lay the raw ravioli flat on a floured tray, not touching each other, and freeze for 1-2 hours before bagging it all together. That step stops the batch from fusing into one solid block. In the{' '}
            <a href="/en/funcionalidades/despensa">pantry</a>, keep a mental note of when you bought it — stuffed pasta is not something to forget at the back of the freezer for six months.
          </p>
          <p>
            If ricotta shows up often in your kitchen, it is worth reading about{' '}
            <a href="/en/blog/o-que-e-ricota">what ricotta actually is</a> — one of the most common ravioli fillings and one of the easiest to pick wrong at the store. And if you like keeping track of combinations that worked, a{' '}
            <a href="/en/blog/caderno-de-receitas">recipe notebook</a> stops that perfect sage butter sauce from turning into a vague memory from last month.
          </p>

          {/* FAQ */}
          <h2 id="faq">Frequently asked questions about ravioli</h2>
          <ul className="faq-list">
            <li className="faq-item">
              <p className="faq-q">Is ravioli the same thing as gnocchi?</p>
              <p className="faq-a">
                No. Ravioli is stuffed, sealed dough boiled in water. Gnocchi has no filling — it is potato (or pumpkin, or ricotta) shaped into small dumplings. They share a pot, not a technique.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">What is the difference between ravioli and tortellini?</p>
              <p className="faq-a">
                The filling is similar, but the shape differs. Ravioli is square or round and flat. Tortellini is a small ring folded around a finger, from Bologna and Modena, traditionally served in broth.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Should I buy fresh or frozen ravioli?</p>
              <p className="faq-a">
                Fresh is softer but lasts just 2-3 days in the fridge. Frozen lasts months and cooks straight from frozen, no thawing needed. For everyday cooking, frozen works fine. For a special dinner, fresh is worth it.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">How long does ravioli take to cook?</p>
              <p className="faq-a">
                Fresh cooks in 3-4 minutes and floats when done. Frozen takes 6-9 minutes straight from the freezer. Check the package, since timing varies by brand and dough thickness.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">What sauce goes with ravioli?</p>
              <p className="faq-a">
                It depends on the filling. Cheese or pumpkin pairs with brown butter and sage. Meat can handle tomato sauce or ragu. Light filling wants a light sauce; heavy filling can take a heavier one.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Can you freeze homemade ravioli?</p>
              <p className="faq-a">
                Yes. Lay it raw on a floured tray, not touching, and freeze for 1-2 hours before bagging. That keeps it from fusing into one block. Cook it straight from frozen.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Does ravioli contain gluten?</p>
              <p className="faq-a">
                Traditional ravioli does, since the dough is wheat flour and egg. Gluten-free versions exist with rice or corn flour — the texture is a bit more delicate, but the filling stays the same.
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
            <h2>Frozen ravioli in the pantry. Sauce already decided. List ready.</h2>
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
