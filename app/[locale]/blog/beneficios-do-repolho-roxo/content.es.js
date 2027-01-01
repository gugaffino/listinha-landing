import RevealObserver from '../../../../components/RevealObserver'
import { BrandIcon } from '../../../../components/Icon'
import SiteNav from '../../../../components/SiteNav'

export const metadata = {
  title: 'Beneficios del repollo morado: nutrientes, uso y guardado',
  description: 'El repollo morado tiene antocianinas, vitamina C y fibra. Descubre los beneficios reales, si es mejor crudo o cocido, cómo usarlo en la cocina y conservarlo.',
  alternates: {
    canonical: 'https://www.miseemcasa.com.br/es/blog/beneficios-do-repolho-roxo',
    languages: {
      pt: 'https://www.miseemcasa.com.br/pt/blog/beneficios-do-repolho-roxo',
      en: 'https://www.miseemcasa.com.br/en/blog/beneficios-do-repolho-roxo',
      es: 'https://www.miseemcasa.com.br/es/blog/beneficios-do-repolho-roxo',
      'x-default': 'https://www.miseemcasa.com.br/pt/blog/beneficios-do-repolho-roxo',
    },
  },
  openGraph: {
    title: 'Beneficios del repollo morado: nutrientes, uso y guardado',
    description: 'El repollo morado tiene antocianinas, vitamina C y fibra. Descubre los beneficios reales, si es mejor crudo o cocido, cómo usarlo en la cocina y conservarlo.',
    type: 'article',
    url: 'https://www.miseemcasa.com.br/es/blog/beneficios-do-repolho-roxo',
    images: [
      {
        url: 'https://images.pexels.com/photos/37321079/pexels-photo-37321079.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630',
        width: 1200,
        height: 630,
        alt: 'Puesto de mercado con vegetales frescos y coloridos, incluyendo hojas verdes y verduras variadas',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Beneficios del repollo morado: nutrientes, uso y guardado',
    description: 'El repollo morado tiene antocianinas, vitamina C y fibra. Descubre los beneficios reales, si es mejor crudo o cocido, cómo usarlo en la cocina y conservarlo.',
    images: ['https://images.pexels.com/photos/37321079/pexels-photo-37321079.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630'],
  },
}

export const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: '¿El repollo morado tiene carbohidratos?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Tiene, pero pocos: alrededor de 7g de carbohidratos por cada 100g, la mayoría en forma de fibra. Una taza picada (unos 90g) tiene menos de 30 calorías. No es una verdura que pese en la cuenta de carbohidratos del día, ni siquiera en dietas más estrictas.',
      },
    },
    {
      '@type': 'Question',
      name: '¿El repollo morado es mejor crudo o cocido?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Depende de lo que busques. Crudo y bien picado, conserva más vitamina C y mantiene la textura crujiente. Cocido por poco tiempo, queda más suave y el sabor picante baja, pero pierde parte de la vitamina C con el calor. Ninguno de los dos está mal: crudo para quien prefiere lo crujiente, cocido rápido para quien lo encuentra pesado de masticar o digerir crudo.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Cuánto dura el repollo morado en el refrigerador?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Entero y sin cortar, de 3 a 4 semanas en el cajón de verduras, envuelto en plástico o en una bolsa reutilizable. Picado o cortado, dura de 4 a 6 días en un recipiente cerrado. Aguanta bastante más que la mayoría de las verduras frescas, lo que lo hace ideal si haces mercado una vez por semana.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Por qué el repollo morado cambia de color al cocinarlo?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Es química, no que se haya echado a perder. El pigmento antocianina cambia de color según el pH: se vuelve más azulado en agua alcalina y más rosado o rojizo en agua ácida. Un chorrito de vinagre o limón en el agua de cocción mantiene el morado estable. Sin ácido, puede salir de la olla con un tono azul grisáceo, raro de ver pero seguro de comer.',
      },
    },
    {
      '@type': 'Question',
      name: '¿El repollo morado y el repollo verde tienen los mismos beneficios?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Casi. Ambos tienen cantidades parecidas de fibra, vitamina C y vitamina K. La diferencia es la antocianina, el pigmento responsable del color morado y del antioxidante extra, que el repollo verde no tiene. Fuera de eso, elige el que esté más fresco o el que pida la receta.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Se puede congelar el repollo morado?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Se puede, pero la textura cambia. Congelado crudo, queda blando y aguado al descongelar, sirve para sopa o salteado, no para ensalada. Antes de congelarlo, escáldalo 1-2 minutos en agua hirviendo, enfríalo en agua con hielo y sécalo bien. Así dura hasta 10-12 meses en el congelador.',
      },
    },
    {
      '@type': 'Question',
      name: '¿El repollo morado engorda?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'No, es una de las verduras con menos calorías que existen: menos de 30 calorías por taza picada. Lo que engorda es lo que lo acompaña, como el exceso de mayonesa en una ensalada o demasiado aceite en el salteado. El repollo en sí ayuda a sentir saciedad con pocas calorías gracias a la fibra.',
      },
    },
  ],
}

export const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'Beneficios del repollo morado: nutrientes, uso y guardado',
  description: 'El repollo morado tiene antocianinas, vitamina C y fibra. Descubre los beneficios reales, si es mejor crudo o cocido, cómo usarlo en la cocina y conservarlo.',
  image: 'https://images.pexels.com/photos/37321079/pexels-photo-37321079.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630',
  datePublished: '2027-01-01',
  dateModified: '2027-01-01',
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
    '@id': 'https://www.miseemcasa.com.br/es/blog/beneficios-do-repolho-roxo',
  },
}

export const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.miseemcasa.com.br' },
    { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://www.miseemcasa.com.br/es/blog' },
    { '@type': 'ListItem', position: 3, name: 'Beneficios del repollo morado', item: 'https://www.miseemcasa.com.br/es/blog/beneficios-do-repolho-roxo' },
  ],
}

export default function RepolhoRoxoEs() {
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
            <li className="breadcrumb-current" aria-current="page">Beneficios del repollo morado</li>
          </ol>
        </nav>

        <div className="blog-header reveal">
          <div className="blog-meta">
            <span className="blog-meta-author">Gus</span>
            <span className="blog-meta-sep">·</span>
            <time className="blog-date" dateTime="2027-01-01">1 ene. 2027</time>
            <span className="blog-meta-sep">·</span>
            <span className="blog-read">7 min de lectura</span>
            <span className="blog-meta-sep">·</span>
            <a href="/es/blog" className="blog-meta-link">Blog</a>
          </div>

          <h1 className="blog-h1">
            Repollo morado: qué tiene de bueno y cómo aprovecharlo en la cocina
          </h1>
          <p className="blog-desc">
            Se ve precioso en el mercado, nadie sabe muy bien qué hacer con él más allá de la ensalada, y termina olvidado en el cajón hasta que se ablanda. El repollo morado aguanta semanas en el refrigerador, cuesta poco y rinde más de lo que parece. Aquí está lo que realmente tiene y cómo usarlo sin desperdiciar la mitad.
          </p>

          <div className="answer-box">
            <p>
              <strong>El repollo morado</strong> es rico en antocianinas —el pigmento que le da el color morado y que funciona como antioxidante— además de vitamina C, vitamina K y fibra, con menos de 30 calorías por taza picada.
              Crudo, conserva más vitamina C; cocido por poco tiempo, queda más suave y pierde parte de ese sabor picante.
              Guardado entero en el refrigerador, dura de 3 a 4 semanas sin perder calidad.
            </p>
          </div>

          <img
            src="https://images.pexels.com/photos/37321079/pexels-photo-37321079.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630"
            alt="Puesto de mercado con vegetales frescos y coloridos, incluyendo hojas verdes y verduras variadas"
            className="blog-hero-img"
            width="1200"
            height="630"
            loading="eager"
          />
          <p className="blog-img-credit">Foto: Muhamad Guruh Budi Hartono / Pexels</p>
        </div>

        <article className="prose">

          <nav className="toc" aria-label="Índice del artículo">
            <p className="toc-title">En este artículo</p>
            <ol className="toc-list">
              <li><a href="#que-es">Qué es el repollo morado</a></li>
              <li><a href="#beneficios">Beneficios con evidencia</a></li>
              <li><a href="#crudo-o-cocido">Crudo o cocido: cuál es mejor</a></li>
              <li><a href="#como-usar">Cómo usarlo en la cocina</a></li>
              <li><a href="#como-guardar">Cómo comprarlo y guardarlo</a></li>
              <li><a href="#faq">Preguntas frecuentes</a></li>
            </ol>
          </nav>

          {/* QUÉ ES */}
          <div className="h2-img-block">
            <img
              src="https://images.pexels.com/photos/33214226/pexels-photo-33214226.jpeg?auto=compress&cs=tinysrgb&w=760&h=380"
              alt="Vegetales verdes frescos rociados con agua en una góndola de supermercado"
              className="blog-inline-img"
              width="760"
              height="380"
              loading="lazy"
            />
            <p className="blog-img-credit">Foto: 阿凯 AARONK / Pexels</p>
          </div>

          <h2 id="que-es" className="img-above">Qué es el repollo morado</h2>

          <p>
            El repollo morado (<em>Brassica oleracea</em> var. <em>capitata f. rubra</em>), también llamado col morada o col lombarda según la región, es la misma especie que el repollo verde común: la misma familia de las crucíferas que incluye el brócoli, la coliflor y la col rizada. La diferencia está en el pigmento: donde el repollo verde tiene clorofila, el morado tiene antocianinas, el mismo tipo de compuesto que colorea la uva, la berenjena y la remolacha.
          </p>
          <p>
            El color no es solo estético. La antocianina es un antioxidante de la familia de los flavonoides, y cuanto más intenso el morado, mayor suele ser su concentración —es el mismo pigmento detrás de los <a href="/es/blog/beneficios-da-cebola-roxa">beneficios de la cebolla morada</a>, la uva y la berenjena. El repollo morado tiene más de este pigmento que casi cualquier otra verdura común del mercado, y por eso aparece tanto en listas de "superalimentos", aunque en la práctica sea solo repollo.
          </p>
          <p>
            El sabor se parece al del repollo verde —ligeramente dulce en crudo, con un fondo picante que recorre a mostaza— pero es un poco más firme y cuesta más masticarlo. Esa textura es justamente la razón por la que mucha gente lo compra, lo pica para una ensalada y no va más allá, sin saber que rinde mucho más que eso.
          </p>
          <p>
            Se consigue todo el año en mercados y supermercados, y suele costar menos que el repollo verde simplemente porque se busca menos. Una cabeza mediana (entre 900g y 1kg) rinde bastante: una sola pieza cubre varias comidas, algo útil para quien hace mercado pensando en toda la semana.
          </p>

          {/* BENEFICIOS */}
          <div className="h2-img-block">
            <img
              src="https://images.pexels.com/photos/12955498/pexels-photo-12955498.jpeg?auto=compress&cs=tinysrgb&w=760&h=380"
              alt="Primer plano de vegetales frescos, incluyendo lechuga y remolacha, en un puesto de mercado"
              className="blog-inline-img"
              width="760"
              height="380"
              loading="lazy"
            />
            <p className="blog-img-credit">Foto: Atlantic Ambience / Pexels</p>
          </div>

          <h2 id="beneficios" className="img-above">Beneficios con evidencia</h2>

          <p>
            El repollo morado no es un medicamento, pero aporta nutrientes reales a un costo calórico bajo. Los puntos con más respaldo en investigación nutricional:
          </p>
          <p>
            <strong>Antioxidante.</strong> Las antocianinas neutralizan radicales libres y, en estudios observacionales, se asocian con menores marcadores de inflamación crónica. Es la razón principal por la que el repollo morado tiene más compuestos bioactivos que el verde, pese a ser casi idénticos en todo lo demás.
          </p>
          <p>
            <strong>Vitamina C.</strong> Una taza cruda (unos 90g) cubre buena parte de la recomendación diaria, incluso más que la misma cantidad de repollo verde. Esto ayuda a la inmunidad y a la absorción de hierro de otros alimentos comidos en la misma comida.
          </p>
          <p>
            <strong>Vitamina K.</strong> Importante para la coagulación de la sangre y la salud ósea. Quien toma anticoagulantes (como la warfarina) debe mantener un consumo estable de verduras ricas en vitamina K, incluido el repollo morado, y hablar con su médico sobre la dosis, no porque la verdura sea peligrosa, sino porque la vitamina K interactúa con el medicamento.
          </p>
          <p>
            <strong>Fibra y saciedad.</strong> Con pocas calorías y bastante fibra, ayuda a controlar el hambre sin pesar en la cuenta calórica del día. Es una verdura fácil de usar para dar volumen a un plato sin que se vuelva el plato entero.
          </p>
          <p>
            La salvedad de siempre: los estudios con dosis concentradas de antocianina usan extracto, no repollo de ensalada. Comer la verdura entera con regularidad aporta como parte de una alimentación variada, no reemplaza ningún medicamento ni resuelve por sí solo un problema de salud.
          </p>

          {/* CRUDO O COCIDO */}
          <h2 id="crudo-o-cocido">Crudo o cocido: cuál es mejor</h2>

          <p>
            La pregunta más común sobre el repollo morado no es "es saludable", es "cómo convierto esto en algo que vuelva a comer con gusto". La respuesta cambia según la preparación.
          </p>
          <p>
            Crudo y cortado bien fino, conserva más vitamina C —que se degrada con el calor— y mantiene la textura crujiente que funciona bien en ensaladas, tacos y bowls. También es la opción más rápida: sin estufa, sin sartén, solo cuchillo y tabla.
          </p>
          <p>
            Salteado o cocido por poco tiempo (5-8 minutos), el repollo morado se vuelve más suave y el sabor picante baja, quedando más parecido al repollo verde cocido. Pierde algo de vitamina C en el proceso, pero gana en digestibilidad: quien siente el crudo pesado en el estómago suele sentirse mejor con la versión cocida.
          </p>
          <p>
            Ninguno de los dos gana en todos los contextos. Crudo para quien quiere la textura crujiente y aprovechar al máximo la vitamina C. Cocido rápido para quien prefiere algo más suave, o para variar el <a href="/es/funcionalidades/cardapio-semanal">menú semanal</a> sin repetir siempre la misma ensalada.
          </p>

          {/* CÓMO USAR */}
          <h2 id="como-usar">Cómo usar el repollo morado en la cocina</h2>

          <p>
            El repollo morado entra en más recetas de las que su fama de "ingrediente de ensalada" sugiere.
          </p>
          <p>
            <strong>Ensalada clásica.</strong> Cortado bien fino, con zanahoria rallada, limón, un chorrito de aceite de oliva y sal. Déjalo reposar 10 minutos antes de servir: el ácido suaviza un poco la fibra y redondea el sabor.
          </p>
          <p>
            <strong>Salteado rápido.</strong> Cortado, en sartén con ajo, un poco de aceite y sal, 5-8 minutos a fuego medio. Funciona bien como acompañamiento de carne, pollo o pescado, y admite comino o pimienta negra sin perder su identidad.
          </p>
          <p>
            <strong>Encurtido casero.</strong> Cortado bien fino, cubierto con una mezcla simple de vinagre, agua, azúcar y sal, reposando en el refrigerador al menos 1 hora. Queda crujiente, ácido, y dura semanas en un frasco cerrado. Ideal para darle acidez a un sándwich o un taco.
          </p>
          <p>
            <strong>Sopas y caldos.</strong> Picado en trozos grandes, funciona bien en sopas de verduras o caldos sustanciosos: el calor prolongado lo ablanda bastante y tiñe el líquido de un tono morado interesante.
          </p>
          <p>
            <strong>Tacos y bowls.</strong> Crudo y cortado fino como topping, junto con aguacate, elote y una salsa a base de yogur. La textura y el color hacen que el plato se vea más elaborado de lo que en realidad costó hacerlo.
          </p>

          {/* CÓMO GUARDAR */}
          <h2 id="como-guardar">Cómo comprarlo y guardarlo</h2>

          <p>
            Al comprar, busca una cabeza firme y pesada para su tamaño, con las hojas bien cerradas y sin partes blandas o descoloridas en la base. Cuanto más firme se sienta al presionar levemente, más fresco está.
          </p>
          <p>
            Entero y sin cortar, el repollo morado es una de las verduras que más dura en el refrigerador: de 3 a 4 semanas en el cajón de verduras, envuelto en plástico o en una bolsa reutilizable. Es uno de los pocos productos que puedes comprar "para toda la semana" con poco riesgo real de desperdicio.
          </p>
          <p>
            Una vez cortado o picado, la cuenta cambia: dura de 4 a 6 días en un recipiente cerrado en el refrigerador. Si picas una cabeza entera de una vez, planea usarla en más de una comida esa semana; no se echa a perder de golpe, pero sí pierde textura crujiente con el tiempo.
          </p>
          <p>
            En la <a href="/es/funcionalidades/despensa">despensa digital</a>, vale la pena registrar el repollo morado junto con las demás verduras de refrigerador, así aparece en pantalla antes de ablandarse, en lugar de redescubrirlo en el cajón tres semanas después, detrás de la lechuga.
          </p>

          {/* FAQ */}
          <h2 id="faq">Preguntas frecuentes sobre el repollo morado</h2>
          <ul className="faq-list">
            <li className="faq-item">
              <p className="faq-q">¿El repollo morado tiene carbohidratos?</p>
              <p className="faq-a">
                Tiene, pero pocos: alrededor de 7g por cada 100g, la mayoría en fibra. Una taza picada tiene menos de 30 calorías, no pesa en la cuenta del día ni en dietas más estrictas.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">¿El repollo morado es mejor crudo o cocido?</p>
              <p className="faq-a">
                Crudo conserva más vitamina C y la textura crujiente. Cocido queda más suave y menos picante, pero pierde algo de vitamina con el calor. Ninguno de los dos está mal, depende de lo que busques en el plato.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">¿Cuánto dura el repollo morado en el refrigerador?</p>
              <p className="faq-a">
                Entero, de 3 a 4 semanas en el cajón de verduras. Cortado o picado, de 4 a 6 días en un recipiente cerrado. Es una de las verduras que más aguanta sin ablandarse.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">¿Por qué el repollo morado cambia de color al cocinarlo?</p>
              <p className="faq-a">
                Sí, y es normal. La antocianina reacciona al pH: se vuelve azulada en agua alcalina y más rosada en agua ácida. Un chorrito de vinagre o limón en la cocción mantiene el morado estable.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">¿El repollo morado y el repollo verde tienen los mismos beneficios?</p>
              <p className="faq-a">
                Casi. Ambos tienen fibra, vitamina C y vitamina K en cantidades parecidas. La diferencia es la antocianina del morado, que el verde no tiene. Fuera de eso, elige el que esté más fresco.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">¿Se puede congelar el repollo morado?</p>
              <p className="faq-a">
                Se puede, pero la textura cambia y queda mejor para sopa que para ensalada después de descongelar. Escáldalo 1-2 minutos antes de congelarlo y dura hasta 10-12 meses.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">¿El repollo morado engorda?</p>
              <p className="faq-a">
                No, tiene menos de 30 calorías por taza picada. Lo que engorda es lo que lo acompaña, como el exceso de mayonesa en la ensalada o demasiado aceite en el salteado.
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
                Fundador de Mise. Hace mercado cada semana y todavía se olvida de algún ingrediente.
                Creó la app para resolver el problema que él mismo tenía en su cocina.
              </p>
            </div>
          </div>

          <div className="blog-cta reveal">
            <h2>Repollo morado en la despensa. Sin ablandarse olvidado en el cajón.</h2>
            <p>
              Con Mise sabes qué tienes en la <a href="/es/funcionalidades/despensa">despensa</a> antes de ir al mercado —y armas la{' '}
              <a href="/es/funcionalidades/lista-de-compras">lista de compras</a> sin comprar lo que ya tienes en casa.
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
          <p className="footer-copy">© 2027 Mise. Hecho con cuidado en Brasil.</p>
          <a href="/es/blog" className="footer-link">Blog</a>
          <a href="/es/funcionalidades" className="footer-link">Funcionalidades</a>
        </div>
      </footer>
    </>
  )
}
