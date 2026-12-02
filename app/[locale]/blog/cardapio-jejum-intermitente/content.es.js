import RevealObserver from '../../../../components/RevealObserver'
import { BrandIcon } from '../../../../components/Icon'
import SiteNav from '../../../../components/SiteNav'

export const metadata = {
  title: 'Menú de ayuno intermitente: guía práctica de 7 días',
  description: 'Menú de ayuno intermitente para quien cocina en casa: qué comer en la ventana de 8 horas, qué evitar, plan de 7 días y una lista de compras para copiar.',
  alternates: {
    canonical: 'https://www.miseemcasa.com.br/es/blog/cardapio-jejum-intermitente',
    languages: {
      pt: 'https://www.miseemcasa.com.br/pt/blog/cardapio-jejum-intermitente',
      en: 'https://www.miseemcasa.com.br/en/blog/cardapio-jejum-intermitente',
      es: 'https://www.miseemcasa.com.br/es/blog/cardapio-jejum-intermitente',
      'x-default': 'https://www.miseemcasa.com.br/pt/blog/cardapio-jejum-intermitente',
    },
  },
  openGraph: {
    title: 'Menú de ayuno intermitente: guía práctica de 7 días',
    description: 'Menú de ayuno intermitente para quien cocina en casa: qué comer en la ventana de 8 horas, qué evitar, plan de 7 días y una lista de compras para copiar.',
    type: 'article',
    url: 'https://www.miseemcasa.com.br/es/blog/cardapio-jejum-intermitente',
    images: [
      {
        url: 'https://images.pexels.com/photos/1640775/pexels-photo-1640775.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630',
        width: 1200,
        height: 630,
        alt: 'Recipientes de vidrio con maíz, aceitunas, tomate y lentejas listos para las comidas de la semana',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Menú de ayuno intermitente: guía práctica de 7 días',
    description: 'Menú de ayuno intermitente para quien cocina en casa: qué comer en la ventana de 8 horas, qué evitar, plan de 7 días y una lista de compras para copiar.',
    images: ['https://images.pexels.com/photos/1640775/pexels-photo-1640775.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630'],
  },
}

export const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: '¿El ayuno intermitente 16:8 funciona para quien cocina en casa?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Funciona mejor para quien cocina en casa que para quien depende de restaurantes, porque puedes controlar exactamente qué entra en las dos comidas de la ventana. El punto clave es planificar: con menos comidas al día, cada una tiene que rendir más — proteína, grasa buena y vegetales, no solo carbohidrato rápido.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Qué puedo tomar durante las 16 horas de ayuno?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Agua, café solo y té sin endulzar no rompen el ayuno, porque tienen cero o casi cero calorías. El agua con gas también sirve. El problema empieza con cualquier cosa que tenga calorías — leche, azúcar, endulzante calórico, jugo, refresco.',
      },
    },
    {
      '@type': 'Question',
      name: '¿El café con endulzante rompe el ayuno?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Depende del endulzante. La estevia y la sucralosa puras, en cantidad normal, tienen un efecto calórico insignificante y la mayoría de los protocolos las consideran aceptables. El azúcar y la miel sí tienen calorías reales y rompen el ayuno. Si tienes duda, el café solo es la opción más segura.',
      },
    },
    {
      '@type': 'Question',
      name: '¿El ayuno intermitente realmente ayuda a bajar de peso?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Ayuda cuando el resultado es un déficit calórico a lo largo de la semana — el ayuno funciona porque reduce el número de comidas en las que podrías excederte. No es magia metabólica: comer el doble en las dos comidas de la ventana anula el efecto. Es una herramienta de organización, no un atajo.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Puedo entrenar en ayunas?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'El ejercicio leve a moderado —caminar, pesas livianas, movilidad— suele ser tranquilo en ayunas, sobre todo cerca del final de la ventana de ayuno. El entrenamiento de alta intensidad o muy largo puede necesitar un ajuste; entrenar justo antes de la primera comida suele funcionar mejor.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Quién no debería hacer ayuno intermitente?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Embarazadas, personas en lactancia, quien tenga antecedentes de trastorno alimentario, personas con diabetes que usan insulina y niños no deben hacer ayuno intermitente sin supervisión médica. Quien controla alguna condición de salud con medicamentos también debe consultar a un profesional antes de cambiar su patrón de comidas.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Cuánto tiempo tarda el cuerpo en acostumbrarse al ayuno?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'La mayoría de las personas encuentra los primeros 3-5 días como los más difíciles, con hambre fuerte a media mañana. Después de 1-2 semanas de rutina constante, el apetito suele ajustarse al nuevo horario. Empezar con una ventana más amplia (10-12h) e irla acortando poco a poco facilita la adaptación.',
      },
    },
  ],
}

export const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'Menú de ayuno intermitente: guía práctica de 7 días',
  description: 'Menú de ayuno intermitente para quien cocina en casa: qué comer en la ventana de 8 horas, qué evitar, plan de 7 días y una lista de compras para copiar.',
  image: 'https://images.pexels.com/photos/1640775/pexels-photo-1640775.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630',
  datePublished: '2026-09-28',
  dateModified: '2026-09-28',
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
    '@id': 'https://www.miseemcasa.com.br/es/blog/cardapio-jejum-intermitente',
  },
}

export const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.miseemcasa.com.br' },
    { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://www.miseemcasa.com.br/es/blog' },
    { '@type': 'ListItem', position: 3, name: 'Menú de ayuno intermitente', item: 'https://www.miseemcasa.com.br/es/blog/cardapio-jejum-intermitente' },
  ],
}

export default function CardapioJejumIntermitenteEs() {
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
            <li className="breadcrumb-current" aria-current="page">Menú de ayuno intermitente</li>
          </ol>
        </nav>

        <div className="blog-header reveal">
          <div className="blog-meta">
            <span className="blog-meta-author">Gus</span>
            <span className="blog-meta-sep">·</span>
            <time className="blog-date" dateTime="2026-09-28">28 sep. 2026</time>
            <span className="blog-meta-sep">·</span>
            <span className="blog-read">8 min de lectura</span>
            <span className="blog-meta-sep">·</span>
            <a href="/es/blog" className="blog-meta-link">Blog</a>
          </div>

          <h1 className="blog-h1">
            Ayuno intermitente: menú de 7 días para no improvisar cada mañana
          </h1>
          <p className="blog-desc">
            Saltarte el desayuno es la parte fácil. Lo difícil es llegar al mediodía sin idea de qué vas a comer en las dos comidas que te quedan. Aquí tienes un menú de ayuno intermitente listo, sin contar macros y sin discurso de coach — solo qué comer, cuándo comer y qué poner en la lista.
          </p>

          <div className="answer-box">
            <p>
              El <strong>ayuno intermitente</strong> es un patrón de alimentación que alterna un período sin comer con una ventana para las comidas — el protocolo más común es el <strong>16:8</strong>: 16 horas de ayuno y 8 horas de ventana, casi siempre entre el mediodía y las 8 de la noche.
              Dentro de esa ventana caben normalmente dos comidas principales.
              El menú de abajo cubre los 7 días de la semana con ejemplos listos para copiar.
            </p>
          </div>

          <img
            src="https://images.pexels.com/photos/1640775/pexels-photo-1640775.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630"
            alt="Recipientes de vidrio con maíz, aceitunas, tomate y lentejas listos para las comidas de la semana"
            className="blog-hero-img"
            width="1200"
            height="630"
            loading="eager"
          />
          <p className="blog-img-credit">Foto: Ella Olsson / Pexels</p>
        </div>

        <article className="prose">

          <nav className="toc" aria-label="Índice del artículo">
            <p className="toc-title">En este artículo</p>
            <ol className="toc-list">
              <li><a href="#que-es">Qué es el ayuno intermitente en la práctica</a></li>
              <li><a href="#que-comer">Qué comer (y evitar) en la ventana alimentaria</a></li>
              <li><a href="#menu">Menú de 7 días</a></li>
              <li><a href="#lista">Lista de compras de la semana</a></li>
              <li><a href="#errores">Errores que arruinan el ayuno</a></li>
              <li><a href="#faq">Preguntas frecuentes</a></li>
            </ol>
          </nav>

          {/* QUÉ ES */}
          <h2 id="que-es">Qué es el ayuno intermitente en la práctica</h2>

          <p>
            El ayuno intermitente no define qué comes. Define cuándo. El protocolo más popular es el 16:8: pasas 16 horas sin comer y concentras las comidas en una ventana de 8 horas — casi siempre de mediodía a las 8pm, de modo que la cena termina antes de dormir y el ayuno corre durante la noche, que de todas formas ya es tiempo sin comer.
          </p>
          <p>
            En la práctica, eso significa saltarte el desayuno y comer dos comidas principales: una cerca del mediodía, otra a media tarde o al inicio de la noche. Quien entrena temprano suele adelantar la ventana, por ejemplo de 10am a 6pm. El horario exacto importa menos que la constancia.
          </p>
          <p>
            Lo que nadie te avisa: saltarte el desayuno se vuelve fácil después de la primera semana. Lo que sigue siendo difícil es decidir, todos los días, qué va en las dos comidas que quedan. Con menos comidas, cada una pesa más — si arruinas el almuerzo, no hay una cena extra que lo compense.
          </p>
          <p>
            Las encuestas sobre hábitos de compra muestran una y otra vez que buena parte de las personas van al supermercado sin ninguna lista. Suma eso a un ayuno que reduce tus comidas de cinco a dos, y la fatiga de decisión se duplica. Este menú resuelve eso antes de que abras el refrigerador con hambre.
          </p>

          {/* QUÉ COMER */}
          <div className="h2-img-block">
            <img
              src="https://images.pexels.com/photos/12499380/pexels-photo-12499380.jpeg?auto=compress&cs=tinysrgb&w=760&h=380"
              alt="Mesa con rodajas de manzana, una tabla de calorías y un vaso de agua para controlar la ventana alimentaria"
              className="blog-inline-img"
              width="760"
              height="380"
              loading="lazy"
            />
            <p className="blog-img-credit">Foto: Spencer Stone / Pexels</p>
          </div>

          <h2 id="que-comer" className="img-above">Qué comer (y evitar) en la ventana alimentaria</h2>

          <p>
            Con dos comidas en vez de tres o cuatro, cada plato tiene que aguantar el hambre por más tiempo. La proteína y la grasa buena hacen ese trabajo mejor que el carbohidrato refinado solo.
          </p>

          <ul className="item-list">
            <li><strong>Proteínas</strong> — huevo, pollo, carne, pescado, queso, yogur natural. La base de saciedad de cada comida.</li>
            <li><strong>Grasas buenas</strong> — aceite de oliva, aguacate, frutos secos, semillas. Sostienen el hambre hasta la próxima ventana.</li>
            <li><strong>Vegetales y fibra</strong> — hojas verdes, ensaladas, verduras cocidas. Volumen en el plato sin exceso de calorías.</li>
            <li><strong>Carbohidratos de verdad</strong> — arroz, camote, frijoles, en cantidad moderada. Combustible, no el enemigo.</li>
            <li><strong>Agua, café y té sin azúcar</strong> — las únicas bebidas que no rompen el ayuno fuera de la ventana.</li>
          </ul>

          <p>
            Lo que sale del plato durante el ayuno no es el azúcar en sí — es cualquier cosa con calorías fuera de la ventana. Café con leche, jugo, refresco, dulces, chicle con azúcar: todo eso rompe el ayuno, incluso en cantidades pequeñas.
          </p>
          <p>
            Dentro de la ventana, la regla real es no repetir el error clásico: compensar 16 horas sin comer con un plato gigante que dispara el hambre antes de la siguiente comida. La fibra y la proteína al inicio de la comida ayudan a evitarlo.
          </p>

          {/* MENÚ 7 DÍAS */}
          <h2 id="menu">Menú de 7 días</h2>

          <p>
            El menú de abajo usa la ventana de mediodía a 8pm, con dos comidas al día. Ajusta el horario a tu rutina — lo que importa es mantener las 8 horas de ventana y repetir los mismos ingredientes en formatos distintos, para no gastar tiempo ni dinero extra en el supermercado.
          </p>

          <ol className="tip-list">
            <li className="tip-item">
              <div className="tip-num">1</div>
              <div className="tip-body">
                <strong>Lunes</strong>
                <span>
                  Comida 1 (mediodía): Pollo a la plancha, arroz y ensalada de hojas verdes<br />
                  Comida 2 (7:30pm): Omelette de queso con aguacate
                </span>
              </div>
            </li>
            <li className="tip-item">
              <div className="tip-num">2</div>
              <div className="tip-body">
                <strong>Martes</strong>
                <span>
                  Comida 1 (mediodía): Carne molida, frijoles y calabacita salteada<br />
                  Comida 2 (7:30pm): Yogur natural con frutos secos y huevo cocido
                </span>
              </div>
            </li>
            <li className="tip-item">
              <div className="tip-num">3</div>
              <div className="tip-body">
                <strong>Miércoles</strong>
                <span>
                  Comida 1 (mediodía): Tilapia a la plancha, camote y brócoli<br />
                  Comida 2 (7:30pm): Wrap de pollo deshebrado con ensalada
                </span>
              </div>
            </li>
            <li className="tip-item">
              <div className="tip-num">4</div>
              <div className="tip-body">
                <strong>Jueves</strong>
                <span>
                  Comida 1 (mediodía): Pollo al curry con arroz<br />
                  Comida 2 (7:30pm): Omelette de espinaca con queso
                </span>
              </div>
            </li>
            <li className="tip-item">
              <div className="tip-num">5</div>
              <div className="tip-body">
                <strong>Viernes</strong>
                <span>
                  Comida 1 (mediodía): Carne asada, frijoles y col rizada salteada<br />
                  Comida 2 (7:30pm): Ensalada de atún con aceite de oliva y huevo
                </span>
              </div>
            </li>
            <li className="tip-item">
              <div className="tip-num">6</div>
              <div className="tip-body">
                <strong>Sábado</strong>
                <span>
                  Comida 1 (mediodía): Hamburguesa casera sin pan con ensalada<br />
                  Comida 2 (7:30pm): Pescado al horno con vegetales asados
                </span>
              </div>
            </li>
            <li className="tip-item">
              <div className="tip-num">7</div>
              <div className="tip-body">
                <strong>Domingo</strong>
                <span>
                  Comida 1 (mediodía): Pollo asado, arroz y ejotes<br />
                  Comida 2 (7:30pm): Omelette de tomate y queso
                </span>
              </div>
            </li>
          </ol>

          <p>
            Cambia cualquier proteína por otra que ya tengas en casa — el formato importa más que el ingrediente exacto. Para armar este menú directo en la app y generar la lista de compras de la semana, el{' '}
            <a href="/es/funcionalidades/cardapio-semanal">menú semanal</a> de Mise lo hace automáticamente.
          </p>

          {/* LISTA DE COMPRAS */}
          <div className="h2-img-block">
            <img
              src="https://images.pexels.com/photos/8845104/pexels-photo-8845104.jpeg?auto=compress&cs=tinysrgb&w=760&h=380"
              alt="Mujer escribiendo la lista de compras en un cuaderno sobre la encimera de la cocina"
              className="blog-inline-img"
              width="760"
              height="380"
              loading="lazy"
            />
            <p className="blog-img-credit">Foto: Yaroslav Shuraev / Pexels</p>
          </div>

          <h2 id="lista" className="img-above">Lista de compras de la semana</h2>

          <p>
            La lista de abajo cubre los siete días del menú anterior, para una persona. Duplica las cantidades si son dos.
          </p>

          <ul className="item-list">
            <li><strong>Proteínas</strong> — pollo (1kg), carne molida (500g), tilapia (2 filetes), atún en lata (2 latas), huevos (1 docena), pescado para hornear (2 filetes)</li>
            <li><strong>Lácteos</strong> — queso, yogur natural</li>
            <li><strong>Carbohidratos</strong> — arroz, frijoles, camote, pan para wraps</li>
            <li><strong>Vegetales</strong> — hojas verdes, brócoli, col rizada, ejotes, calabacita, tomate</li>
            <li><strong>Extras</strong> — aguacate, frutos secos, aceite de oliva, curry en polvo</li>
          </ul>

          <p>
            Para no comprar de nuevo el arroz que ya tienes en la alacena, revisa primero tu{' '}
            <a href="/es/funcionalidades/despensa">despensa</a> en Mise y convierte solo lo que falta en una{' '}
            <a href="/es/funcionalidades/lista-de-compras">lista de compras</a>.
          </p>

          {/* ERRORES */}
          <h2 id="errores">Errores que arruinan el ayuno</h2>

          <p>
            La mayoría de los tropiezos en el ayuno intermitente no son de fuerza de voluntad. Son de planificación — las mismas decisiones de siempre, solo que con menos tiempo para tomarlas.
          </p>

          <ul className="item-list">
            <li><strong>Romper el ayuno con café endulzado</strong> — el azúcar cuenta aunque sea una cucharadita.</li>
            <li><strong>Llegar con hambre extrema a la primera comida</strong> — el resultado casi siempre es comer de más y sentirte mal después.</li>
            <li><strong>Entrenar fuerte sin ajustar el horario</strong> — el entrenamiento intenso al final de un ayuno largo suele pesar más de lo que ayuda.</li>
            <li><strong>No tener nada listo en la despensa</strong> — decidir el menú con hambre es receta segura para pedir comida a domicilio.</li>
            <li><strong>Cambiar la ventana todos los días</strong> — el cuerpo se adapta a una rutina, no a un horario al azar.</li>
          </ul>

          <p>
            La ventana de 8 horas no es tan rígida como parece en el papel. Lo que realmente marca la diferencia es repetir el mismo horario día tras día — el resto se acomoda solo después de una o dos semanas.
          </p>

          {/* FAQ */}
          <h2 id="faq">Preguntas frecuentes sobre el ayuno intermitente</h2>
          <ul className="faq-list">
            <li className="faq-item">
              <p className="faq-q">¿El ayuno intermitente 16:8 funciona para quien cocina en casa?</p>
              <p className="faq-a">
                Funciona mejor para quien cocina en casa que para quien depende de restaurantes, porque puedes controlar exactamente qué entra en las dos comidas de la ventana. El punto clave es planificar: con menos comidas, cada una tiene que rendir más — proteína, grasa buena y vegetales, no solo carbohidrato rápido.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">¿Qué puedo tomar durante las 16 horas de ayuno?</p>
              <p className="faq-a">
                Agua, café solo y té sin endulzar no rompen el ayuno, porque tienen cero o casi cero calorías. El agua con gas también sirve. El problema empieza con cualquier cosa que tenga calorías — leche, azúcar, endulzante calórico, jugo, refresco.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">¿El café con endulzante rompe el ayuno?</p>
              <p className="faq-a">
                Depende del endulzante. La estevia y la sucralosa puras, en cantidad normal, tienen un efecto calórico insignificante y la mayoría de los protocolos las consideran aceptables. El azúcar y la miel sí tienen calorías reales y rompen el ayuno.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">¿El ayuno intermitente realmente ayuda a bajar de peso?</p>
              <p className="faq-a">
                Ayuda cuando el resultado es un déficit calórico a lo largo de la semana — el ayuno funciona porque reduce el número de comidas en las que podrías excederte. No es magia metabólica: comer el doble en las dos comidas anula el efecto.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">¿Puedo entrenar en ayunas?</p>
              <p className="faq-a">
                El ejercicio leve a moderado suele ser tranquilo en ayunas, sobre todo cerca del final de la ventana de ayuno. El entrenamiento de alta intensidad puede necesitar un ajuste — entrenar justo antes de la primera comida suele funcionar mejor.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">¿Quién no debería hacer ayuno intermitente?</p>
              <p className="faq-a">
                Embarazadas, personas en lactancia, quien tenga antecedentes de trastorno alimentario, personas con diabetes que usan insulina y niños no deben hacer ayuno intermitente sin supervisión médica. Quien controla alguna condición con medicamentos también debe consultar a un profesional antes.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">¿Cuánto tiempo tarda el cuerpo en acostumbrarse al ayuno?</p>
              <p className="faq-a">
                La mayoría encuentra los primeros 3-5 días como los más difíciles, con hambre fuerte a media mañana. Después de 1-2 semanas de rutina constante, el apetito suele ajustarse. Empezar con una ventana más amplia (10-12h) y acortarla poco a poco facilita la adaptación.
              </p>
            </li>
          </ul>

          <div className="blog-author">
            <div className="blog-author-info">
              <p className="blog-author-name">Gus</p>
              <p className="blog-author-bio">
                Fundador de Mise. Va al supermercado cada semana y todavía a veces olvida un ingrediente.
                Construyó la app para resolver el problema que él mismo tenía en la cocina.
              </p>
            </div>
          </div>

          <div className="blog-cta reveal">
            <p className="blog-cta-title">Menú semanal listo. Lista de compras también.</p>
            <p className="blog-cta-desc">
              Con Mise, armas el <a href="/es/funcionalidades/cardapio-semanal">menú semanal</a> y la{' '}
              <a href="/es/funcionalidades/lista-de-compras">lista de compras</a> sale sola, cruzada con lo que ya tienes en la despensa.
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
