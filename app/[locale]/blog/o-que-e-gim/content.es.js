import RevealObserver from '../../../../components/RevealObserver'
import { BrandIcon } from '../../../../components/Icon'
import SiteNav from '../../../../components/SiteNav'

export const metadata = {
  title: 'Qué es la ginebra: tipos, cómo tomarla y cómo guardarla',
  description: 'La ginebra es un destilado con enebro, base del gin tonic. Mira los tipos, la diferencia con el vodka, cómo cocinar con ella y cómo comprarla y guardarla.',
  alternates: {
    canonical: 'https://www.miseemcasa.com.br/es/blog/o-que-e-gim',
    languages: {
      pt: 'https://www.miseemcasa.com.br/pt/blog/o-que-e-gim',
      en: 'https://www.miseemcasa.com.br/en/blog/o-que-e-gim',
      es: 'https://www.miseemcasa.com.br/es/blog/o-que-e-gim',
      'x-default': 'https://www.miseemcasa.com.br/pt/blog/o-que-e-gim',
    },
  },
  openGraph: {
    title: 'Qué es la ginebra: tipos, cómo tomarla y cómo guardarla',
    description: 'La ginebra es un destilado con enebro, base del gin tonic. Mira los tipos, la diferencia con el vodka, cómo cocinar con ella y cómo comprarla y guardarla.',
    type: 'article',
    url: 'https://www.miseemcasa.com.br/es/blog/o-que-e-gim',
    images: [
      {
        url: 'https://images.pexels.com/photos/8551435/pexels-photo-8551435.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630',
        width: 1200,
        height: 630,
        alt: 'Tres cócteles de ginebra con rodajas de limón y flores sobre la barra de un bar',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Qué es la ginebra: tipos, cómo tomarla y cómo guardarla',
    description: 'La ginebra es un destilado con enebro, base del gin tonic. Mira los tipos, la diferencia con el vodka, cómo cocinar con ella y cómo comprarla y guardarla.',
    images: ['https://images.pexels.com/photos/8551435/pexels-photo-8551435.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630'],
  },
}

export const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: '¿La ginebra necesita refrigerarse?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'No. Con alrededor de 40% de alcohol, la ginebra se conserva sola a temperatura ambiente, lejos de la luz directa y del calor excesivo. Enfriarla antes de servir es cuestión de gusto, no de conservación.',
      },
    },
    {
      '@type': 'Question',
      name: '¿La ginebra se puede echar a perder?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'La ginebra no se echa a perder como la comida —el alto contenido de alcohol impide que crezcan microorganismos. Lo que pasa con el tiempo, sobre todo después de abierta, es que los botánicos pierden aroma. Queda sosa, no peligrosa.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Ginebra y jenever son la misma bebida?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'No exactamente, aunque en español a veces se usa "ginebra" para las dos cosas. El jenever holandés tiene una base de malta más marcada y un sabor más robusto, parecido a un whisky suave. La ginebra de estilo inglés, popularizada después, es más seca y pone el enebro al frente. Son parientes, no la misma bebida.',
      },
    },
    {
      '@type': 'Question',
      name: '¿El gin tonic engorda?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Una medida de ginebra tiene muy pocas calorías por sí sola —la que carga el azúcar es la tónica. Un gin tonic normal tiene entre 150 y 180 calorías, la mayoría de la tónica común. Cambiar a una tónica sin azúcar quita buena parte de eso sin cambiar el sabor principal.',
      },
    },
    {
      '@type': 'Question',
      name: '¿La ginebra artesanal local es tan buena como la importada?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'En muchos casos, sí. Las destilerías artesanales crecieron rápido en la última década en varios países de la región, usando botánicos locales que ninguna marca importada puede replicar, y suelen costar menos que una importada de calidad similar.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Puedo reemplazar la ginebra por vodka en un cóctel?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Depende del trago. En un Negroni o un Martini, el enebro es el sabor principal —cambiarlo por vodka transforma la bebida por completo. En tragos donde el destilado es solo una base neutra, el cambio funciona mejor. Si la ginebra es la protagonista, no la cambies.',
      },
    },
  ],
}

export const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'Qué es la ginebra: tipos, cómo tomarla y cómo guardarla',
  description: 'La ginebra es un destilado con enebro, base del gin tonic. Mira los tipos, la diferencia con el vodka, cómo cocinar con ella y cómo comprarla y guardarla.',
  image: 'https://images.pexels.com/photos/8551435/pexels-photo-8551435.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630',
  datePublished: '2026-12-03',
  dateModified: '2026-12-03',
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
    '@id': 'https://www.miseemcasa.com.br/es/blog/o-que-e-gim',
  },
}

export const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.miseemcasa.com.br' },
    { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://www.miseemcasa.com.br/es/blog' },
    { '@type': 'ListItem', position: 3, name: 'Qué es la ginebra', item: 'https://www.miseemcasa.com.br/es/blog/o-que-e-gim' },
  ],
}

export default function GimEs() {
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
            <li className="breadcrumb-current" aria-current="page">Qué es la ginebra</li>
          </ol>
        </nav>

        <div className="blog-header reveal">
          <div className="blog-meta">
            <span className="blog-meta-author">Gus</span>
            <span className="blog-meta-sep">·</span>
            <time className="blog-date" dateTime="2026-12-03">3 dic. 2026</time>
            <span className="blog-meta-sep">·</span>
            <span className="blog-read">7 min de lectura</span>
            <span className="blog-meta-sep">·</span>
            <a href="/es/blog" className="blog-meta-link">Blog</a>
          </div>

          <h1 className="blog-h1">
            Ginebra: el destilado que volvió a estar de moda (y cómo usarlo bien)
          </h1>
          <p className="blog-desc">
            Ya todo bar tiene su carta de ginebras. Poca gente sabe por qué la botella con pinta de jardín cuesta el triple que la de al lado, y menos gente todavía sabe que la ginebra no se queda solo en el vaso. Aquí está lo esencial, sin discurso de sommelier.
          </p>

          <div className="answer-box">
            <p>
              <strong>La ginebra</strong> es un destilado aromatizado con <strong>enebro</strong> —sin esa baya, no es ginebra, es vodka con etiqueta bonita.
              La base suele ser alcohol neutro de granos, redestilado con una mezcla de botánicos que varía de marca a marca.
              Se toma sola, en cócteles clásicos como el Negroni o el Martini, o en el trago más pedido de todos: el gin tonic.
            </p>
          </div>

          <img
            src="https://images.pexels.com/photos/8551435/pexels-photo-8551435.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630"
            alt="Tres cócteles de ginebra con rodajas de limón y flores sobre la barra de un bar"
            className="blog-hero-img"
            width="1200"
            height="630"
            loading="eager"
          />
          <p className="blog-img-credit">Foto: Dasha Klimova / Pexels</p>
        </div>

        <article className="prose">

          <nav className="toc" aria-label="Índice del artículo">
            <p className="toc-title">En este artículo</p>
            <ol className="toc-list">
              <li><a href="#que-es">Qué es la ginebra</a></li>
              <li><a href="#como-se-hace">Cómo se hace la ginebra</a></li>
              <li><a href="#tipos">Tipos de ginebra</a></li>
              <li><a href="#ginebra-vodka">Ginebra o vodka: cuál es la diferencia</a></li>
              <li><a href="#como-tomar">Cómo tomar ginebra</a></li>
              <li><a href="#en-la-cocina">Ginebra en la cocina</a></li>
              <li><a href="#comprar-guardar">Cómo comprarla y guardarla</a></li>
              <li><a href="#faq">Preguntas frecuentes</a></li>
            </ol>
          </nav>

          {/* QUÉ ES */}
          <h2 id="que-es">Qué es la ginebra</h2>

          <p>
            La ginebra es un destilado que necesita una cosa para existir: enebro. Es la baya de un arbusto conífero, de sabor resinoso y algo amargo, y es obligatoria por definición —sin enebro como sabor dominante, la bebida no puede llamarse ginebra en ningún país.
          </p>
          <p>
            La base es alcohol neutro, casi siempre destilado de granos como cebada, maíz o trigo. Ese alcohol pasa por una segunda destilación junto con el enebro y otros botánicos: cáscara de naranja y limón, semilla de cilantro, raíz de angélica, cardamomo, regaliz. La mezcla exacta es secreto de cada marca.
          </p>
          <p>
            La graduación alcohólica va de 37,5% a 47% en la mayoría de las etiquetas, casi siempre entre 40% y 43%. Más fuerte que el vino, más suave que un destilado puro sin diluir.
          </p>
          <p>
            La historia empieza en la Holanda del siglo 17, cuando el antecesor de la ginebra —el jenever— se vendía como remedio, no como trago de after office. Los soldados ingleses se llevaron el gusto a casa después de campañas en el continente, e Inglaterra hizo el resto: hacia 1720, Londres bebía tanta ginebra que se convirtió en una crisis social. Después bajó de moda por décadas, hasta que la coctelería artesanal de la década de 2010 la trajo de vuelta con fuerza, y esta vez no se fue.
          </p>

          {/* CÓMO SE HACE */}
          <div className="h2-img-block">
            <img
              src="https://images.pexels.com/photos/68563/pexels-photo-68563.jpeg?auto=compress&cs=tinysrgb&w=760&h=380"
              alt="Cucharas de madera con especias y botánicos aromáticos sobre una mesa"
              className="blog-inline-img"
              width="760"
              height="380"
              loading="lazy"
            />
            <p className="blog-img-credit">Foto: Miguel Á. Padriñán / Pexels</p>
          </div>

          <h2 id="como-se-hace" className="img-above">Cómo se hace la ginebra</h2>

          <p>
            El proceso tiene dos etapas. Primero se produce el alcohol neutro —normalmente por fermentación y destilación de granos, a veces de uva o de papa. Ese líquido, solo, casi no tiene sabor.
          </p>
          <p>
            Después viene la redestilación con botánicos. El método más común mete el enebro y los demás ingredientes directo en el alambique junto con el alcohol, o los suspende en una cesta de vapor por la que pasa el alcohol antes de condensarse. Ese segundo método capta aromas más delicados y es común en ginebras más florales.
          </p>
          <p>
            Las destilerías artesanales se multiplicaron en la última década en varios países de la región. Los productores locales usan botánicos que ninguna marca importada tiene a mano —cítricos regionales, hierbas nativas, frutas tropicales— para armar un perfil de sabor propio, no una copia de una etiqueta europea.
          </p>

          {/* TIPOS */}
          <h2 id="tipos">Tipos de ginebra</h2>

          <p>
            El estante de licores confunde a cualquiera que nunca compró ginebra. Los estilos principales:
          </p>
          <ul className="item-list">
            <li><strong>London Dry Gin</strong> — el más popular y el más vendido. Seca, sin azúcar agregada después de la destilación, con el enebro al frente. El nombre es un estilo, no un origen geográfico —no tiene que hacerse en Londres.</li>
            <li><strong>Old Tom Gin</strong> — un estilo más antiguo y ligeramente dulce, casi desaparecido en el siglo 20 y rescatado por los bares de coctelería clásica.</li>
            <li><strong>Plymouth Gin</strong> — nombre protegido: solo puede llamarse así la ginebra hecha en la ciudad de Plymouth, Inglaterra. Sabor más terroso y suave que la London Dry.</li>
            <li><strong>Navy Strength Gin</strong> — graduación más alta, casi siempre 57%, herencia de la tradición naval británica de mantener la ginebra lo bastante fuerte para que una botella derramada no dañara la pólvora del barco.</li>
            <li><strong>Ginebra contemporánea</strong> — la categoría más nueva y más común entre las marcas artesanales, donde otros botánicos (frutas, flores, especias) comparten el protagonismo con el enebro en vez de quedar en segundo plano.</li>
          </ul>

          {/* GINEBRA O VODKA */}
          <h2 id="ginebra-vodka">Ginebra o vodka: cuál es la diferencia</h2>

          <p>
            Las dos bebidas suelen partir de lo mismo: alcohol neutro de granos. La diferencia está en lo que pasa después.
          </p>
          <p>
            El vodka se filtra y se trabaja para quedar lo más neutro y sin sabor posible —mientras más limpio, mejor considerado. La ginebra hace el camino contrario: toma ese mismo alcohol neutro y lo transforma a propósito, infundiéndolo con enebro y otros botánicos hasta que gana personalidad.
          </p>
          <p>
            En el vaso, eso importa. El vodka es un lienzo en blanco —combina con casi todo porque no trae sabor propio que dispute espacio. La ginebra llega con opinión formada. Un Negroni sin el amargor herbal de la ginebra deja de ser Negroni.
          </p>

          {/* CÓMO TOMAR */}
          <div className="h2-img-block">
            <img
              src="https://images.pexels.com/photos/36630828/pexels-photo-36630828.jpeg?auto=compress&cs=tinysrgb&w=760&h=380"
              alt="Dos cócteles llamativos con frutos rojos y hielo sobre la barra de un bar"
              className="blog-inline-img"
              width="760"
              height="380"
              loading="lazy"
            />
            <p className="blog-img-credit">Foto: Mohamed Olwy / Pexels</p>
          </div>

          <h2 id="como-tomar" className="img-above">Cómo tomar ginebra</h2>

          <p>
            <strong>Gin tonic.</strong> El trago más pedido en casi cualquier bar. Proporción clásica: 1 parte de ginebra por 2-3 partes de tónica, mucho hielo —los cubos grandes se derriten más lento y diluyen menos— y una guarnición que combine con los botánicos de esa ginebra en particular: cáscara de limón para una más cítrica, pepino o romero para una más herbal.
          </p>
          <p>
            <strong>Negroni.</strong> Partes iguales de ginebra, Campari y vermú rojo, servido con hielo y una cáscara de naranja. Amargo, fuerte, directo.
          </p>
          <p>
            <strong>Martini.</strong> Ginebra y vermú seco en una proporción que va de 5:1 hasta casi solo ginebra con un enjuague de vermú, servido bien frío, con aceituna o cáscara de limón.
          </p>
          <p>
            <strong>Gin Fizz.</strong> Ginebra, jugo de limón, jarabe simple y agua con gas, agitados con hielo. Más refrescante, menos amargo que los demás.
          </p>
          <p>
            Pedir "esa ginebra, la de allá, no sé cómo se llama" en un bar con carta larga suele ganarse una mirada de juicio silencioso del bartender. Saber al menos el estilo evita toda esa escena.
          </p>

          {/* EN LA COCINA */}
          <h2 id="en-la-cocina">Ginebra en la cocina</h2>

          <p>
            La ginebra no es solo cosa de vaso. Los botánicos que le dan sabor funcionan bien en preparaciones saladas y dulces.
          </p>
          <p>
            <strong>Salmón curado.</strong> Una versión rápida de gravlax usa sal, azúcar, eneldo y un chorro de ginebra en lugar del vodka tradicional —el enebro y la cáscara cítrica combinan bien con pescado graso.
          </p>
          <p>
            <strong>Fruta macerada.</strong> Fresas o melón con un chorrito de ginebra y un poco de azúcar, dejados en el refrigerador una hora, ganan un aroma que la fruta sola no tiene. Funciona bien como base de un postre simple.
          </p>
          <p>
            <strong>Reducción para salsas.</strong> Un poco de ginebra flameada en la sartén, junto con mantequilla y jugo de limón, hace una salsa rápida para pescado a la parrilla —la misma lógica de usar vino blanco, con un toque herbal extra.
          </p>

          {/* COMPRAR Y GUARDAR */}
          <h2 id="comprar-guardar">Cómo comprar y guardar la ginebra</h2>

          <p>
            Una ginebra local o artesanal de buena calidad suele costar entre 15 y 25 dólares por botella, aunque el precio varía según el país. Las etiquetas importadas premium fácilmente pasan de 30-50 dólares. El precio no siempre refleja la calidad en el vaso —mucha ginebra local compite de igual a igual con importadas mucho más caras.
          </p>
          <p>
            No necesita refrigerarse. Guarda la botella parada, bien cerrada, lejos de la luz directa y del calor —una alacena de cocina o un rincón de bar en casa sirve. El alto contenido de alcohol la conserva sola; lo que se pierde con el tiempo, sobre todo después de abierta, es intensidad de aroma. Vale la pena darle a ese rincón de la{' '}
            <a href="/es/funcionalidades">cocina</a> un lugar fijo, fácil de encontrar sin tener que buscarlo.
          </p>
          <p>
            Una botella de 750ml alcanza para decenas de gin tonics. No se echa a perder —el problema de una botella que se acaba siempre es otro: que un viernes bueno avance más rápido de lo esperado.
          </p>

          {/* FAQ */}
          <h2 id="faq">Preguntas frecuentes sobre la ginebra</h2>
          <ul className="faq-list">
            <li className="faq-item">
              <p className="faq-q">¿La ginebra necesita refrigerarse?</p>
              <p className="faq-a">
                No. Con alrededor de 40% de alcohol, la ginebra se conserva sola a temperatura ambiente, lejos de la luz directa y del calor excesivo. Enfriarla antes de servir es cuestión de gusto, no de conservación.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">¿La ginebra se puede echar a perder?</p>
              <p className="faq-a">
                No se echa a perder como la comida —el alto contenido de alcohol impide que crezcan microorganismos. Con el tiempo, sobre todo después de abierta, los botánicos pierden aroma. Queda sosa, no peligrosa.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">¿Ginebra y jenever son la misma bebida?</p>
              <p className="faq-a">
                No exactamente, aunque en español a veces se usa "ginebra" para las dos cosas. El jenever holandés tiene una base de malta más marcada y un sabor más robusto. La ginebra de estilo inglés, popularizada después, es más seca y pone el enebro al frente.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">¿El gin tonic engorda?</p>
              <p className="faq-a">
                Una medida de ginebra tiene muy pocas calorías por sí sola —la que carga el azúcar es la tónica. Un gin tonic normal tiene entre 150 y 180 calorías. Cambiar a una tónica sin azúcar quita buena parte de eso.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">¿La ginebra artesanal local es tan buena como la importada?</p>
              <p className="faq-a">
                En muchos casos, sí. Las destilerías artesanales crecieron rápido en la región, usando botánicos locales que ninguna marca importada puede replicar, y suelen costar menos que una importada de calidad similar.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">¿Puedo reemplazar la ginebra por vodka en un cóctel?</p>
              <p className="faq-a">
                Depende del trago. En un Negroni o un Martini, el enebro es el sabor principal, así que cambiarlo por vodka transforma la bebida por completo. En tragos donde el destilado es solo base neutra, el cambio funciona mejor.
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
            <h2>Ginebra en la despensa. Tónica también. Lista hecha para el viernes.</h2>
            <p>
              Con Mise sabes qué tienes en la <a href="/es/funcionalidades/despensa">despensa</a> antes de ir al súper —y armas la{' '}
              <a href="/es/funcionalidades/lista-de-compras">lista de compras</a> sin olvidar lo que se acabó.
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
