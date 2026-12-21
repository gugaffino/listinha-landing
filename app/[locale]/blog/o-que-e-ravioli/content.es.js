import RevealObserver from '../../../../components/RevealObserver'
import { BrandIcon } from '../../../../components/Icon'
import SiteNav from '../../../../components/SiteNav'

export const metadata = {
  title: 'Ravioles: qué son, diferencia con el ñoqui y cómo cocinarlos',
  description: 'Los ravioles son pasta italiana rellena y sellada en forma cuadrada o redonda. La diferencia con el ñoqui y el tortellini, y cómo cocinarlos sin que se rompan.',
  alternates: {
    canonical: 'https://www.miseemcasa.com.br/es/blog/o-que-e-ravioli',
    languages: {
      pt: 'https://www.miseemcasa.com.br/pt/blog/o-que-e-ravioli',
      en: 'https://www.miseemcasa.com.br/en/blog/o-que-e-ravioli',
      es: 'https://www.miseemcasa.com.br/es/blog/o-que-e-ravioli',
      'x-default': 'https://www.miseemcasa.com.br/pt/blog/o-que-e-ravioli',
    },
  },
  openGraph: {
    title: 'Ravioles: qué son, diferencia con el ñoqui y cómo cocinarlos',
    description: 'Los ravioles son pasta italiana rellena y sellada en forma cuadrada o redonda. La diferencia con el ñoqui y el tortellini, y cómo cocinarlos sin que se rompan.',
    type: 'article',
    url: 'https://www.miseemcasa.com.br/es/blog/o-que-e-ravioli',
    images: [
      {
        url: 'https://images.pexels.com/photos/7489007/pexels-photo-7489007.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630',
        width: 1200,
        height: 630,
        alt: 'Huevos, harina y un rodillo sobre una mesa de madera — ingredientes para masa fresca de ravioles',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Ravioles: qué son, diferencia con el ñoqui y cómo cocinarlos',
    description: 'Los ravioles son pasta italiana rellena y sellada en forma cuadrada o redonda. La diferencia con el ñoqui y el tortellini, y cómo cocinarlos sin que se rompan.',
    images: ['https://images.pexels.com/photos/7489007/pexels-photo-7489007.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630'],
  },
}

export const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: '¿Los ravioles y el ñoqui son lo mismo?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'No. El ravioli es masa de harina y huevo, rellena y sellada, cocida en agua hirviendo. El ñoqui no lleva ningún relleno — es papa (o calabaza, o ricota) mezclada con harina y moldeada en bolitas pequeñas. Comparten la misma olla de agua, no la misma técnica.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Cuál es la diferencia entre ravioles y tortellini?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'El relleno es parecido, pero la forma y el origen cambian. El ravioli es cuadrado o redondo y plano. El tortellini es un anillo pequeño, doblado alrededor del dedo, originario de Bolonia y Módena, tradicionalmente servido en caldo y no en salsa.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Conviene comprar ravioles frescos o congelados?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'El fresco tiene masa más fina y suave, pero dura solo 2-3 días en el refrigerador. El congelado dura meses en el freezer y se cocina directo, sin descongelar — la masa es un poco más gruesa para resistir el congelamiento. Para el día a día, el congelado funciona bien. Para una ocasión especial, el fresco vale el esfuerzo.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Cuánto tiempo se cocinan los ravioles?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'El fresco se cocina en 3-4 minutos y sube a la superficie cuando está listo. El congelado tarda 6-9 minutos, directo del freezer al agua hirviendo, sin descongelar antes. El tiempo exacto varía según la marca y el grosor de la masa, así que revisa el empaque como referencia.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Qué salsa combina con los ravioles?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Depende del relleno. El de queso o calabaza combina con mantequilla y salvia, que es ligera y no compite con el relleno. El de carne aguanta salsa de tomate o ragú. Regla práctica: relleno delicado pide salsa ligera; relleno robusto aguanta salsa más pesada.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Se puede congelar ravioles caseros?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Sí, y funciona bien. Extiende los ravioles crudos en una bandeja con harina, sin que se toquen entre sí, y déjalos en el freezer 1-2 horas. Solo después de que estén duros pásalos a una bolsa o recipiente — así no se pegan en un solo bloque. Se cocinan directo desde el freezer, sin descongelar.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Los ravioles tienen gluten?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'El ravioli tradicional sí, porque la masa se hace con harina de trigo y huevo. Existen versiones sin gluten hechas con harina de arroz, de maíz o una mezcla específica para pasta — la textura cambia un poco, queda más quebradiza, pero el relleno es igual.',
      },
    },
  ],
}

export const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'Ravioles: qué son, diferencia con el ñoqui y cómo cocinarlos',
  description: 'Los ravioles son pasta italiana rellena y sellada en forma cuadrada o redonda. La diferencia con el ñoqui y el tortellini, y cómo cocinarlos sin que se rompan.',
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
    '@id': 'https://www.miseemcasa.com.br/es/blog/o-que-e-ravioli',
  },
}

export const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.miseemcasa.com.br' },
    { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://www.miseemcasa.com.br/es/blog' },
    { '@type': 'ListItem', position: 3, name: 'Qué son los ravioles', item: 'https://www.miseemcasa.com.br/es/blog/o-que-e-ravioli' },
  ],
}

export default function RavioliEs() {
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
            <li className="breadcrumb-current" aria-current="page">Qué son los ravioles</li>
          </ol>
        </nav>

        <div className="blog-header reveal">
          <div className="blog-meta">
            <span className="blog-meta-author">Gus</span>
            <span className="blog-meta-sep">·</span>
            <time className="blog-date" dateTime="2026-12-21">21 dic. 2026</time>
            <span className="blog-meta-sep">·</span>
            <span className="blog-read">7 min de lectura</span>
            <span className="blog-meta-sep">·</span>
            <a href="/es/blog" className="blog-meta-link">Blog</a>
          </div>

          <h1 className="blog-h1">
            Ravioles: la pasta rellena que no es ñoqui ni tortellini
          </h1>
          <p className="blog-desc">
            Mucha gente llama "ravioles" a cualquier pasta cuadrada rellena que aparece en el plato. No siempre lo es. Aquí está la diferencia real entre ravioles, ñoqui y tortellini, los rellenos que de verdad funcionan y cómo cocinarlos sin terminar con una sopa de pasta reventada.
          </p>

          <div className="answer-box">
            <p>
              <strong>El ravioli</strong> es una pasta fresca italiana hecha con harina y huevo, rellena y sellada en forma cuadrada o redonda, cocida en agua hirviendo y servida con salsa.
              La masa es el sobre; el relleno es la razón de ser — queso, carne, calabaza u hojas verdes, según la región de Italia.
              No lo confundas con el ñoqui, que no lleva relleno, ni con el tortellini, que es más pequeño y en forma de anillo.
            </p>
          </div>

          <img
            src="https://images.pexels.com/photos/7489007/pexels-photo-7489007.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630"
            alt="Huevos, harina y un rodillo sobre una mesa de madera — ingredientes para masa fresca de ravioles"
            className="blog-hero-img"
            width="1200"
            height="630"
            loading="eager"
          />
          <p className="blog-img-credit">Foto: Gustavo Fring / Pexels</p>
        </div>

        <article className="prose">

          <nav className="toc" aria-label="Índice del artículo">
            <p className="toc-title">En este artículo</p>
            <ol className="toc-list">
              <li><a href="#que-es">Qué son los ravioles</a></li>
              <li><a href="#diferencia">Ravioles, ñoqui y tortellini: cuál es la diferencia</a></li>
              <li><a href="#rellenos">Rellenos: qué va dentro de los ravioles</a></li>
              <li><a href="#fresco-congelado">Fresco, seco o congelado: cuál elegir</a></li>
              <li><a href="#como-cocinar">Cómo cocinar ravioles sin que se rompan</a></li>
              <li><a href="#salsa">Salsa: qué combina con los ravioles</a></li>
              <li><a href="#comprar-guardar">Cómo comprarlos y guardarlos</a></li>
              <li><a href="#faq">Preguntas frecuentes</a></li>
            </ol>
          </nav>

          {/* QUÉ SON */}
          <div className="h2-img-block">
            <img
              src="https://images.pexels.com/photos/37332211/pexels-photo-37332211.jpeg?auto=compress&cs=tinysrgb&w=760&h=380"
              alt="Manos mezclando huevos y harina en un bowl para preparar masa fresca"
              className="blog-inline-img"
              width="760"
              height="380"
              loading="lazy"
            />
            <p className="blog-img-credit">Foto: Gu Ko / Pexels</p>
          </div>

          <h2 id="que-es" className="img-above">Qué son los ravioles</h2>

          <p>
            El ravioli es una pasta fresca italiana, hecha con harina y huevo, rellena y sellada en forma cuadrada —a veces redonda, según el cortador que se use. El borde ondulado que se ve en casi todos los paquetes no es decoración: sella mejor y evita que el relleno se escape durante la cocción.
          </p>
          <p>
            El origen del nombre se discute. Una teoría liga "raviolo" con "rava", nabo en el dialecto genovés —no porque lleve nabo en el relleno, sino porque la palabra se volvió sinónimo de "cosa pequeña envuelta" en algunas regiones de Italia. El plato en sí es más antiguo que cualquier certeza sobre su etimología.
          </p>
          <p>
            La masa es distinta de la pasta seca de paquete. El espagueti y la penne industrializados suelen ser solo sémola de trigo y agua. La masa de los ravioles lleva huevo, lo que la hace más suave, más elástica y capaz de estirarse muy fina sin romperse —justo lo que se necesita para envolver un relleno.
          </p>
          <p>
            ¿La idea de envolver un relleno en masa? No es exclusiva de Italia. El pierogi polaco, el gyoza japonés, el jiaozi chino y el pelmeni ruso siguen la misma lógica: masa fina alrededor de un relleno, hervida o frita. Culturas distintas llegaron a la misma solución para un problema parecido —hacer que un relleno rinda más y dure más.
          </p>

          {/* DIFERENCIA */}
          <h2 id="diferencia">Ravioles, ñoqui y tortellini: cuál es la diferencia</h2>

          <p>
            Los tres aparecen juntos en el menú de cualquier restaurante italiano, y por eso es fácil mezclar los nombres. Pero son familias distintas de pasta, cada una con su propio origen y técnica.
          </p>
          <p>
            <strong>El ñoqui no lleva relleno.</strong> Es papa cocida y machacada, o calabaza, o ricota, mezclada con harina y moldeada en bolitas pequeñas —ovaladas, con esa marca de tenedor característica. No existe un "ñoqui relleno" tradicional. Si tiene relleno adentro, ya es otra pasta.
          </p>
          <p>
            <strong>El tortellini es más pequeño y redondo, doblado en forma de anillo.</strong> Viene de Bolonia y Módena, tradicionalmente relleno con carne —jamón, mortadela, parmesano— y servido clásicamente en caldo, no en salsa. La forma recuerda un ombligo, y hasta hay una leyenda local sobre eso.
          </p>
          <p>
            <strong>El ravioli es el término más amplio.</strong> Cuadrado o redondo, plano, con bordes sellados y un relleno que varía según la región —queso y espinaca en el norte, calabaza en Mantua. Si la pasta rellena que tienes enfrente no es un anillo pequeño ni una bolita sin relleno, probablemente es un ravioli.
          </p>

          {/* RELLENOS */}
          <div className="h2-img-block">
            <img
              src="https://images.pexels.com/photos/34278817/pexels-photo-34278817.jpeg?auto=compress&cs=tinysrgb&w=760&h=380"
              alt="Tabla con variedad de quesos frescos, de los que se usan para rellenar pasta"
              className="blog-inline-img"
              width="760"
              height="380"
              loading="lazy"
            />
            <p className="blog-img-credit">Foto: Justin Agyarko / Pexels</p>
          </div>

          <h2 id="rellenos" className="img-above">Rellenos: qué va dentro de los ravioles</h2>

          <p>
            El relleno es la razón de ser de la masa, no un detalle extra. Cuatro clásicos cubren casi todo lo que vas a encontrar listo en el súper o vas a querer hacer en casa.
          </p>
          <p>
            <strong>Ricota y espinaca.</strong> El más común en el supermercado y la opción más segura si no sabes qué te va a gustar. Ligero, apenas salado, combina con mantequilla y salvia o una salsa de tomate simple.
          </p>
          <p>
            <strong>Carne.</strong> Carne molida salteada con cebolla y parmesano, a veces con un toque de nuez moscada. Aguanta una salsa más pesada —tomate, ragú, o una boloñesa si tienes tiempo.
          </p>
          <p>
            <strong>Calabaza.</strong> Más asociado con la receta tradicional de Mantua, en el norte de Italia. Dulce y terroso, se combina a propósito con mantequilla derretida y unas hojas de salvia —el contraste es parte de la gracia.
          </p>
          <p>
            <strong>Queso y jamón, o cuatro quesos.</strong> Una versión más intensa, generalmente más salada. Combina bien con una salsa blanca ligera o simplemente mantequilla, porque el relleno ya trae suficiente sabor por sí solo.
          </p>

          {/* FRESCO, SECO O CONGELADO */}
          <h2 id="fresco-congelado">Fresco, seco o congelado: cuál elegir</h2>

          <p>
            El supermercado suele ofrecer tres versiones, y cada una resuelve una situación distinta.
          </p>
          <p>
            <strong>Fresco</strong> está en la sección refrigerada, con masa más fina y suave. Dura 2-3 días en el refrigerador una vez abierto, y se cocina en 3-4 minutos. Es la opción cuando lo vas a usar en los próximos dos días y quieres la textura más delicada.
          </p>
          <p>
            <strong>Congelado</strong> tiene la masa un poco más gruesa —necesita resistir el congelamiento sin romperse. Dura meses en el freezer y se cocina directo sin descongelar, en 6-9 minutos. Es la opción para el día a día: siempre hay una bolsa guardada para cuando la{' '}
            <a href="/es/funcionalidades/cardapio-semanal">semana se complica</a> y la cena tiene que salir rápido.
          </p>
          <p>
            <strong>Seco</strong> (el tipo de tortellini empaquetado, sin refrigeración) existe pero es menos común específicamente para ravioles. Dura meses en la despensa sin refrigerar, pero la textura de la masa queda más firme —nunca se acerca a la versión fresca.
          </p>

          {/* CÓMO COCINAR */}
          <h2 id="como-cocinar">Cómo cocinar ravioles sin que se rompan</h2>

          <p>
            El ravioli no es pasta común, y tratarlo igual es el error más frecuente de quien lo cocina por primera vez.
          </p>
          <p>
            <strong>Agua con sal, hervor suave —no violento.</strong> Un hervor muy fuerte golpea los ravioles contra la olla, y la masa rellena no resiste ese impacto repetido tan bien como un espagueti liso. Baja el fuego para mantener solo burbujas moderadas.
          </p>
          <p>
            <strong>No llenes demasiado la olla.</strong> Los ravioles necesitan espacio para flotar libremente. Cocínalos en tandas si la olla es pequeña —amontonados, se pegan entre sí y los de abajo se cocinan más que los de arriba.
          </p>
          <p>
            <strong>Están listos cuando flotan.</strong> El fresco sube a la superficie en 3-4 minutos. El congelado, directo del freezer, tarda 6-9 minutos. Si tienes dudas, saca uno y pártelo a la mitad —la masa debe estar suave por completo, sin núcleo crudo.
          </p>
          <p>
            <strong>Cuela con cuidado.</strong> Usa una espumadera en vez de vaciar todo al colador. Hacerlo de golpe rompe el borde sellado y el relleno se va directo al agua —un triste final para un relleno en el que invertiste tiempo.
          </p>

          {/* SALSA */}
          <h2 id="salsa">Salsa: qué combina con los ravioles</h2>

          <p>
            La regla es simple: relleno delicado pide salsa ligera, relleno robusto aguanta salsa pesada. Invertir esa regla es la forma más rápida de desperdiciar un buen relleno.
          </p>
          <p>
            <strong>Mantequilla y salvia</strong> es la combinación clásica para ricota, espinaca y calabaza. Derrite la mantequilla hasta que dore un poco, agrega hojas de salvia y vierte por encima —sin ahogarlo.
          </p>
          <p>
            <strong>Salsa de tomate o ragú</strong> funciona con relleno de carne, que tiene cuerpo suficiente para no desaparecer bajo una salsa más pesada.
          </p>
          <p>
            <strong>Crema o salsa blanca ligera</strong> combina con queso y jamón, sin competir con la sal que el relleno ya aporta.
          </p>

          {/* COMPRAR Y GUARDAR */}
          <h2 id="comprar-guardar">Cómo comprarlos y guardarlos</h2>

          <p>
            Los ravioles ya hechos están en la sección de pasta fresca o en el freezer de cualquier supermercado grande. Precio típico: entre 3 y 6 dólares por un paquete de 250-300g, según el relleno y la marca —los de queso y jamón suelen costar más que los de ricota y espinaca.
          </p>
          <p>
            El fresco se guarda en su empaque original o en un recipiente cerrado, y se consume en 2-3 días. El congelado se mantiene en el freezer hasta la fecha de vencimiento y nunca debe descongelarse antes de cocinarlo —la masa se ablanda y se pega.
          </p>
          <p>
            Si los haces en casa, extiende los ravioles crudos en una bandeja con harina, sin que se toquen entre sí, y congélalos 1-2 horas antes de juntarlos en una bolsa. Ese paso evita que se conviertan en un solo bloque difícil de separar después. En la{' '}
            <a href="/es/funcionalidades/despensa">despensa</a>, lleva registro de cuándo los compraste —la pasta rellena no es algo para olvidar en el fondo del freezer durante seis meses.
          </p>
          <p>
            Si la ricota fresca aparece seguido en tu cocina, vale la pena leer sobre{' '}
            <a href="/es/blog/o-que-e-ricota">qué es la ricota</a> —uno de los rellenos más comunes de los ravioles y también uno de los más fáciles de elegir mal en el súper. Y si te gusta anotar las combinaciones que funcionaron, un{' '}
            <a href="/es/blog/caderno-de-receitas">cuaderno de recetas</a> evita que esa salsa perfecta de salvia se vuelva un recuerdo vago del mes pasado.
          </p>

          {/* FAQ */}
          <h2 id="faq">Preguntas frecuentes sobre los ravioles</h2>
          <ul className="faq-list">
            <li className="faq-item">
              <p className="faq-q">¿Los ravioles y el ñoqui son lo mismo?</p>
              <p className="faq-a">
                No. El ravioli es masa rellena y sellada, cocida en agua hirviendo. El ñoqui no lleva relleno —es papa (o calabaza, o ricota) moldeada en bolitas. Comparten la olla, no la técnica.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">¿Cuál es la diferencia entre ravioles y tortellini?</p>
              <p className="faq-a">
                El relleno es parecido, pero la forma cambia. El ravioli es cuadrado o redondo y plano. El tortellini es un anillo pequeño doblado alrededor del dedo, de Bolonia y Módena, tradicionalmente servido en caldo.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">¿Conviene comprar ravioles frescos o congelados?</p>
              <p className="faq-a">
                El fresco es más suave pero dura solo 2-3 días en el refrigerador. El congelado dura meses y se cocina directo, sin descongelar. Para el día a día, el congelado funciona bien. Para una cena especial, el fresco vale la pena.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">¿Cuánto tiempo se cocinan los ravioles?</p>
              <p className="faq-a">
                El fresco se cocina en 3-4 minutos y flota cuando está listo. El congelado tarda 6-9 minutos directo del freezer. Revisa el empaque, porque el tiempo cambia según la marca y el grosor.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">¿Qué salsa combina con los ravioles?</p>
              <p className="faq-a">
                Depende del relleno. Queso o calabaza combina con mantequilla y salvia. Carne aguanta salsa de tomate o ragú. Relleno ligero pide salsa ligera; relleno robusto aguanta salsa pesada.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">¿Se puede congelar ravioles caseros?</p>
              <p className="faq-a">
                Sí. Extiéndelos crudos en una bandeja con harina, sin que se toquen, y congélalos 1-2 horas antes de ponerlos en una bolsa. Así no se pegan en un bloque. Se cocinan directo desde el freezer.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">¿Los ravioles tienen gluten?</p>
              <p className="faq-a">
                El tradicional sí, porque la masa lleva harina de trigo y huevo. Existen versiones sin gluten con harina de arroz o de maíz —la textura queda más quebradiza, pero el relleno es igual.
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
            <h2>Ravioles congelados en la despensa. Salsa ya decidida. Lista lista.</h2>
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
