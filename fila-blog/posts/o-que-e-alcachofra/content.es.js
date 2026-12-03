import RevealObserver from '../../../../components/RevealObserver'
import { BrandIcon } from '../../../../components/Icon'
import SiteNav from '../../../../components/SiteNav'

export const metadata = {
  title: 'Qué es la alcachofa: beneficios, cómo prepararla y guardarla',
  description: 'La alcachofa es la flor comestible detrás del corazón, la conserva y el té. Qué es, para qué sirve la cinarina, cómo prepararla sin errores y cómo guardarla.',
  alternates: {
    canonical: 'https://www.miseemcasa.com.br/es/blog/o-que-e-alcachofra',
    languages: {
      pt: 'https://www.miseemcasa.com.br/pt/blog/o-que-e-alcachofra',
      en: 'https://www.miseemcasa.com.br/en/blog/o-que-e-alcachofra',
      es: 'https://www.miseemcasa.com.br/es/blog/o-que-e-alcachofra',
      'x-default': 'https://www.miseemcasa.com.br/pt/blog/o-que-e-alcachofra',
    },
  },
  openGraph: {
    title: 'Qué es la alcachofa: beneficios, cómo prepararla y guardarla',
    description: 'La alcachofa es la flor comestible detrás del corazón, la conserva y el té. Qué es, para qué sirve la cinarina, cómo prepararla sin errores y cómo guardarla.',
    type: 'article',
    url: 'https://www.miseemcasa.com.br/es/blog/o-que-e-alcachofra',
    images: [
      {
        url: 'https://images.pexels.com/photos/7511806/pexels-photo-7511806.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630',
        width: 1200,
        height: 630,
        alt: 'Alcachofas frescas apiladas en una bandeja de mercado — verdura verde de hojas puntiagudas',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Qué es la alcachofa: beneficios, cómo prepararla y guardarla',
    description: 'La alcachofa es la flor comestible detrás del corazón, la conserva y el té. Qué es, para qué sirve la cinarina, cómo prepararla sin errores y cómo guardarla.',
    images: ['https://images.pexels.com/photos/7511806/pexels-photo-7511806.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630'],
  },
}

export const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: '¿La alcachofa es fruta, verdura o flor?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Ninguna de las tres, técnicamente. La alcachofa es el capullo floral de una planta de la familia de los cardos, cosechado antes de que abra. En la cocina y en el mercado se clasifica como verdura, junto al brócoli y la coliflor, que también son inflorescencias comestibles. Botánicamente es una flor. En la lista de compras de todo el mundo, es una verdura.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Qué es exactamente el corazón de alcachofa?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Es la base carnosa del capullo floral, la parte más tierna y sin fibra. Está debajo de las hojas externas y encima de la pelusa fibrosa que hay que raspar antes de comer. El corazón es lo que viene listo en las conservas de vidrio o lata, ya limpio. También es la parte más buscada y más cara de la alcachofa.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Se puede comer alcachofa cruda?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Sí, pero es poco común. En láminas muy finas, tipo carpaccio o ensalada, con limón y aceite de oliva, la alcachofa cruda tiene una textura firme y un sabor más herbáceo. El problema es que se oxida rápido y se oscurece a los pocos minutos de cortarla, así que necesita limón de inmediato. Cocida, el sabor se suaviza y la textura queda más blanda, por eso es la forma más común de prepararla.',
      },
    },
    {
      '@type': 'Question',
      name: '¿El té de alcachofa adelgaza?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'No hay evidencia de que el té de alcachofa queme grasa por sí solo. Lo que hace la cinarina es estimular la producción de bilis, lo cual ayuda a digerir la grasa — un efecto distinto a quemar calorías. Puede formar parte de una rutina alimentaria equilibrada como apoyo digestivo, pero no reemplaza un déficit calórico ni derrite grasa por sí mismo.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Cuál es la diferencia entre la alcachofa y el tupinambo?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Son plantas completamente distintas que solo comparten parte del nombre popular (alcachofa de Jerusalén). El tupinambo es un tubérculo parecido al jengibre, de la familia del girasol — no tiene flor, ni hojas, ni corazón. Su sabor recuerda a la papa y a la alcachofa al mismo tiempo, pero la planta y su uso en la cocina son completamente diferentes.',
      },
    },
    {
      '@type': 'Question',
      name: '¿La alcachofa engorda?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'No. La alcachofa cocida tiene unas 50 kcal por cada 100g, es rica en fibra y prácticamente libre de grasa. Lo que engorda es el acompañamiento — mantequilla derretida, mayonesa o salsas pesadas que suelen venir con ella. La alcachofa en sí es una de las verduras más ligeras que existen.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Cómo saber si la alcachofa está fresca en el mercado?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Aprieta las hojas: una alcachofa fresca cruje un poco y las hojas permanecen bien cerradas, sin abrirse solas. El peso importa — debe sentirse pesada para su tamaño, señal de que está bien hidratada por dentro. Hojas marchitas, abiertas o con puntas oscuras indican una alcachofa vieja, que se cocinará seca y sin sabor.',
      },
    },
  ],
}

export const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'Qué es la alcachofa: beneficios, cómo prepararla y guardarla',
  description: 'La alcachofa es la flor comestible detrás del corazón, la conserva y el té. Qué es, para qué sirve la cinarina, cómo prepararla sin errores y cómo guardarla.',
  image: 'https://images.pexels.com/photos/7511806/pexels-photo-7511806.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630',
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
    '@id': 'https://www.miseemcasa.com.br/es/blog/o-que-e-alcachofra',
  },
}

export const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.miseemcasa.com.br' },
    { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://www.miseemcasa.com.br/es/blog' },
    { '@type': 'ListItem', position: 3, name: 'Alcachofa', item: 'https://www.miseemcasa.com.br/es/blog/o-que-e-alcachofra' },
  ],
}

export default function AlcachofraEs() {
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
            <li className="breadcrumb-current" aria-current="page">Alcachofa</li>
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
            Alcachofa: qué es, el corazón, y por qué da tanto trabajo
          </h1>
          <p className="blog-desc">
            Nadie compra una alcachofa por accidente. Aparece en el mercado con cara de planta extraterrestre, ocupa la olla casi una hora y al final solo comes una fracción de lo que compraste. Aun así, hay quien jura por ella. Aquí está el porqué — y cómo prepararla sin arrepentirte a mitad de camino.
          </p>

          <div className="answer-box">
            <p>
              <strong>La alcachofa</strong> (<em>Cynara cardunculus</em> var. <em>scolymus</em>) es el capullo floral comestible de una planta de la familia de los cardos, originaria del Mediterráneo, cosechado antes de que la flor abra.
              Su compuesto más estudiado es la <strong>cinarina</strong>, asociada a estimular la producción de bilis y a la función del hígado.
              La parte más tierna y buscada es el <strong>corazón</strong> — la base carnosa escondida bajo las hojas y la pelusa fibrosa.
            </p>
          </div>

          <img
            src="https://images.pexels.com/photos/7511806/pexels-photo-7511806.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630"
            alt="Alcachofas frescas apiladas en una bandeja de mercado — verdura verde de hojas puntiagudas"
            className="blog-hero-img"
            width="1200"
            height="630"
            loading="eager"
          />
          <p className="blog-img-credit">Foto: Polina Kovaleva / Pexels</p>
        </div>

        <article className="prose">

          <nav className="toc" aria-label="Índice del artículo">
            <p className="toc-title">En este artículo</p>
            <ol className="toc-list">
              <li><a href="#que-es">Qué es la alcachofa</a></li>
              <li><a href="#fruta-o-verdura">Fruta, verdura o flor</a></li>
              <li><a href="#cinarina">Qué es la cinarina</a></li>
              <li><a href="#beneficios">Beneficios con evidencia</a></li>
              <li><a href="#como-prepararla">Cómo prepararla y comerla</a></li>
              <li><a href="#conserva">Vale la pena la alcachofa en conserva</a></li>
              <li><a href="#comprar-guardar">Cómo comprarla y guardarla</a></li>
              <li><a href="#faq">Preguntas frecuentes</a></li>
            </ol>
          </nav>

          {/* QUÉ ES */}
          <h2 id="que-es">Qué es la alcachofa</h2>

          <p>
            La alcachofa (<em>Cynara cardunculus</em> var. <em>scolymus</em>) es una planta perenne de la familia de los cardos (<em>Asteraceae</em>), originaria de la región del Mediterráneo. La parte comestible es la inflorescencia — el capullo floral cosechado antes de abrir, todavía cerrado y compacto. Si se deja en la planta, esa misma estructura se convierte en una enorme flor morada, parecida a un cardo gigante. Nadie come la flor ya abierta.
          </p>
          <p>
            En América Latina, Perú se ha consolidado como uno de los principales exportadores mundiales de alcachofa en conserva, con buena parte de la producción destinada a mercados internacionales. Fuera de las zonas productoras, la alcachofa fresca suele aparecer en mercados grandes y verdulerías especializadas, mientras que la conserva está disponible casi en cualquier supermercado de la región.
          </p>
          <p>
            El sabor es vegetal, ligeramente amargo, con un dejo dulce casi imperceptible — algunas personas lo describen como parecido al espárrago o al palmito. La textura cambia bastante entre las partes: las hojas externas son fibrosas y solo se come la base raspándola con los dientes, mientras que el corazón es tan suave como una papa cocida.
          </p>
          <p>
            En el mercado la encuentras en tres formas: fresca y entera (más trabajo, sabor más completo), en conserva — corazón ya limpio en vidrio o lata — y, con menos frecuencia, como té de hojas secas en tiendas naturistas.
          </p>

          {/* FRUTA O VERDURA */}
          <div className="h2-img-block">
            <img
              src="https://images.pexels.com/photos/3647046/pexels-photo-3647046.jpeg?auto=compress&cs=tinysrgb&w=760&h=380"
              alt="Dos alcachofas verdes enteras sobre un plato gris — capullos florales listos para cocinar"
              className="blog-inline-img"
              width="760"
              height="380"
              loading="lazy"
            />
            <p className="blog-img-credit">Foto: Andie / Pexels</p>
          </div>

          <h2 id="fruta-o-verdura" className="img-above">Fruta, verdura o flor</h2>

          <p>
            Ninguna de las tres respuestas es del todo correcta, y por eso la pregunta se repite tanto. Botánicamente, la alcachofa es una flor — más exactamente, un capullo floral antes de abrir. No es una fruta, porque la fruta se desarrolla a partir de un ovario fecundado después de que la flor abre, y la alcachofa se cosecha antes de que eso ocurra.
          </p>
          <p>
            En la práctica culinaria y en el supermercado, va en la góndola de verduras, junto al brócoli y la coliflor — que también son, técnicamente, inflorescencias comestibles. Nadie pide "flores" en el mercado. La clasificación comercial sigue el uso en la cocina, no la botánica.
          </p>
          <p>
            Regla práctica: si la pregunta es científica, la alcachofa es una flor. Si la pregunta es "en qué pasillo del súper la encuentro", es una verdura. Las dos respuestas conviven sin problema.
          </p>

          {/* CINARINA */}
          <h2 id="cinarina">Qué es la cinarina</h2>

          <p>
            La cinarina es el principal compuesto bioactivo de la alcachofa, presente sobre todo en las hojas externas y en el tallo. Es un compuesto fenólico que contribuye al sabor ligeramente amargo de la verdura.
          </p>
          <p>
            El efecto más estudiado de la cinarina es sobre la producción de bilis en el hígado. Estimula la secreción biliar, lo que ayuda a digerir la grasa y es la base del uso tradicional de la alcachofa — y de su té — como apoyo digestivo después de comidas pesadas.
          </p>
          <p>
            Dato curioso: la cinarina también es responsable de un efecto conocido como "agua dulce" — después de comer alcachofa, mucha gente nota un sabor dulzón al beber agua enseguida. La explicación más aceptada es que compuestos de la alcachofa inhiben por un momento los receptores del sabor dulce; cuando el agua los enjuaga, vuelven a responder y el agua sabe dulce. No es imaginación.
          </p>
          <p>
            La concentración de cinarina es mayor en las hojas externas — la parte que la mayoría descarta — que en el corazón, que es lo que más se consume. Eso significa que quien solo come el corazón se pierde buena parte del compuesto activo, aunque gane en practicidad.
          </p>

          {/* BENEFICIOS */}
          <div className="h2-img-block">
            <img
              src="https://images.pexels.com/photos/6215483/pexels-photo-6215483.jpeg?auto=compress&cs=tinysrgb&w=760&h=380"
              alt="Alcachofa cortada por la mitad sobre una mesa, mostrando las capas internas de hojas y la pelusa"
              className="blog-inline-img"
              width="760"
              height="380"
              loading="lazy"
            />
            <p className="blog-img-credit">Foto: Eva Bronzini / Pexels</p>
          </div>

          <h2 id="beneficios" className="img-above">Beneficios con evidencia</h2>

          <p>
            La lista de beneficios que circula por ahí suele exagerar. Aquí quedan los que tienen respaldo en estudios publicados, con la salvedad de que buena parte de la investigación usa extracto concentrado de hoja, no la cantidad que se come en una comida normal.
          </p>
          <p>
            <strong>Digestión e hígado.</strong> Es el uso más tradicional y el más estudiado. La cinarina estimula la producción de bilis, lo que ayuda a digerir grasa y se asocia con alivio de síntomas de indigestión, como la hinchazón y el malestar después de una comida pesada. El extracto de alcachofa se vende como suplemento hepático en varios países por este mecanismo. Quien tenga problemas de hígado o vías biliares, cálculos en la vesícula o alergia a plantas de la familia de las margaritas debe consultar al médico antes de usar el té o el extracto.
          </p>
          <p>
            <strong>Colesterol.</strong> Algunos estudios clínicos asocian el extracto de hoja de alcachofa con una reducción modesta del colesterol total y el LDL. El efecto es real, pero pequeño — no reemplaza el tratamiento ni la dieta cuando el colesterol está realmente alto.
          </p>
          <p>
            <strong>Fibra y saciedad.</strong> Aquí el beneficio no depende de ningún extracto, solo de comer la alcachofa. Una unidad cocida aporta entre 5 y 7g de fibra, más que la mayoría de las verduras comunes. Eso ayuda al tránsito intestinal y prolonga la saciedad después de comer.
          </p>
          <p>
            La salvedad honesta: los estudios con resultados más fuertes usan extracto estandarizado en cápsula, en dosis mucho mayores que las que aporta una alcachofa entera. Comer la verdura es bueno por la fibra, los micronutrientes y el efecto digestivo suave — no es tratamiento para el colesterol alto ni reemplaza ningún medicamento.
          </p>

          {/* CÓMO PREPARARLA */}
          <h2 id="como-prepararla">Cómo preparar y comer alcachofa fresca</h2>

          <p>
            El primer encuentro con una alcachofa entera suele generar la pregunta "¿y ahora cómo me la como?". El proceso tiene pasos, pero ninguno es difícil — solo requiere un poco de paciencia.
          </p>
          <p>
            <strong>Limpieza.</strong> Corta unos 2cm de la punta con un cuchillo, quita las hojas más duras de la base y recorta las puntas espinosas de las hojas restantes con tijeras. Corta el tallo, dejando unos 2-3cm — también se come una vez pelado. Frota limón en todos los cortes: la alcachofa se oxida y oscurece rápido.
          </p>
          <p>
            <strong>Cocción.</strong> Cocínala entera, boca abajo, en agua hirviendo con sal y limón, entre 25 y 40 minutos según el tamaño — está lista cuando una hoja externa se desprende con facilidad. También funciona al vapor o a presión, lo que reduce el tiempo a la mitad.
          </p>
          <p>
            <strong>Cómo comerla.</strong> Retira las hojas una a una, sumerge la base en mantequilla derretida, aceite de oliva con limón o mayonesa, y raspa con los dientes — solo sale la parte tierna de la base, el resto de la hoja se descarta. Después de las hojas llega la pelusa: la parte fibrosa del centro, que no se come. Ráspala con una cuchara hasta dejar el corazón al descubierto, que sí se come entero, con tenedor y cuchillo.
          </p>
          <p>
            Regla de expectativas: de una alcachofa entera terminas comiendo una fracción pequeña — la base de las hojas y el corazón. El resto se descarta. Por eso suele ser un entrante o un acompañamiento, rara vez un plato principal por sí sola.
          </p>

          {/* CONSERVA */}
          <h2 id="conserva">Vale la pena la alcachofa en conserva</h2>

          <p>
            Para quien quiere el sabor sin el trabajo, la conserva resuelve el problema. Son corazones de alcachofa ya limpios, cocidos y conservados en salmuera, aceite o vinagreta, en el pasillo de conservas de cualquier supermercado.
          </p>
          <p>
            La ventaja es clara: cero preparación, listo para usar en ensalada, pizza, pasta, dip o tarta con solo un chorrito de aceite. La desventaja es un sabor más suave y una textura levemente distinta — la conserva pierde parte del amargor característico y gana el sabor del líquido en el que viene.
          </p>
          <p>
            Para el día a día, la conserva es la opción más práctica y la más común en las cocinas — la alcachofa fresca suele reservarse para ocasiones en las que vale la pena el tiempo extra de preparación. Una vez abierto el frasco, guarda el corazón en el refrigerador, sumergido en su propio líquido, y consúmelo dentro de 4 a 5 días.
          </p>

          {/* COMPRAR Y GUARDAR */}
          <h2 id="comprar-guardar">Cómo comprar y guardar alcachofa</h2>

          <p>
            La alcachofa fresca suele costar unos dólares la unidad en mercados y supermercados, con el precio bajando durante la temporada alta, que cambia según el país, cuando además la calidad sube. Fuera de temporada, es más cara y menos común en las góndolas.
          </p>
          <p>
            Al elegirla, aprieta suavemente las hojas: deben estar bien cerradas y hacer un leve crujido. El peso importa más que el tamaño — prefiere la que se sienta pesada para su volumen, señal de que está bien hidratada por dentro. Hojas abiertas, marchitas o con puntas oscuras indican una alcachofa que ya perdió frescura.
          </p>
          <p>
            Cómo guardarla: en el refrigerador, sin lavar, dentro de una bolsa plástica perforada o envuelta en un paño húmedo, en el cajón de verduras. Dura entre 5 y 7 días así. No la laves antes de guardarla — la humedad acelera el deterioro. En la{' '}
            <a href="/es/funcionalidades/despensa">despensa</a> no va: la alcachofa fresca es cosa de refrigerador, no de estante seco.
          </p>
          <p>
            La conserva en frasco cerrado, en cambio, dura meses fuera del refrigerador, como cualquier enlatado — solo necesita frío una vez abierta. Es la versión que más tiempo aguanta esperando en la despensa sin echarse a perder.
          </p>

          {/* FAQ */}
          <h2 id="faq">Preguntas frecuentes sobre la alcachofa</h2>
          <ul className="faq-list">
            <li className="faq-item">
              <p className="faq-q">¿La alcachofa es fruta, verdura o flor?</p>
              <p className="faq-a">
                Ninguna de las tres, técnicamente. Es el capullo floral de una planta de la familia de los cardos, cosechado antes de abrir. En el mercado y en la cocina se clasifica como verdura, junto al brócoli y la coliflor, que también son inflorescencias comestibles.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">¿Qué es exactamente el corazón de alcachofa?</p>
              <p className="faq-a">
                Es la base carnosa del capullo floral, la parte más tierna y sin fibra, escondida bajo las hojas y encima de la pelusa fibrosa. Es lo que viene listo en las conservas, y también la parte más buscada y más cara.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">¿Se puede comer alcachofa cruda?</p>
              <p className="faq-a">
                Sí, en láminas muy finas tipo carpaccio o ensalada con limón y aceite de oliva, pero es poco común. Se oxida y oscurece rápido al cortarla, así que necesita limón de inmediato. Cocida, el sabor se suaviza y es la forma más habitual de prepararla.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">¿El té de alcachofa adelgaza?</p>
              <p className="faq-a">
                No hay evidencia de que adelgace por sí solo. La cinarina estimula la producción de bilis, ayudando a digerir grasa — un efecto distinto a quemar calorías. Puede apoyar una rutina equilibrada, pero no reemplaza un déficit calórico.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">¿Cuál es la diferencia entre la alcachofa y el tupinambo?</p>
              <p className="faq-a">
                Son plantas distintas que solo comparten parte del nombre popular. El tupinambo es un tubérculo de la familia del girasol, y lo que se come es el tubérculo, sin botón floral ni corazón — sabor entre papa y alcachofa, pero planta y uso completamente diferentes.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">¿La alcachofa engorda?</p>
              <p className="faq-a">
                No. La alcachofa cocida tiene unas 50 kcal por cada 100g, rica en fibra y casi sin grasa. Lo que engorda es el acompañamiento — mantequilla, mayonesa o una salsa pesada que suele venir con ella.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">¿Cómo saber si la alcachofa está fresca en el mercado?</p>
              <p className="faq-a">
                Aprieta las hojas: deben estar bien cerradas y crujir un poco. El peso importa — debe sentirse pesada para su tamaño. Hojas marchitas, abiertas o con puntas oscuras indican una alcachofa vieja.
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
                Fundador de Mise. Va al mercado cada semana y todavía a veces olvida algún ingrediente.
                Construyó la app para resolver el problema que él mismo tenía en la cocina.
              </p>
            </div>
          </div>

          <div className="blog-cta reveal">
            <h2>Alcachofa en la lista. Corazón en el plato. El limón, sin olvidar.</h2>
            <p>
              Con Mise sabes qué tienes en la <a href="/es/funcionalidades/despensa">despensa</a> antes de ir al mercado — y armas tu{' '}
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
