import RevealObserver from '../../../../components/RevealObserver'
import { BrandIcon } from '../../../../components/Icon'
import SiteNav from '../../../../components/SiteNav'

export const metadata = {
  title: 'Chalote: qué es y en qué se diferencia de la cebolla',
  description: 'El chalote es un pariente de la cebolla, más suave, dulce y bastante más caro. Cómo se diferencia de la cebolla y el cebollín, y cuándo usarlo de verdad.',
  alternates: {
    canonical: 'https://www.miseemcasa.com.br/es/blog/chalota',
    languages: {
      pt: 'https://www.miseemcasa.com.br/pt/blog/chalota',
      en: 'https://www.miseemcasa.com.br/en/blog/chalota',
      es: 'https://www.miseemcasa.com.br/es/blog/chalota',
      'x-default': 'https://www.miseemcasa.com.br/pt/blog/chalota',
    },
  },
  openGraph: {
    title: 'Chalote: qué es y en qué se diferencia de la cebolla',
    description: 'El chalote es un pariente de la cebolla, más suave, dulce y bastante más caro. Cómo se diferencia de la cebolla y el cebollín, y cuándo usarlo de verdad.',
    type: 'article',
    url: 'https://www.miseemcasa.com.br/es/blog/chalota',
    images: [
      {
        url: 'https://images.pexels.com/photos/37321079/pexels-photo-37321079.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630',
        width: 1200,
        height: 630,
        alt: 'Variedad de hortalizas frescas en un puesto de mercado al aire libre — la misma familia de vegetales a la que pertenece el chalote',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Chalote: qué es y en qué se diferencia de la cebolla',
    description: 'El chalote es un pariente de la cebolla, más suave, dulce y bastante más caro. Cómo se diferencia de la cebolla y el cebollín, y cuándo usarlo de verdad.',
    images: ['https://images.pexels.com/photos/37321079/pexels-photo-37321079.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630'],
  },
}

export const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: '¿El chalote es lo mismo que la cebolla?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Botánicamente sí: el chalote es una variedad de la misma especie que la cebolla común (Allium cepa), no una planta distinta. Pero en la cocina se comporta diferente: es más pequeño, crece en racimos como el ajo, tiene sabor más suave y dulce, y cuesta más caro. Por eso conviene tratarlo como un ingrediente aparte, aunque sea pariente cercano.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Puedo sustituir el chalote por cebolla en una receta?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Sí, en la mayoría de los casos. Usa cerca de la mitad de la cantidad de cebolla picada fina, ya que su sabor es más fuerte. El resultado cambia un poco —se pierde la dulzura y la sutileza que aporta el chalote— pero funciona bien en sofritos, salsas y guisos. En vinagretas o preparaciones crudas, donde el chalote es protagonista, el cambio se nota más.',
      },
    },
    {
      '@type': 'Question',
      name: '¿El chalote es más caro que la cebolla?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Sí, bastante más. Es un producto de nicho en la mayoría de los países de la región, con menor oferta y producción local limitada, lo que sube el precio. Mientras la cebolla común cuesta poco el kilo, el chalote suele costar varias veces más. Por eso la mayoría lo usa en poca cantidad, como toque final, y no como base del sofrito de todos los días.',
      },
    },
    {
      '@type': 'Question',
      name: '¿El chalote engorda más que la cebolla?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Por peso, el chalote tiene más calorías y azúcar que la cebolla común —cerca de 72 kcal por 100g frente a 40 kcal de la cebolla. Pero la cantidad que se usa en una receta es pequeña, normalmente una o dos unidades picadas. A esa escala, la diferencia calórica es insignificante frente al resto del plato.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Dónde se compra el chalote?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Los supermercados más grandes suelen tenerlo en la sección de frutas y verduras, generalmente en malla o bandeja pequeña, cerca de la cebolla y el ajo. Los mercados locales y tiendas especializadas suelen tener más regularidad que el supermercado de barrio. Si no lo encuentras, vale la pena preguntar —muchos lo consiguen por encargo.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Cómo se guarda el chalote para que dure más?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Igual que la cebolla: en un lugar seco, ventilado y lejos de la luz directa, fuera del refrigerador. No lo guardes cerca de la papa —la humedad que suelta la echa a perder más rápido. Guardado así, dura entre tres y cuatro semanas. Una vez cortado, va al refrigerador en un recipiente cerrado y se usa en un máximo de tres días.',
      },
    },
  ],
}

export const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'Chalote: qué es y en qué se diferencia de la cebolla',
  description: 'El chalote es un pariente de la cebolla, más suave, dulce y bastante más caro. Cómo se diferencia de la cebolla y el cebollín, y cuándo usarlo de verdad.',
  image: 'https://images.pexels.com/photos/37321079/pexels-photo-37321079.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630',
  datePublished: '2026-09-14',
  dateModified: '2026-09-14',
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
    '@id': 'https://www.miseemcasa.com.br/es/blog/chalota',
  },
}

export const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.miseemcasa.com.br' },
    { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://www.miseemcasa.com.br/es/blog' },
    { '@type': 'ListItem', position: 3, name: 'Chalote', item: 'https://www.miseemcasa.com.br/es/blog/chalota' },
  ],
}

export default function ChaloteEs() {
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
            <li className="breadcrumb-current" aria-current="page">Chalote</li>
          </ol>
        </nav>

        <div className="blog-header reveal">
          <div className="blog-meta">
            <span className="blog-meta-author">Gus</span>
            <span className="blog-meta-sep">·</span>
            <time className="blog-date" dateTime="2026-09-14">14 sep. 2026</time>
            <span className="blog-meta-sep">·</span>
            <span className="blog-read">7 min de lectura</span>
            <span className="blog-meta-sep">·</span>
            <a href="/es/blog" className="blog-meta-link">Blog</a>
          </div>

          <h1 className="blog-h1">
            Chalote: por qué cuesta más caro que la cebolla, y cuándo vale la pena usarlo
          </h1>
          <p className="blog-desc">
            Toda receta afrancesada pide chalote bien picadito. Casi ninguna explica qué lo hace distinto de la cebolla de siempre, ni por qué cuesta varias veces más en el mercado. Aquí va lo esencial: qué es, cuándo realmente cambia el plato y cuándo la cebolla de toda la vida hace el mismo trabajo por menos.
          </p>

          <div className="answer-box">
            <p>
              <strong>El chalote</strong> es una hortaliza de la misma especie que la cebolla (<em>Allium cepa</em>), pero de una variedad distinta —más pequeño, con cáscara color cobre y pulpa con vetas moradas por dentro.
              Crece en racimos, como el ajo, y tiene sabor más suave, dulce y con un toque que recuerda al ajo.
              Es más caro y delicado que la cebolla común, lo cual tiene sentido: úsalo cuando el plato pida sutileza, no en cualquier sofrito del día a día.
            </p>
          </div>

          <img
            src="https://images.pexels.com/photos/37321079/pexels-photo-37321079.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630"
            alt="Variedad de hortalizas frescas en un puesto de mercado al aire libre — la misma familia de vegetales a la que pertenece el chalote"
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
              <li><a href="#que-es">Qué es el chalote</a></li>
              <li><a href="#diferencia-cebolla">Chalote o cebolla: cuál es la diferencia</a></li>
              <li><a href="#chalote-cebollin">Chalote y cebollín: la confusión de nombres según el país</a></li>
              <li><a href="#beneficios">Beneficios y valor nutricional</a></li>
              <li><a href="#como-usar">Cómo usar el chalote en la cocina</a></li>
              <li><a href="#comprar-guardar">Cómo comprarlo y guardarlo</a></li>
              <li><a href="#faq">Preguntas frecuentes</a></li>
            </ol>
          </nav>

          {/* QUÉ ES */}
          <div className="h2-img-block">
            <img
              src="https://images.pexels.com/photos/33214226/pexels-photo-33214226.jpeg?auto=compress&cs=tinysrgb&w=760&h=380"
              alt="Vegetales frescos exhibidos en la góndola de un supermercado — la familia allium a la que pertenece el chalote"
              className="blog-inline-img"
              width="760"
              height="380"
              loading="lazy"
            />
            <p className="blog-img-credit">Foto: 阿凯 AARONK / Pexels</p>
          </div>

          <h2 id="que-es" className="img-above">Qué es el chalote</h2>

          <p>
            El chalote (<em>Allium cepa</em> var. <em>aggregatum</em>) pertenece a la misma especie botánica que la cebolla común: no es una planta distinta, es una variedad de ella. Mucha gente cree que es un pariente lejano de la cebolla; en realidad, comparten el mismo origen genético.
          </p>
          <p>
            Lo que cambia es cómo crece y el resultado final. La cebolla crece como un bulbo único. El chalote crece en racimos —parecido al{' '}
            <a href="/es/blog/o-que-e-alho">ajo</a>, que se divide en varios dientes dentro de una misma cabeza. Cada bulbo de chalote es pequeño y alargado, con cáscara fina color cobre o bronce y pulpa blanca con vetas moradas por dentro.
          </p>
          <p>
            El sabor es donde se nota la diferencia de verdad. Es más suave que la cebolla común, más dulce, con un toque que recuerda un poco al ajo sin ser picante. Donde la cebolla domina el plato, el chalote se mezcla: queda de fondo en vez de imponerse sobre los demás ingredientes.
          </p>
          <p>
            En la región aparece sobre todo en recetas de inspiración francesa —salsas, vinagretas, mantequillas compuestas— y en la cocina del sudeste asiático, donde el chalote frito y crocante es casi un condimento aparte. Fuera de esos contextos, todavía no es un ingrediente habitual en la mayoría de las cocinas de casa.
          </p>

          {/* DIFERENCIA CEBOLLA */}
          <h2 id="diferencia-cebolla">Chalote o cebolla: cuál es la diferencia</h2>

          <p>
            Además del sabor, hay tres cosas que separan al chalote de la cebolla en la práctica: tamaño, textura y precio. El chalote es mucho más pequeño —del tamaño de un diente de ajo grande— y más firme, con menos agua en su composición. Eso hace que se dore más rápido en la sartén y caramelice con más facilidad, sin soltar tanto líquido como la cebolla.
          </p>
          <p>
            El precio es la diferencia que más se nota en el bolsillo. Es un producto de nicho en buena parte de la región, con menor producción local y poca oferta en el supermercado de barrio. El resultado es un precio por kilo que suele ser varias veces más alto que el de la cebolla común —el tipo de ingrediente que compras en poca cantidad para una receta puntual, no por bolsa.
          </p>
          <p>
            Esa combinación de precio alto y sabor sutil explica por qué el chalote casi nunca reemplaza a la cebolla en el sofrito diario. Entra en juego cuando el plato necesita algo más fino —una salsa, una vinagreta, un toque final— no como base del condimento de todos los días.
          </p>

          {/* CHALOTE VS CEBOLLÍN */}
          <h2 id="chalote-cebollin">Chalote y cebollín: la confusión de nombres según el país</h2>

          <p>
            El nombre "chalote" ya genera confusión por sí solo. Se ha visto escrito como "echalote" o "escalonia" en algunas recetas traducidas, y son formas distintas de nombrar la misma hortaliza. Eso no es lo complicado.
          </p>
          <p>
            La confusión de verdad está con la cebolla de tallo verde, que cambia de nombre según el país: cebollín en varios países, cebolleta en otros, cebolla de verdeo en el Río de la Plata, cebolla cambray en México y Centroamérica. Sea cual sea el nombre local, es una planta distinta del chalote: se cosecha joven, antes de formar un bulbo maduro, y tiene un tallo verde comestible pegado a una base blanca pequeña. El chalote se cosecha maduro, como la cebolla, sin ninguna parte verde.
          </p>
          <p>
            Regla práctica, sin importar el país: si la receta pide picar el tallo verde, se refiere a la cebolla de tallo verde, no al chalote. Si pide solo el bulbo, maduro y seco por fuera, es chalote. Confundirlos cambia el resultado —la cebolla de tallo tiene sabor fresco y ligero, el chalote se vuelve dulce y concentrado al cocinarse.
          </p>

          {/* BENEFICIOS */}
          <div className="h2-img-block">
            <img
              src="https://images.pexels.com/photos/5427305/pexels-photo-5427305.jpeg?auto=compress&cs=tinysrgb&w=760&h=380"
              alt="Una persona picando vegetales frescos en la cocina durante la preparación de una comida"
              className="blog-inline-img"
              width="760"
              height="380"
              loading="lazy"
            />
            <p className="blog-img-credit">Foto: Amina Filkins / Pexels</p>
          </div>

          <h2 id="beneficios" className="img-above">Beneficios y valor nutricional</h2>

          <p>
            Por peso, el chalote tiene más nutrientes concentrados que la cebolla común —tiene sentido, ya que tiene menos agua en su composición. Cien gramos de chalote aportan cerca de 72 kcal, frente a las 40 kcal de la cebolla amarilla. También tiene más carbohidrato y más azúcar natural, lo que explica su sabor más dulce, un patrón parecido al que se ve en la{' '}
            <a href="/es/blog/beneficios-da-cebola-roxa">cebolla morada</a>, otro pariente cercano de la familia allium.
          </p>
          <ul className="item-list">
            <li><strong>Quercetina</strong> — antioxidante presente en toda la familia allium, en mayor concentración en el chalote que en la cebolla común</li>
            <li><strong>Vitamina B6</strong> — involucrada en el metabolismo de proteínas y en la producción de neurotransmisores</li>
            <li><strong>Manganeso</strong> — mineral usado en la formación ósea y el metabolismo energético</li>
            <li><strong>Folato</strong> — presente en cantidad modesta, pero relevante sumado a otras fuentes de la dieta</li>
          </ul>
          <p>
            La advertencia de siempre aplica aquí: nadie come 100g de chalote de una sentada. La cantidad que se usa en una receta normal es de una o dos unidades pequeñas, picadas. A esa escala, la ganancia nutricional es más simbólica que real —el valor del chalote está en el sabor que aporta, no en una tabla nutricional.
          </p>

          {/* CÓMO USAR */}
          <h2 id="como-usar">Cómo usar el chalote en la cocina</h2>

          <p>
            El chalote funciona mejor en preparaciones donde el sabor de cebolla cruda o poco cocida necesita quedar sutil, no ser el protagonista.
          </p>
          <p>
            <strong>Vinagretas y salsas frías.</strong> Pícalo bien fino y mézclalo directo con vinagre, mostaza y aceite de oliva. Su sabor suave no domina la ensalada como lo haría la cebolla cruda. Es el uso más clásico del chalote —casi toda vinagreta francesa lo lleva.
          </p>
          <p>
            <strong>Salsas con mantequilla.</strong> Sofrito en mantequilla hasta quedar translúcido, se convierte en la base de salsas como el beurre blanc. Se dora rápido por tener poca agua, así que hay que vigilarlo para que no se pase de punto.
          </p>
          <p>
            <strong>Chalote frito crocante.</strong> Cortado en láminas finas y frito en aceite hasta dorar, se convierte en un topping crocante típico de la cocina del sudeste asiático —usado sobre arroz, sopas y verduras salteadas. Guardado en un recipiente cerrado, dura varios días.
          </p>
          <p>
            <strong>Carnes al horno.</strong> Cortado en cuartos u octavos, aguanta bien el horno fuerte sin deshacerse como lo haría la cebolla picada. Combina bien con pollo asado y verduras al horno.
          </p>
          <p>
            <strong>Cuándo no vale la pena usarlo.</strong> En el sofrito base del arroz, los frijoles o la mayoría de los guisos diarios, la cebolla común hace el mismo trabajo por una fracción del precio. Guarda el chalote para los platos donde su sutileza realmente se nota.
          </p>

          {/* COMPRAR Y GUARDAR */}
          <h2 id="comprar-guardar">Cómo comprar y guardar el chalote</h2>

          <p>
            El chalote aparece en la sección de frutas y verduras de los supermercados más grandes, casi siempre en malla o bandeja pequeña, cerca de la cebolla y el ajo. Los mercados locales y tiendas especializadas suelen tenerlo con más regularidad que el supermercado de barrio.
          </p>
          <p>
            A la hora de elegirlo, busca bulbos firmes, sin partes blandas ni brotes. La cáscara debe estar seca e intacta —cáscara húmeda o con moho es señal de que ya pasó su punto.
          </p>
          <p>
            Guárdalo igual que la cebolla: en un lugar seco, ventilado, lejos de la luz directa y fuera del refrigerador. Evita dejarlo cerca de la papa —la humedad que suelta la papa lo echa a perder más rápido. Guardado así, dura entre tres y cuatro semanas.
          </p>
          <p>
            Una vez cortado, va al refrigerador en un recipiente cerrado y dura hasta tres días. En la{' '}
            <a href="/es/funcionalidades/despensa">despensa</a>, el chalote va bien junto a la cebolla y el ajo, en un rincón ventilado y sin luz directa.
          </p>

          {/* FAQ */}
          <h2 id="faq">Preguntas frecuentes sobre el chalote</h2>
          <ul className="faq-list">
            <li className="faq-item">
              <p className="faq-q">¿El chalote es lo mismo que la cebolla?</p>
              <p className="faq-a">
                Botánicamente sí —es una variedad de la misma especie que la cebolla común, no una planta distinta. En la cocina se comporta diferente: más pequeño, crece en racimos como el ajo, sabor más suave y dulce, y más caro.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">¿Puedo sustituir el chalote por cebolla en una receta?</p>
              <p className="faq-a">
                Sí, en la mayoría de los casos. Usa cerca de la mitad de la cantidad de cebolla picada fina, ya que su sabor es más fuerte. Cambia un poco la sutileza del plato, pero funciona bien en sofritos, salsas y guisos.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">¿El chalote es más caro que la cebolla?</p>
              <p className="faq-a">
                Sí, bastante más. Es un producto de nicho en la región, con menor oferta y producción local limitada. Suele costar varias veces más que la cebolla común por kilo —por eso se usa en poca cantidad, como toque final.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">¿El chalote engorda más que la cebolla?</p>
              <p className="faq-a">
                Por peso, sí tiene más calorías y azúcar —cerca de 72 kcal por 100g frente a 40 kcal de la cebolla. Pero como la cantidad usada en una receta es pequeña, la diferencia calórica real es insignificante.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">¿Dónde se compra el chalote?</p>
              <p className="faq-a">
                Los supermercados más grandes suelen tenerlo en frutas y verduras, cerca de la cebolla y el ajo. Los mercados locales y tiendas especializadas tienen más regularidad que el supermercado de barrio. Vale la pena preguntar si no lo encuentras.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">¿Cómo se guarda el chalote para que dure más?</p>
              <p className="faq-a">
                Igual que la cebolla: lugar seco, ventilado, lejos de la luz y fuera del refrigerador. No lo guardes cerca de la papa. Así dura entre tres y cuatro semanas. Una vez cortado, va al refrigerador en un recipiente cerrado y se usa en máximo tres días.
              </p>
            </li>
          </ul>

          <div className="blog-author">
            <div className="blog-author-info">
              <p className="blog-author-name">Gus</p>
              <p className="blog-author-bio">
                Fundador de Mise. Hace las compras cada semana y todavía se le olvida algún ingrediente.
                Construyó la app para resolver el problema que él mismo tenía en la cocina.
              </p>
            </div>
          </div>

          <div className="blog-cta reveal">
            <p className="blog-cta-title">Chalote en la despensa. Cebolla también. Lista lista para cuando se acabe.</p>
            <p className="blog-cta-desc">
              Con Mise sabes qué tienes en la <a href="/es/funcionalidades/despensa">despensa</a> antes de ir al súper —y armas la{' '}
              <a href="/es/funcionalidades/lista-de-compras">lista de compras</a> sin olvidar lo que se acabó.
            </p>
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
          <nav className="footer-links" aria-label="Enlaces del pie de página">
            <a href="/es/blog" className="footer-link">Blog</a>
            <a href="/es/funcionalidades" className="footer-link">Funcionalidades</a>
          </nav>
        </div>
      </footer>
    </>
  )
}
