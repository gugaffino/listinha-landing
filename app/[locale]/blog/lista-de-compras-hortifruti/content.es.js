import RevealObserver from '../../../../components/RevealObserver'
import { BrandIcon } from '../../../../components/Icon'
import SiteNav from '../../../../components/SiteNav'

export const metadata = {
  title: 'Lista de compras de frutas y verduras sin desperdicio',
  description: 'Lista de compras de frutas y verduras por categoría, cómo elegirlas frescas en el mercado y cómo guardarlas en casa para que no se echen a perder rápido.',
  alternates: {
    canonical: 'https://www.miseemcasa.com.br/es/blog/lista-de-compras-hortifruti',
    languages: {
      pt: 'https://www.miseemcasa.com.br/pt/blog/lista-de-compras-hortifruti',
      en: 'https://www.miseemcasa.com.br/en/blog/lista-de-compras-hortifruti',
      es: 'https://www.miseemcasa.com.br/es/blog/lista-de-compras-hortifruti',
      'x-default': 'https://www.miseemcasa.com.br/pt/blog/lista-de-compras-hortifruti',
    },
  },
  openGraph: {
    title: 'Lista de compras de frutas y verduras sin desperdicio',
    description: 'Lista de compras de frutas y verduras por categoría, cómo elegirlas frescas en el mercado y cómo guardarlas en casa para que no se echen a perder rápido.',
    type: 'article',
    url: 'https://www.miseemcasa.com.br/es/blog/lista-de-compras-hortifruti',
    images: [
      {
        url: 'https://images.pexels.com/photos/6658686/pexels-photo-6658686.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630',
        width: 1200,
        height: 630,
        alt: 'Puesto de mercado con plátanos, granadas y una mezcla colorida de frutas frescas',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Lista de compras de frutas y verduras sin desperdicio',
    description: 'Lista de compras de frutas y verduras por categoría, cómo elegirlas frescas en el mercado y cómo guardarlas en casa para que no se echen a perder rápido.',
    images: ['https://images.pexels.com/photos/6658686/pexels-photo-6658686.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630'],
  },
}

export const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: '¿Qué entra en la lista de frutas y verduras?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Frutas, verduras y hortalizas frescas —todo lo que se daña en días, no en meses. Entran el tomate, la cebolla, la papa, la lechuga, el plátano y la naranja. No entran las conservas, los granos secos ni los congelados, que pertenecen a la despensa y duran mucho más.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Cuál es el orden correcto para armar la lista?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Primero revisa lo que ya tienes en casa, para no comprar doble. Después piensa en lo que vas a cocinar en los próximos días, no en un mes entero. Por último, agrupa por categoría —frutas, verduras, hortalizas— porque eso evita olvidar algo y hace la compra más rápida.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Qué frutas y verduras no deben ir al refrigerador?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'El plátano, el tomate, la papa, la cebolla y el ajo quedan mejor fuera. El frío cambia su textura y, en el caso del plátano y el tomate, frena la maduración de forma que ya no se recupera. Guárdalos en un lugar fresco, ventilado y sin luz directa.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Cómo saber si una fruta o verdura está fresca en el mercado?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'El olfato, la firmeza y el color resuelven casi todo. La fruta madura huele a través de la cáscara, sin que acerques la nariz. Una hoja fresca se quiebra con un crujido seco en vez de doblarse sin resistencia. El color uniforme y vivo indica cosecha reciente —una mancha oscura concentrada en un punto ya es señal de que empezó a dañarse.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Cuánta fruta y verdura comprar para no desperdiciar?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'La regla práctica es comprar para 3-4 días, no para toda la semana de una sola vez. Ir al mercado dos o tres veces por semana, en lugar de hacer una sola compra grande al mes, reduce lo que se queda olvidado y se pudre en el cajón del refrigerador.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Se pueden llevar frutas y verduras en la misma bolsa?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'En el carrito, sin problema. En casa, mejor guardarlas por separado. La manzana, el plátano y el aguacate liberan gas etileno y acelera la maduración de lo que está cerca —incluidas las hojas verdes, que se marchitan más rápido junto a esa fruta. Separarlas en el refrigerador da varios días extra de vida útil.',
      },
    },
  ],
}

export const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'Lista de compras de frutas y verduras sin desperdicio',
  description: 'Lista de compras de frutas y verduras por categoría, cómo elegirlas frescas en el mercado y cómo guardarlas en casa para que no se echen a perder rápido.',
  image: 'https://images.pexels.com/photos/6658686/pexels-photo-6658686.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630',
  datePublished: '2026-12-11',
  dateModified: '2026-12-11',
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
    '@id': 'https://www.miseemcasa.com.br/es/blog/lista-de-compras-hortifruti',
  },
}

export const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.miseemcasa.com.br' },
    { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://www.miseemcasa.com.br/es/blog' },
    { '@type': 'ListItem', position: 3, name: 'Lista de frutas y verduras', item: 'https://www.miseemcasa.com.br/es/blog/lista-de-compras-hortifruti' },
  ],
}

export default function HortifrutiEs() {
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
            <li className="breadcrumb-current" aria-current="page">Lista de frutas y verduras</li>
          </ol>
        </nav>

        <div className="blog-header reveal">
          <div className="blog-meta">
            <span className="blog-meta-author">Gus</span>
            <span className="blog-meta-sep">·</span>
            <time className="blog-date" dateTime="2026-12-11">11 dic. 2026</time>
            <span className="blog-meta-sep">·</span>
            <span className="blog-read">7 min de lectura</span>
            <span className="blog-meta-sep">·</span>
            <a href="/es/blog" className="blog-meta-link">Blog</a>
          </div>

          <h1 className="blog-h1">
            Cómo armar la lista de frutas y verduras sin olvidar nada ni desperdiciar
          </h1>
          <p className="blog-desc">
            Entras a la sección de frutas y verduras sin lista, sales con tres aguacates verdes y sin la cebolla que necesitabas para la cena. Debería ser la parte más fácil de la compra y es la que más se arruina —porque nadie anota &quot;cebolla&quot; hasta que ya está parado frente al montón equivocado.
          </p>

          <div className="answer-box">
            <p>
              Una <strong>lista de compras de frutas y verduras</strong> agrupa por separado lo que se daña en días, no en meses, y por eso necesita la cantidad justa, no una reserva.
              Se construye por categoría, revisando primero lo que ya tienes en casa, y pensando en la semana que viene, no en el mes completo.
            </p>
          </div>

          <img
            src="https://images.pexels.com/photos/6658686/pexels-photo-6658686.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630"
            alt="Puesto de mercado con plátanos, granadas y una mezcla colorida de frutas frescas"
            className="blog-hero-img"
            width="1200"
            height="630"
            loading="eager"
          />
          <p className="blog-img-credit">Foto: Outside Chance / Pexels</p>
        </div>

        <article className="prose">

          <nav className="toc" aria-label="Índice del artículo">
            <p className="toc-title">En este artículo</p>
            <ol className="toc-list">
              <li><a href="#que-es">Qué entra en la lista de frutas y verduras</a></li>
              <li><a href="#armar-lista">Cómo armar la lista antes de ir al mercado</a></li>
              <li><a href="#elegir-frescura">Cómo elegir con frescura en el mercado</a></li>
              <li><a href="#cuanto-comprar">Cuánto comprar sin desperdiciar</a></li>
              <li><a href="#como-guardar">Cómo guardarlas al llegar a casa</a></li>
              <li><a href="#faq">Preguntas frecuentes</a></li>
            </ol>
          </nav>

          {/* QUÉ ES */}
          <h2 id="que-es">Qué entra en la lista de frutas y verduras</h2>

          <p>
            Esta sección del mercado agrupa frutas, verduras y hortalizas frescas. Es todo lo que sale directo de la planta o del árbol, sin pasar por una lata, una caja o el congelador.
          </p>
          <p>
            La diferencia con la despensa es simple: la despensa guarda lo que dura meses. Las frutas y verduras duran días. El arroz y el frijol esperan en la alacena hasta que los necesites. La lechuga no espera —o se convierte en comida esta semana, o se va a la basura.
          </p>
          <p>
            Eso cambia cómo debería hacerse la lista. No es una sola lista con todo mezclado. Son tres grupos con lógica propia:
          </p>
          <ul className="item-list">
            <li><strong>Frutas</strong> — plátano, manzana, naranja, uva, aguacate, limón</li>
            <li><strong>Verduras de hoja</strong> — lechuga, espinaca, acelga, cilantro, perejil</li>
            <li><strong>Hortalizas</strong> — tomate, cebolla, papa, zanahoria, calabacín, pimiento</li>
          </ul>
          <p>
            Separar la lista por grupos al escribirla evita un error común: acordarte de la fruta del postre y olvidar la hortaliza del almuerzo del lunes, porque las dos quedaron sueltas en la misma línea mental.
          </p>

          {/* ARMAR LISTA */}
          <div className="h2-img-block">
            <img
              src="https://images.pexels.com/photos/37321079/pexels-photo-37321079.jpeg?auto=compress&cs=tinysrgb&w=760&h=380"
              alt="Variedad colorida de verduras frescas exhibidas en un puesto de mercado"
              className="blog-inline-img"
              width="760"
              height="380"
              loading="lazy"
            />
            <p className="blog-img-credit">Foto: Muhamad Guruh Budi Hartono / Pexels</p>
          </div>

          <h2 id="armar-lista" className="img-above">Cómo armar la lista antes de ir al mercado</h2>

          <p>
            Las guías de organismos agrícolas sobre compra de frutas y hortalizas coinciden en el mismo primer paso, y no tiene nada que ver con el mercado —tiene que ver con tu propia cocina. Antes de anotar cualquier cosa, revisa lo que ya tienes en el frutero y en el cajón del refrigerador.
          </p>
          <p>
            Después de eso, piensa en lo que realmente vas a cocinar en los próximos días, no en una semana ideal que nunca pasa. Si la receta del jueves pide pimiento y el jueves nunca cocinas de verdad, ese pimiento se va a quedar ahí, perdiéndose sin servir para nada.
          </p>
          <p>
            Tercer paso: separa por grupo, igual que en las categorías de arriba. Organizar la lista así es la recomendación estándar contra el desperdicio, ya sea que compres en persona, en línea o con entrega a domicilio.
          </p>
          <p>
            Esto se vuelve mucho más simple cuando ya tienes armado un plan de comidas de la semana —la lista de frutas y verduras prácticamente sale sola de tu <a href="/es/funcionalidades/cardapio-semanal">menú semanal</a>, en lugar de nacer de cero cada vez que entras al mercado.
          </p>

          {/* ELEGIR FRESCURA */}
          <h2 id="elegir-frescura">Cómo elegir con frescura en el mercado</h2>

          <p>
            Un buen precio no compensa una fruta marchita. Tres sentidos resuelven casi toda la elección: olor, firmeza y color.
          </p>
          <p>
            <strong>Frutas.</strong> La fruta madura huele a través de la cáscara, sin que tengas que acercarla a la nariz. Una cáscara opaca o con olor fermentado es señal de que ya pasó su punto. Presiona con cuidado: debe ceder apenas, no hundirse.
          </p>
          <p>
            <strong>Verduras de hoja.</strong> Una hoja fresca se quiebra con un crujido seco al doblarla. Si se dobla sin resistencia, ya perdió agua y va a durar menos en casa de lo que parece en el puesto.
          </p>
          <p>
            <strong>Hortalizas.</strong> Color uniforme, cáscara firme y sin manchas oscuras concentradas. Un tomate con un punto blando ya empezó a dañarse por dentro, aunque el resto se vea bien.
          </p>
          <p>
            Un truco que casi nadie te dice: levanta la pieza y siente el peso. Lo más pesado para su tamaño suele tener más agua y menos fibra formada —casi siempre está más fresco que el vecino más liviano y arrugado.
          </p>

          {/* CUÁNTO COMPRAR */}
          <h2 id="cuanto-comprar">Cuánto comprar sin desperdiciar</h2>

          <p>
            La FAO estima que en América Latina se pierde o desperdicia una porción considerable de las frutas y verduras producidas antes de llegar a la mesa, y buena parte de eso empieza en casa, con compras sin un plan de uso real. Las frutas y verduras son el grupo más sensible a esto, porque son lo primero que se daña.
          </p>
          <p>
            La regla práctica: compra para 3-4 días, no para la semana entera de una sola vez. Ir al mercado dos o tres veces por semana suele desperdiciar menos que hacer una sola compra gigante al mes, porque la fruta y la verdura pierden calidad rápido fuera del puesto.
          </p>
          <p>
            Esto parece dar más trabajo. En la práctica, es lo contrario: menos sobras en el refrigerador significa menos tomate blando olvidado detrás del frasco de mayonesa, descubierto solo cuando el olor lo delata.
          </p>
          <p>
            Para calcular la cantidad, piensa en porciones por comida, no en kilos redondos. Una lechuga entera rinde 3-4 porciones de ensalada —en una casa de dos personas, media lechuga se queda ahí marchitándose antes del fin de semana.
          </p>

          {/* CÓMO GUARDAR */}
          <div className="h2-img-block">
            <img
              src="https://images.pexels.com/photos/4443442/pexels-photo-4443442.jpeg?auto=compress&cs=tinysrgb&w=760&h=380"
              alt="Variedad de frutas y verduras frescas organizadas dentro del refrigerador"
              className="blog-inline-img"
              width="760"
              height="380"
              loading="lazy"
            />
            <p className="blog-img-credit">Foto: Polina Tankilevitch / Pexels</p>
          </div>

          <h2 id="como-guardar" className="img-above">Cómo guardarlas al llegar a casa</h2>

          <p>
            No todo lo que compras en esta sección va al refrigerador. El plátano, el tomate, la papa, la cebolla y el ajo quedan mejor fuera, en un lugar fresco, ventilado y sin luz directa. El frío cambia su textura y, en el caso del plátano y el tomate, frena la maduración de forma que ya no se recupera después.
          </p>
          <p>
            El resto —hojas verdes, la mayoría de las hortalizas, fruta ya madura— va al cajón correcto del refrigerador. Para quien quiera entender zona por zona, hay una guía completa sobre <a href="/es/blog/como-organizar-a-despensa">cómo organizar la despensa</a> y el refrigerador juntos.
          </p>
          <p>
            Un detalle que explica la mitad de los marchitamientos prematuros: la manzana, el plátano y el aguacate liberan gas etileno y acelera la maduración de lo que está cerca. Una lechuga al lado de un aguacate maduro se marchita en la mitad del tiempo. Separarlos en el refrigerador da varios días extra de vida útil a casi todo.
          </p>
          <p>
            Con la <a href="/es/funcionalidades/despensa">despensa</a> al día, es fácil ver qué falta antes de salir de casa —y la próxima <a href="/es/funcionalidades/lista-de-compras">lista de compras</a> de frutas y verduras ya sale sabiendo exactamente qué necesita llevar.
          </p>

          {/* FAQ */}
          <h2 id="faq">Preguntas frecuentes sobre la lista de frutas y verduras</h2>
          <ul className="faq-list">
            <li className="faq-item">
              <p className="faq-q">¿Qué entra en la lista de frutas y verduras?</p>
              <p className="faq-a">
                Frutas, verduras y hortalizas frescas —lo que se daña en días, no en meses. El tomate, la cebolla, la papa, la lechuga, el plátano y la naranja entran. Las conservas, los granos secos y los congelados van en la despensa, no aquí.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">¿Cuál es el orden correcto para armar la lista?</p>
              <p className="faq-a">
                Primero revisa lo que ya tienes en casa. Después piensa en lo que vas a cocinar en los próximos días, no en el mes entero. Por último, agrupa por categoría —frutas, verduras, hortalizas— para no olvidar nada y comprar más rápido.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">¿Qué frutas y verduras no deben ir al refrigerador?</p>
              <p className="faq-a">
                El plátano, el tomate, la papa, la cebolla y el ajo quedan mejor fuera. El frío cambia su textura y, en el caso del plátano y el tomate, frena la maduración de forma definitiva. Déjalos en un lugar fresco y ventilado, sin luz directa.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">¿Cómo saber si una fruta o verdura está fresca en el mercado?</p>
              <p className="faq-a">
                El olor, la firmeza y el color resuelven casi todo. La fruta madura huele a través de la cáscara. Una hoja fresca se quiebra con un crujido seco. El color uniforme y vivo indica cosecha reciente —una mancha oscura es señal de que ya empezó a dañarse.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">¿Cuánta fruta y verdura comprar para no desperdiciar?</p>
              <p className="faq-a">
                Compra para 3-4 días, no para toda la semana de una sola vez. Ir al mercado dos o tres veces por semana, en vez de hacer una compra enorme al mes, reduce lo que se queda olvidado y se pudre en el refrigerador.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">¿Se pueden llevar frutas y verduras en la misma bolsa?</p>
              <p className="faq-a">
                En el carrito, sin problema. En casa, mejor guardarlas por separado. La manzana, el plátano y el aguacate liberan etileno y aceleran la maduración de lo que está cerca, incluidas las hojas verdes, que se marchitan más rápido junto a esa fruta.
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
            <h2>Frutas y verduras sin tenerlo que memorizar. Lista lista antes de salir.</h2>
            <p>
              Con Mise ves qué falta en la <a href="/es/funcionalidades/despensa">despensa</a> antes de ir al mercado —y tu{' '}
              <a href="/es/funcionalidades/lista-de-compras">lista de compras</a> sale organizada por categoría, sin olvidar nada.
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
