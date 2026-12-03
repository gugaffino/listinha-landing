import RevealObserver from '../../../../components/RevealObserver'
import { BrandIcon } from '../../../../components/Icon'
import SiteNav from '../../../../components/SiteNav'

export const metadata = {
  title: 'Crema de leche: en qué se diferencia de la media crema',
  description: 'La crema para batir tiene más grasa que la media crema y no necesita espesante. Conoce la diferencia real, cómo hacerla en casa y usarla en la cocina.',
  alternates: {
    canonical: 'https://www.miseemcasa.com.br/es/blog/o-que-e-nata',
    languages: {
      pt: 'https://www.miseemcasa.com.br/pt/blog/o-que-e-nata',
      en: 'https://www.miseemcasa.com.br/en/blog/o-que-e-nata',
      es: 'https://www.miseemcasa.com.br/es/blog/o-que-e-nata',
      'x-default': 'https://www.miseemcasa.com.br/pt/blog/o-que-e-nata',
    },
  },
  openGraph: {
    title: 'Crema de leche: en qué se diferencia de la media crema',
    description: 'La crema para batir tiene más grasa que la media crema y no necesita espesante. Conoce la diferencia real, cómo hacerla en casa y usarla en la cocina.',
    type: 'article',
    url: 'https://www.miseemcasa.com.br/es/blog/o-que-e-nata',
    images: [
      {
        url: 'https://images.pexels.com/photos/37377279/pexels-photo-37377279.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630',
        width: 1200,
        height: 630,
        alt: 'Mesa de madera con pan, queso, leche y huevos — ingredientes lácteos usados en la cocina de casa',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Crema de leche: en qué se diferencia de la media crema',
    description: 'La crema para batir tiene más grasa que la media crema y no necesita espesante. Conoce la diferencia real, cómo hacerla en casa y usarla en la cocina.',
    images: ['https://images.pexels.com/photos/37377279/pexels-photo-37377279.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630'],
  },
}

export const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: '¿La crema de leche es lo mismo que la crema para batir?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: '"Crema de leche" es el nombre general, y "crema para batir" es la versión con más grasa dentro de esa familia, casi siempre por encima del 30-35%. La media crema o crema para cocinar, en cambio, tiene menos grasa (18-30%) y lleva espesante, así que no monta bien. El porcentaje en la etiqueta importa más que el nombre del empaque.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Puedo sustituir la crema para batir por media crema en una receta?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Depende de la receta. Para crema batida o mantequilla casera, no funciona bien: la media crema tiene poca grasa y no sube en picos firmes. Para salsas y sopas que no necesitan batirse, sirve como sustituto más económico, aunque se corta con más facilidad cerca de algo ácido o con hervor fuerte.',
      },
    },
    {
      '@type': 'Question',
      name: '¿"Crema de leche" y "nata" son lo mismo?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Sí, es el mismo producto con nombres distintos según el país. En España, "nata" es el término más común para la crema que se bate. En buena parte de Latinoamérica se usa "crema de leche" o "crema para batir" para ese mismo producto. Si una receta española pide "nata para montar", es la crema para batir que se encuentra en la sección de lácteos del supermercado.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Cómo hacer crema de leche en casa?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Necesitas leche pasteurizada y no homogeneizada (revisa la etiqueta). No uses leche cruda: puede tener bacterias peligrosas. Déjala en el refrigerador, sin moverla, entre 24 y 48 horas en un recipiente ancho. La grasa sube y forma una capa espesa en la superficie, que retiras con una cuchara. La leche de cartón de larga vida no funciona: ya está homogeneizada y no se separa.',
      },
    },
    {
      '@type': 'Question',
      name: '¿La crema para batir monta sin gelatina ni estabilizante?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Sí, esa es su principal ventaja. El alto contenido de grasa sostiene la estructura por sí solo, sin necesidad de gelatina ni estabilizante industrial. El truco está en batir todo bien frío —la crema, el tazón y las varillas— y detenerse en el punto de picos firmes, antes de que se convierta en mantequilla.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Se puede congelar la crema de leche?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'No es lo ideal. El congelamiento separa la grasa de la parte acuosa, y al descongelarse la textura queda granulada, parecida a mantequilla derretida mezclada con agua. Todavía sirve en una salsa bien cocida, pero no monta ni vuelve a quedar lisa. Lo mejor es comprar solo la cantidad que vas a usar en pocos días.',
      },
    },
  ],
}

export const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'Crema de leche: en qué se diferencia de la media crema',
  description: 'La crema para batir tiene más grasa que la media crema y no necesita espesante. Conoce la diferencia real, cómo hacerla en casa y usarla en la cocina.',
  image: 'https://images.pexels.com/photos/37377279/pexels-photo-37377279.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630',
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
    '@id': 'https://www.miseemcasa.com.br/es/blog/o-que-e-nata',
  },
}

export const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.miseemcasa.com.br' },
    { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://www.miseemcasa.com.br/es/blog' },
    { '@type': 'ListItem', position: 3, name: 'Crema de leche', item: 'https://www.miseemcasa.com.br/es/blog/o-que-e-nata' },
  ],
}

export default function CremaDeLecheEs() {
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

      <a href="#main-content" className="skip-link">Saltar al contenido</a>

      <SiteNav />

      <main id="main-content" className="blog-page">

        <nav className="breadcrumb" aria-label="Estás aquí">
          <ol className="breadcrumb-nav">
            <li><a href="/">Home</a></li>
            <li aria-hidden="true" className="breadcrumb-sep">/</li>
            <li><a href="/es/blog">Blog</a></li>
            <li aria-hidden="true" className="breadcrumb-sep">/</li>
            <li className="breadcrumb-current" aria-current="page">Crema de leche</li>
          </ol>
        </nav>

        <div className="blog-header reveal">
          <div className="blog-meta">
            <span className="blog-meta-author">Gus</span>
            <span className="blog-meta-sep">·</span>
            <time className="blog-date" dateTime="__DATE_ISO__">__DATE_ES__</time>
            <span className="blog-meta-sep">·</span>
            <span className="blog-read">7 min de lectura</span>
            <span className="blog-meta-sep">·</span>
            <a href="/es/blog" className="blog-meta-link">Blog</a>
          </div>

          <h1 className="blog-h1">
            Crema de leche: la grasa de la leche que se bate sin complicarte
          </h1>
          <p className="blog-desc">
            Capa espesa que se forma en la leche y que desaparece rápido del refrigerador apenas la abres. Todo el mundo ha agarrado el empaque equivocado a mitad de una receta y ha visto la salsa cortarse en el peor momento. Aquí está la diferencia real entre la crema para batir, la media crema y la crema para cocinar, y cuándo usar cada una.
          </p>

          <div className="answer-box">
            <p>
              <strong>La crema de leche para batir</strong> es la versión más grasa de este lácteo, por lo general entre 30% y 40% de grasa, obtenida de la capa que sube a la superficie de la leche no homogeneizada o separada por centrifugación industrial.
              Tiene más grasa que la <strong>media crema</strong> o la crema para cocinar (18-30%, con espesante).
              Por eso monta en picos firmes sin gelatina, aunque no debe hervirse sin cuidado.
            </p>
          </div>

          <img
            src="https://images.pexels.com/photos/37377279/pexels-photo-37377279.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630"
            alt="Mesa de madera con pan, queso, leche y huevos — ingredientes lácteos usados en la cocina de casa"
            className="blog-hero-img"
            width="1200"
            height="630"
            loading="eager"
          />
          <p className="blog-img-credit">Foto: Matvei / Pexels</p>
        </div>

        <article className="prose">

          <nav className="toc" aria-label="Índice del artículo">
            <p className="toc-title">En este artículo</p>
            <ol className="toc-list">
              <li><a href="#que-es">Qué es la crema de leche</a></li>
              <li><a href="#diferencia">Crema para batir, media crema o para cocinar: la diferencia</a></li>
              <li><a href="#en-casa">Cómo hacer crema de leche en casa</a></li>
              <li><a href="#como-usar">Cómo usarla en la cocina</a></li>
              <li><a href="#comprar-guardar">Cómo comprarla y guardarla</a></li>
              <li><a href="#faq">Preguntas frecuentes</a></li>
            </ol>
          </nav>

          {/* QUÉ ES */}
          <h2 id="que-es">Qué es la crema de leche</h2>

          <p>
            La crema de leche es la capa de grasa que se separa de la leche no homogeneizada cuando se deja reposar sin moverla. En la leche no homogeneizada, los glóbulos de grasa son más ligeros que el resto del líquido y suben solos a la superficie. En la industria, el proceso se acelera con centrifugación, pero el principio físico es el mismo.
          </p>
          <p>
            En la práctica, eso da una crema espesa, de color blanco a amarillo pálido, con un contenido de grasa que para la versión de batir suele estar entre 30% y 40%. Una vez separada, se pasteuriza para que dure más en el refrigerador.
          </p>
          <p>
            Quien ha comprado leche directo de un productor conoce la escena: la capa gruesa que queda arriba del envase en el refrigerador es justamente esa crema, y retirarla con una cuchara antes de mover el resto ya es casi un ritual familiar en algunas casas.
          </p>
          <p>
            En el supermercado aparece bajo nombres como "crema para batir" o "crema espesa", en envases pequeños dentro de la sección refrigerada de lácteos —junto a la leche y el yogur, nunca en el pasillo de productos de larga vida.
          </p>

          {/* DIFERENCIA */}
          <h2 id="diferencia">Crema para batir, media crema o para cocinar: la diferencia</h2>

          <p>
            Las recetas en internet mezclan estos nombres sin cuidado, y la confusión ya arruinó más de una salsa. La diferencia real está en el porcentaje de grasa y en cómo se conserva cada una, no solo en el nombre del empaque.
          </p>
          <ul className="item-list">
            <li><strong>Media crema o crema para cocinar</strong> — pasteurizada, 18-30% de grasa, con espesante. No aguanta hervor fuerte y se corta con facilidad cerca de algo ácido, como el tomate.</li>
            <li><strong>Crema para batir (crema de leche entera)</strong> — pasteurizada, 30-40% de grasa, sin espesante. Monta en picos firmes sin estabilizante y aguanta bien en salsas cocidas.</li>
            <li><strong>Crema espesa o "doble crema"</strong> — pasteurizada, 48% de grasa o más. La más rica de las tres, monta más rápido y firme, pero se convierte en mantequilla más rápido si se bate de más.</li>
          </ul>
          <p>
            En la práctica de cocina: para una salsa rápida o para darle cuerpo a una sopa, la media crema resuelve y sale más económica. Para crema batida, ganache o un postre que necesita estructura real, la crema para batir da mejor resultado —y la crema espesa le gana en firmeza por tener más grasa. La misma confusión aparece con otro lácteo versátil, el <a href="/es/blog/o-que-e-cream-cheese">queso crema</a>: el nombre parece simple, pero agarrar la versión equivocada cambia el resultado del plato.
          </p>

          {/* EN CASA */}
          <h2 id="en-casa">Cómo hacer crema de leche en casa</h2>

          <p>
            Hacer crema de leche en casa necesita un ingrediente específico: leche pasteurizada y no homogeneizada (revisa la etiqueta). No uses leche cruda, que puede tener bacterias peligrosas. La leche de cartón de larga vida no sirve —ya pasó por un proceso industrial de homogeneización que rompe los glóbulos de grasa y evita la separación.
          </p>
          <p>
            Con la leche correcta, el proceso es simple: ponla en un recipiente de boca ancha y déjala en el refrigerador, sin moverla, entre 24 y 48 horas. La grasa sube y forma una capa espesa en la superficie, que retiras con una cuchara y guardas en un envase cerrado. Parece un truco de magia la primera vez, pero es solo física —la grasa es más ligera que el líquido de abajo.
          </p>
          <p>
            El rendimiento es bajo: un litro de esa leche suele dar apenas unas cucharadas de crema, no un envase lleno. Por eso quien lo hace con regularidad suele comprar esa leche en mayor cantidad, solo para este fin.
          </p>

          {/* CÓMO USAR */}
          <div className="h2-img-block">
            <img
              src="https://images.pexels.com/photos/36731470/pexels-photo-36731470.jpeg?auto=compress&cs=tinysrgb&w=760&h=380"
              alt="Madre e hija preparando masa de repostería en una cocina casera — uso de lácteos en recetas de todos los días"
              className="blog-inline-img"
              width="760"
              height="380"
              loading="lazy"
            />
            <p className="blog-img-credit">Foto: Vitaly Gariev / Pexels</p>
          </div>

          <h2 id="como-usar" className="img-above">Cómo usarla en la cocina</h2>

          <p>
            La crema para batir entra en recetas donde el resultado depende de la grasa y la estructura, no en cualquier plato que solo pida "un poco de crema".
          </p>
          <p>
            <strong>Crema batida.</strong> Bate la crema bien fría —ella, el tazón y las varillas— hasta formar picos firmes. El alto contenido de grasa sostiene la estructura solo, sin gelatina ni estabilizante. Detente en el punto justo: batir de más la convierte en mantequilla.
          </p>
          <p>
            <strong>Salsas cremosas.</strong> Las pastas, los risottos y las carnes en salsa blanca ganan cuerpo con crema agregada fuera del fuego, o a fuego bajo, para que no se corte. Funciona mejor si se añade al final, no si se hierve junto con todo lo demás.
          </p>
          <p>
            <strong>Sopas.</strong> Un chorrito de crema justo antes de servir deja la sopa más aterciopelada sin necesidad de harina para espesar.
          </p>
          <p>
            <strong>Postres.</strong> Los pasteles fríos, mousses y postres en capas usan crema batida como base o cobertura. Es el mismo principio de la crema batida simple, aplicado a una receta más elaborada.
          </p>
          <p>
            <strong>Café.</strong> Un chorrito de crema en el café negro fuerte es una costumbre antigua en zonas lecheras, más común cerca del campo que en un departamento de ciudad, pero todavía viva.
          </p>
          <p>
            Como no dura tanto como la media crema, incluir un plato con crema para batir en el <a href="/es/funcionalidades/cardapio-semanal">menú semanal</a> requiere planear bien: entra en la lista de compras cerca del día en que se va a usar, no al inicio de la semana.
          </p>

          {/* COMPRAR Y GUARDAR */}
          <div className="h2-img-block">
            <img
              src="https://images.pexels.com/photos/7451957/pexels-photo-7451957.jpeg?auto=compress&cs=tinysrgb&w=760&h=380"
              alt="Estante de lácteos con envases de leche en un supermercado"
              className="blog-inline-img"
              width="760"
              height="380"
              loading="lazy"
            />
            <p className="blog-img-credit">Foto: Nothing Ahead / Pexels</p>
          </div>

          <h2 id="comprar-guardar" className="img-above">Cómo comprarla y guardarla</h2>

          <p>
            La crema para batir está en la sección refrigerada de lácteos de casi cualquier supermercado, junto a la leche y el yogur —nunca en el pasillo de productos de larga vida. Suele venir en envases de 200-250g, con un precio que varía bastante según el país y la marca.
          </p>
          <p>
            Una vez abierta, consúmela en 3-5 días, bien cerrada en el refrigerador. No la congeles: el congelamiento separa la grasa del agua, y al descongelarse la textura queda granulada, parecida a mantequilla derretida mezclada con agua. Todavía sirve en una salsa bien cocida, pero no monta ni queda lisa de nuevo.
          </p>
          <p>
            A diferencia de una especia seca, la crema para batir no es un producto de <a href="/es/funcionalidades/despensa">despensa</a> —es un producto de refrigerador con fecha corta, y debe entrar en la lista de compras pensando en el día en que se va a usar, no como parte de una compra mensual.
          </p>
          <p>
            Agarrar el envase equivocado ya ha arruinado más salsas que la falta de técnica en la cocina. Esta, al menos, tiene solución: saber qué envase elegir antes de salir de casa.
          </p>

          {/* FAQ */}
          <h2 id="faq">Preguntas frecuentes sobre la crema de leche</h2>
          <ul className="faq-list">
            <li className="faq-item">
              <p className="faq-q">¿La crema de leche es lo mismo que la crema para batir?</p>
              <p className="faq-a">
                "Crema de leche" es el nombre general, y "crema para batir" es la versión más grasa, casi siempre por encima del 30%. La media crema tiene menos grasa y lleva espesante, así que no monta bien. El porcentaje en la etiqueta importa más que el nombre del empaque.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">¿Puedo sustituir la crema para batir por media crema en una receta?</p>
              <p className="faq-a">
                Depende de la receta. Para crema batida o mantequilla casera, no funciona bien. Para salsas y sopas que no necesitan batirse, sirve como sustituto más económico, aunque se corta con más facilidad cerca de algo ácido o con hervor fuerte.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">¿"Crema de leche" y "nata" son lo mismo?</p>
              <p className="faq-a">
                Sí. En España, "nata" es el término más común para la crema que se bate. En buena parte de Latinoamérica se usa "crema de leche" o "crema para batir" para ese mismo producto. Si una receta española pide "nata para montar", es la crema para batir del supermercado.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">¿Cómo hacer crema de leche en casa?</p>
              <p className="faq-a">
                Necesitas leche pasteurizada y no homogeneizada, no leche cruda. Déjala en el refrigerador, sin moverla, entre 24 y 48 horas en un recipiente ancho, y retira con una cuchara la capa espesa que sube. La leche de cartón de larga vida no funciona.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">¿La crema para batir monta sin gelatina ni estabilizante?</p>
              <p className="faq-a">
                Sí, esa es su principal ventaja. El alto contenido de grasa sostiene la estructura por sí solo. El truco está en batir todo bien frío —la crema, el tazón y las varillas— y detenerse en el punto de picos firmes.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">¿Se puede congelar la crema de leche?</p>
              <p className="faq-a">
                No es lo ideal. El congelamiento separa la grasa del agua, y la textura queda granulada al descongelarse. Todavía funciona en una salsa bien cocida, pero no vuelve a montar. Lo mejor es comprar solo la cantidad que vas a usar en pocos días.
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
                Fundador de Mise. Hace las compras cada semana y todavía se le olvida algún ingrediente.
                Construyó la app para resolver el problema que él mismo tenía en la cocina.
              </p>
            </div>
          </div>

          <div className="blog-cta reveal">
            <h2>Crema de leche en el refrigerador. Fecha controlada. Lista correcta.</h2>
            <p>
              Con Mise sabes qué tienes en la <a href="/es/funcionalidades/despensa">despensa</a> antes de ir al súper —y armas la{' '}
              <a href="/es/funcionalidades/lista-de-compras">lista de compras</a> sin comprar crema que se va a vencer antes de tiempo.
            </p>
            <div className="actions">
              <a
                href="https://listinha-puce.vercel.app"
                className="btn btn-primary btn-lg"
                target="_blank"
                rel="noopener"
              >
                Empieza gratis
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M13 5l7 7-7 7" />
                </svg>
              </a>
            </div>
          </div>

          <a href="#top" className="back-to-top" aria-label="Volver arriba">Volver arriba ↑</a>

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
          <p className="footer-copy">© 2026 Mise. Hecho con cuidado en Brasil.</p>
          <a href="/es/blog" className="footer-link">Blog</a>
          <a href="/es/funcionalidades" className="footer-link">Funcionalidades</a>
        </div>
      </footer>
    </>
  )
}
