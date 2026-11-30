import RevealObserver from '../../../../components/RevealObserver'
import { BrandIcon } from '../../../../components/Icon'
import SiteNav from '../../../../components/SiteNav'

export const metadata = {
  title: 'Chalota: qué es, diferencia con la cebolla y cómo usarla',
  description: 'La chalota es una hortaliza de la familia de la cebolla, más pequeña, más suave y más cara. Aquí está la diferencia real, cuándo sustituirla y cómo guardarla.',
  alternates: {
    canonical: 'https://www.miseemcasa.com.br/es/blog/o-que-e-chalota',
    languages: {
      pt: 'https://www.miseemcasa.com.br/pt/blog/o-que-e-chalota',
      en: 'https://www.miseemcasa.com.br/en/blog/o-que-e-chalota',
      es: 'https://www.miseemcasa.com.br/es/blog/o-que-e-chalota',
      'x-default': 'https://www.miseemcasa.com.br/pt/blog/o-que-e-chalota',
    },
  },
  openGraph: {
    title: 'Chalota: qué es, diferencia con la cebolla y cómo usarla',
    description: 'La chalota es una hortaliza de la familia de la cebolla, más pequeña, más suave y más cara. Aquí está la diferencia real, cuándo sustituirla y cómo guardarla.',
    type: 'article',
    url: 'https://www.miseemcasa.com.br/es/blog/o-que-e-chalota',
    images: [
      {
        url: 'https://images.pexels.com/photos/37321079/pexels-photo-37321079.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630',
        width: 1200,
        height: 630,
        alt: 'Puesto de mercado con una variedad colorida de verduras y hortalizas frescas',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Chalota: qué es, diferencia con la cebolla y cómo usarla',
    description: 'La chalota es una hortaliza de la familia de la cebolla, más pequeña, más suave y más cara. Aquí está la diferencia real, cuándo sustituirla y cómo guardarla.',
    images: ['https://images.pexels.com/photos/37321079/pexels-photo-37321079.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630'],
  },
}

export const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: '¿La chalota es lo mismo que la cebolla?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'No, pero son parientes cercanas. La chalota (Allium cepa var. aggregatum) y la cebolla común son de la misma familia botánica, pero la chalota es más pequeña, más alargada, se divide en gajos como el ajo y tiene un sabor más suave y ligeramente dulce. La cebolla común es más fuerte y más barata.',
      },
    },
    {
      '@type': 'Question',
      name: '¿La chalota sustituye a la cebolla en la misma cantidad?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Casi, pero no exactamente igual. Como la chalota es más suave, la conversión habitual es de dos chalotas medianas por cada cebolla pequeña. En preparaciones crudas, como una vinagreta, el cambio vale la pena. En un guiso grande o una olla de sopa, el costo extra no compensa la diferencia de sabor.',
      },
    },
    {
      '@type': 'Question',
      name: '¿La chalota es lo mismo que la cebolleta o el cebollín?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'No. La cebolleta o cebollín es la parte verde y delgada de una cebolla joven, que se usa picada encima del plato. La chalota es un bulbo entero, de piel cobriza o morada, que se usa como la cebolla común —picada, salteada o cruda. Los nombres se confunden, pero son ingredientes distintos.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Por qué la chalota es más cara que la cebolla?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Rinde menos por planta y su cosecha requiere más trabajo manual. La chalota produce menos por hectárea que la cebolla común, y cada bulbo hay que separarlo en gajos individuales a mano. Esa cadena de producción más pequeña y más delicada mantiene el precio bastante por encima de la cebolla.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Se puede comer chalota cruda?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Sí, y es ahí donde más se luce. Cruda y bien picada, la chalota funciona muy bien en vinagretas, aderezos de ensalada y cebiche, porque su sabor es más suave que el de la cebolla cruda y no domina el plato. Es la forma más común en que una receta la pide específicamente.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Cómo se guarda la chalota para que dure más?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'En un lugar fresco, oscuro y ventilado —fuera del refrigerador, igual que la cebolla y el ajo. Nunca en una bolsa de plástico cerrada, porque retiene humedad y pudre el bulbo más rápido. Guardada así, dura entre 3 y 4 semanas entera. Ya cortada, va al refrigerador en un recipiente cerrado hasta 3 días.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Dónde se puede comprar chalota?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'En mercados grandes, tiendas especializadas y algunos supermercados suele haber, normalmente cerca de la cebolla y el ajo. Si no la encuentras con ese nombre, búscala como "echalote" o "ascalonia" —es la misma hortaliza con otro nombre según el país.',
      },
    },
  ],
}

export const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'Chalota: qué es, diferencia con la cebolla y cómo usarla',
  description: 'La chalota es una hortaliza de la familia de la cebolla, más pequeña, más suave y más cara. Aquí está la diferencia real, cuándo sustituirla y cómo guardarla.',
  image: 'https://images.pexels.com/photos/37321079/pexels-photo-37321079.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630',
  datePublished: '2026-11-30',
  dateModified: '2026-11-30',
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
    '@id': 'https://www.miseemcasa.com.br/es/blog/o-que-e-chalota',
  },
}

export const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.miseemcasa.com.br' },
    { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://www.miseemcasa.com.br/es/blog' },
    { '@type': 'ListItem', position: 3, name: 'Chalota', item: 'https://www.miseemcasa.com.br/es/blog/o-que-e-chalota' },
  ],
}

export default function ChalotaEs() {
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
            <li className="breadcrumb-current" aria-current="page">Chalota</li>
          </ol>
        </nav>

        <div className="blog-header reveal">
          <div className="blog-meta">
            <span className="blog-meta-author">Gus</span>
            <span className="blog-meta-sep">·</span>
            <time className="blog-date" dateTime="2026-11-30">30 nov. 2026</time>
            <span className="blog-meta-sep">·</span>
            <span className="blog-read">7 min de lectura</span>
            <span className="blog-meta-sep">·</span>
            <a href="/es/blog" className="blog-meta-link">Blog</a>
          </div>

          <h1 className="blog-h1">
            Chalota: la pariente discreta de la cebolla que cambia el sabor de un plato
          </h1>
          <p className="blog-desc">
            Pequeña, con piel cobriza y un precio que sorprende en la caja de la verdulería. Una receta pide &quot;2 chalotas picadas&quot; y toca decidir si vale la pena ir a buscarlas o si la cebolla que ya tienes en casa hace el trabajo igual. Aquí está qué es la chalota en realidad, cuándo vale la pena cambiarla por cebolla y cuánto pesa eso en la cuenta final.
          </p>

          <div className="answer-box">
            <p>
              <strong>La chalota</strong> (<em>Allium cepa</em> var. <em>aggregatum</em>) es una hortaliza de la misma familia que la cebolla y el ajo, solo que más pequeña, más alargada y con piel cobriza o morada.
              Su sabor es más suave y ligeramente dulce, con una acidez que la cebolla común no tiene.
              Puede sustituir a la cebolla en la mayoría de las recetas —la diferencia está en el precio, bastante más alto por kilo.
            </p>
          </div>

          <img
            src="https://images.pexels.com/photos/37321079/pexels-photo-37321079.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630"
            alt="Puesto de mercado con una variedad colorida de verduras y hortalizas frescas"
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
              <li><a href="#que-es">Qué es la chalota</a></li>
              <li><a href="#diferencia-cebolla">Chalota o cebolla: cuál es la diferencia</a></li>
              <li><a href="#sustituir">¿La chalota sustituye a la cebolla y al ajo?</a></li>
              <li><a href="#beneficios">Beneficios y valor nutricional</a></li>
              <li><a href="#como-usar">Cómo usarla en la cocina</a></li>
              <li><a href="#comprar-guardar">Cómo comprarla y guardarla</a></li>
              <li><a href="#faq">Preguntas frecuentes</a></li>
            </ol>
          </nav>

          {/* QUÉ ES */}
          <div className="h2-img-block">
            <img
              src="https://images.pexels.com/photos/12955498/pexels-photo-12955498.jpeg?auto=compress&cs=tinysrgb&w=760&h=380"
              alt="Variedad de verduras frescas, incluida lechuga y betabel, en un puesto de mercado"
              className="blog-inline-img"
              width="760"
              height="380"
              loading="lazy"
            />
            <p className="blog-img-credit">Foto: Atlantic Ambience / Pexels</p>
          </div>

          <h2 id="que-es" className="img-above">Qué es la chalota</h2>

          <p>
            La chalota es una hortaliza de la familia <em>Allium</em>, la misma del ajo, la cebolla y el puerro. Botánicamente es <em>Allium cepa</em> var. <em>aggregatum</em> —una variedad que forma bulbos pequeños y alargados en lugar del bulbo grande y redondo de la cebolla común. Su origen se disputa entre Asia Central y la región mediterránea, pero el nombre en varios idiomas viene del francés <em>échalote</em>, lo que ya dice bastante sobre dónde se volvió un ingrediente de cocina fina.
          </p>
          <p>
            El bulbo se divide por dentro en dos o tres gajos, algo parecido a un diente de ajo gigante. La piel es fina, de color cobrizo o morado, y la carne interior tiene un tono ligeramente violeta cerca de las capas externas. En peso, una chalota mediana equivale a un tercio de una cebolla pequeña —por eso la bolsa en la tienda trae varias unidades pequeñas, no un solo bulbo grande.
          </p>
          <p>
            En buena parte de Latinoamérica todavía es un ingrediente de nicho: aparece en la receta que alguien trajo de un curso de cocina, en la vinagreta elegante que el primo hizo después de ver un programa de televisión, y luego desaparece de la lista por meses. Eso no es falta de calidad del ingrediente —es falta de costumbre, porque no forma parte de la canasta básica como la cebolla.
          </p>
          <p>
            El sabor es lo que justifica el nicho: más suave, ligeramente dulce, con una acidez sutil que recuerda un poco al ajo sin su fuerza. Ese perfil es justo lo que hace que los cocineros prefieran la chalota en platos donde la cebolla común hablaría más fuerte de lo que el plato necesita.
          </p>

          {/* DIFERENCIA CON LA CEBOLLA */}
          <h2 id="diferencia-cebolla">Chalota o cebolla: cuál es la diferencia</h2>

          <p>
            La primera diferencia es visual. La chalota es pequeña y alargada, con piel fina de color cobrizo o morado. La cebolla común es redonda, más grande, y su piel varía entre café claro, blanca o morada según la variedad. Una junto a la otra, nadie las confunde —el problema es cuando aparece solo una, sola, en el cajón de verduras.
          </p>
          <p>
            La segunda es el sabor. La cebolla común cruda puede ser agresiva, de esas que arden en los ojos antes de llegar al plato. La chalota cruda es más suave, ligeramente dulce, con una nota ácida que la hace agradable incluso sin cocinar —por eso aparece tanto en vinagretas y salsas frías.
          </p>
          <p>
            La tercera diferencia es la que más pesa en la decisión de compra: el precio. La cebolla común suele costar bastante menos por kilo en cualquier mercado. La chalota, cuando se encuentra, puede costar entre 3 y 4 veces más —una producción menor y una cosecha más laboriosa explican buena parte de esa diferencia.
          </p>
          <p>
            Regla práctica: la cebolla común resuelve el salteado de todos los días, la sopa, la base de casi cualquier plato. La chalota entra cuando el plato necesita un sabor más delicado y la cantidad usada es pequeña —vinagreta, salsa de mantequilla, acompañamiento fino. Cambiar una por la otra en gran cantidad no tiene sentido ni en precio ni en sabor. Si lo que buscas es solo una cebolla con más carácter sin pagar el precio de la chalota, la <a href="/es/blog/beneficios-da-cebola-roxa">cebolla morada</a> resuelve buena parte del problema.
          </p>

          {/* SUSTITUIR */}
          <h2 id="sustituir">¿La chalota sustituye a la cebolla y al ajo? Cómo cambiarla</h2>

          <p>
            Sustituye a la cebolla, con un ajuste. Como el sabor de la chalota es más suave, la conversión práctica es de dos chalotas medianas por cada cebolla pequeña —no es un cambio perfecto 1 a 1, pero funciona bien en la mayoría de las recetas que piden cebolla picada o salteada en cantidad moderada.
          </p>
          <p>
            Con el <a href="/es/blog/o-que-e-alho">ajo</a> la historia es distinta. La chalota no sustituye al ajo porque el perfil de sabor no es el mismo —falta esa fuerza característica que aporta el ajo. Una receta que pide ajo picado sigue necesitando ajo. La chalota resuelve la parte de la cebolla, no la del ajo.
          </p>
          <p>
            Vale la pena el cambio cuando el plato es pequeño en cantidad y grande en protagonismo de sabor: vinagreta, aderezo de ensalada, el toque final de un risotto, acompañamiento de una carne a la parrilla. No vale la pena en preparaciones de gran volumen —la sopa de toda la semana, el arroz de cada día, un guiso grande. Ahí el costo sube y la ganancia de sabor se pierde entre los demás ingredientes.
          </p>

          {/* BENEFICIOS */}
          <h2 id="beneficios">Beneficios y valor nutricional</h2>

          <p>
            La chalota es baja en calorías y, como toda la familia <em>Allium</em>, contiene compuestos de azufre y flavonoides —entre ellos la quercetina, un antioxidante estudiado por su posible efecto antiinflamatorio. También aporta una cantidad modesta de vitamina C y fibra.
          </p>
          <p>
            La advertencia honesta: las cantidades que se usan en una receta son pequeñas —una o dos chalotas picadas en una salsa no entregan una dosis relevante de ningún nutriente por sí solo. Su valor real está en el sabor, no como suplemento. Trátala como un buen condimento, no como un alimento funcional.
          </p>

          {/* CÓMO USAR */}
          <div className="h2-img-block">
            <img
              src="https://images.pexels.com/photos/5427305/pexels-photo-5427305.jpeg?auto=compress&cs=tinysrgb&w=760&h=380"
              alt="Persona cortando verduras en la cocina mientras prepara una comida"
              className="blog-inline-img"
              width="760"
              height="380"
              loading="lazy"
            />
            <p className="blog-img-credit">Foto: Amina Filkins / Pexels</p>
          </div>

          <h2 id="como-usar" className="img-above">Cómo usar la chalota en la cocina</h2>

          <p>
            <strong>Cruda, en vinagreta.</strong> Pícala bien fino, mézclala con vinagre, aceite, sal y mostaza. Déjala reposar 10 minutos antes de servir —el vinagre suaviza aún más el sabor crudo. Es el uso más común y el que mejor aprovecha su dulzura natural.
          </p>
          <p>
            <strong>Confitada a fuego bajo.</strong> Corta en láminas finas y cocina lentamente en mantequilla o aceite, a fuego bajo, por 20-25 minutos, hasta que caramelice. Se convierte en una base de sabor para carne, puré o una tostada. La paciencia es el ingrediente principal aquí —el fuego alto la quema antes de que caramelice.
          </p>
          <p>
            <strong>Frita y crujiente.</strong> Láminas muy finas, fritas rápido en aceite neutro hasta dorar, se convierten en un toque crujiente para sopa, ensalada o arroz. Escúrrela bien en papel absorbente —el exceso de aceite le quita la textura en minutos.
          </p>
          <p>
            <strong>Salsas clásicas.</strong> Es la base tradicional del <em>beurre blanc</em> y de las reducciones de vino que acompañan carne o pescado. Pícala fina, saltéala brevemente en vino antes de agregar la mantequilla, sin dejar que se dore demasiado.
          </p>
          <p>
            Una ventaja práctica que poco se menciona: la chalota suelta menos de ese vapor que hace llorar al picarla, comparada con la cebolla común. No es motivo para cambiar toda la cebolla del día a día, pero ayuda cuando la receta pide una cantidad mayor.
          </p>
          <p>
            Si la chalota confitada entra una vez en el <a href="/es/funcionalidades/cardapio-semanal">menú de la semana</a>, vale la pena hacer el doble —aguanta bien unos días en el refrigerador y resuelve un plato con aire elegante al día siguiente, con poco esfuerzo.
          </p>

          {/* COMPRAR Y GUARDAR */}
          <h2 id="comprar-guardar">Cómo comprar y guardar la chalota</h2>

          <p>
            La chalota todavía es un ingrediente de nicho en buena parte de la región. Mercados grandes, tiendas especializadas y algunos supermercados suelen tenerla, casi siempre cerca de la cebolla y el ajo. En el mercado de barrio, es más difícil encontrarla.
          </p>
          <p>
            Al elegirla, busca bulbos firmes, piel seca e intacta, sin brotes verdes saliendo de la punta. Una chalota blanda o con mancha oscura ya pasó su punto. El precio suele ser entre 3 y 4 veces el de la cebolla común, aunque varía bastante según el país y la temporada.
          </p>
          <p>
            Para guardarla: un lugar fresco, oscuro y ventilado, lejos del refrigerador —igual que la cebolla y el ajo. Nunca en una bolsa de plástico cerrada, que retiene humedad y la pudre rápido. Guardada así, dura entre 3 y 4 semanas entera. Ya cortada, va al refrigerador en un recipiente cerrado hasta 3 días.
          </p>
          <p>
            Como el uso suele ser en poca cantidad por receta, comprar poco y guardar bien rinde más que comprar mucho y perder la mitad antes de usarla. En la <a href="/es/funcionalidades/despensa">despensa</a>, va junto con la cebolla y el ajo, fuera de la zona refrigerada.
          </p>

          {/* FAQ */}
          <h2 id="faq">Preguntas frecuentes sobre la chalota</h2>
          <ul className="faq-list">
            <li className="faq-item">
              <p className="faq-q">¿La chalota es lo mismo que la cebolla?</p>
              <p className="faq-a">
                No, pero son parientes cercanas. Las dos son de la misma familia botánica, pero la chalota es más pequeña, más alargada, se divide en gajos como el ajo y tiene un sabor más suave y ligeramente dulce. La cebolla común es más fuerte y más barata.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">¿La chalota sustituye a la cebolla en la misma cantidad?</p>
              <p className="faq-a">
                Casi, pero no exactamente igual. Como la chalota es más suave, la conversión habitual es de dos chalotas medianas por cada cebolla pequeña. En una receta cruda, como vinagreta, el cambio vale la pena. En un guiso grande, el costo extra no compensa.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">¿La chalota es lo mismo que la cebolleta o el cebollín?</p>
              <p className="faq-a">
                No. La cebolleta es la parte verde y delgada de una cebolla joven, que se usa picada encima del plato. La chalota es un bulbo entero, de piel cobriza o morada, usado como la cebolla común —picada, salteada o cruda. Los nombres se confunden, pero son ingredientes distintos.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">¿Por qué la chalota es más cara que la cebolla?</p>
              <p className="faq-a">
                Rinde menos por planta y su cosecha requiere más trabajo manual. La chalota produce menos que la cebolla común, y cada bulbo hay que separarlo en gajos individuales a mano. Esa cadena de producción más pequeña mantiene el precio bastante más alto.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">¿Se puede comer chalota cruda?</p>
              <p className="faq-a">
                Sí, y es ahí donde más se luce. Cruda y bien picada, funciona muy bien en vinagretas, aderezos de ensalada y cebiche, porque su sabor es más suave que el de la cebolla cruda y no domina el plato.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">¿Cómo se guarda la chalota para que dure más?</p>
              <p className="faq-a">
                En un lugar fresco, oscuro y ventilado —fuera del refrigerador, igual que la cebolla y el ajo. Nunca en una bolsa de plástico cerrada, porque retiene humedad y pudre el bulbo más rápido. Guardada así, dura entre 3 y 4 semanas.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">¿Dónde se puede comprar chalota?</p>
              <p className="faq-a">
                En mercados grandes, tiendas especializadas y algunos supermercados, normalmente cerca de la cebolla y el ajo. Si no la encuentras con ese nombre, búscala como "echalote" o "ascalonia" —es la misma hortaliza con otro nombre según el país.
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
                Fundador de Mise. Una vez compró chalota pensando que era cebolla pequeña, y solo descubrió la diferencia frente a la estufa.
              </p>
            </div>
          </div>

          <div className="blog-cta reveal">
            <h2>
              Chalota en la despensa.<br />
              <em>Cebolla también, sin pelea.</em>
            </h2>
            <p>
              Con Mise sabes qué tienes ya en la <a href="/es/funcionalidades/despensa">despensa</a> antes de ir de compras —y armas tu <a href="/es/funcionalidades/lista-de-compras">lista de compras</a> sin comprar doble de algo que ya tenías.
            </p>
            <div className="actions">
              <a
                href="https://listinha-puce.vercel.app"
                className="btn btn-on-dark btn-lg"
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

          <a href="#top" className="back-to-top" aria-label="Volver arriba">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 19V5M5 12l7-7 7 7" />
            </svg>
            Volver arriba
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
          <a href="/es/blog" className="footer-link">Blog</a>
        </div>
      </footer>
    </>
  )
}
