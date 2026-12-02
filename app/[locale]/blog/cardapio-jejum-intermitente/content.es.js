import RevealObserver from '../../../../components/RevealObserver'
import { BrandIcon } from '../../../../components/Icon'
import SiteNav from '../../../../components/SiteNav'

export const metadata = {
  title: 'Menú de ayuno intermitente 16:8: qué comer en la ventana',
  description: 'Menú de ayuno intermitente 16:8: qué comer en la ventana de alimentación, un día completo de ejemplo y cómo armar la lista de compras de toda la semana.',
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
    title: 'Menú de ayuno intermitente 16:8: qué comer en la ventana',
    description: 'Menú de ayuno intermitente 16:8: qué comer en la ventana de alimentación, un día completo de ejemplo y cómo armar la lista de compras de toda la semana.',
    type: 'article',
    url: 'https://www.miseemcasa.com.br/es/blog/cardapio-jejum-intermitente',
    images: [
      {
        url: 'https://images.pexels.com/photos/1640771/pexels-photo-1640771.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630',
        width: 1200,
        height: 630,
        alt: 'Recipientes de comida preparada con garbanzos, falafel, arroz y vegetales — comidas para la ventana de alimentación del ayuno intermitente',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Menú de ayuno intermitente 16:8: qué comer en la ventana',
    description: 'Menú de ayuno intermitente 16:8: qué comer en la ventana de alimentación, un día completo de ejemplo y cómo armar la lista de compras de toda la semana.',
    images: ['https://images.pexels.com/photos/1640771/pexels-photo-1640771.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630'],
  },
}

export const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: '¿Qué es en la práctica el ayuno intermitente 16:8?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Es pasar 16 horas del día sin comer y concentrar todas las comidas en una ventana de 8 horas. En la práctica, la mayoría se salta el desayuno y come entre el mediodía y las 8pm. Las 16 horas incluyen el sueño, así que la mitad del ayuno ya pasa mientras duermes.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Puedo tomar café durante el ayuno?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Sí, siempre que sea café solo, sin azúcar, leche ni edulcorante con calorías. El café negro, el té sin azúcar y el agua con gas no rompen el ayuno porque tienen calorías cercanas a cero. Un chorrito de leche todos los días es discutible — para un ayuno estricto, usa canela o nada.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Qué comer para romper el ayuno sin sentirte mal?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Empieza con algo ligero y con proteína — huevo, yogur natural o una fruta con frutos secos. Un plato pesado y grasoso como primera comida después de 16 horas suele causar molestias digestivas. Deja la comida más completa para 1-2 horas después de abrir la ventana.',
      },
    },
    {
      '@type': 'Question',
      name: '¿El ayuno intermitente realmente ayuda a bajar de peso?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Funciona si el resultado es un déficit calórico a lo largo de la semana — el mecanismo es el mismo de cualquier dieta. La ventaja del 16:8 es que restringir el horario suele reducir de forma natural cuánto comes, sin necesidad de contar calorías. Sin déficit, comer el doble en 8 horas no ayuda a nadie.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Quién no debería hacer ayuno intermitente?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Personas embarazadas o en lactancia, quienes tienen antecedentes de trastornos alimentarios, personas con diabetes que usan insulina, y niños y adolescentes en crecimiento deben evitarlo o hacerlo solo con supervisión médica. Si tomas medicamentos que deben ingerirse con alimento, consulta a un profesional antes de empezar.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Es necesario contar calorías haciendo ayuno intermitente?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'No es obligatorio, pero ayuda al principio. Mucha gente compensa la ventana corta comiendo más concentrado y termina sin perder ni ganar peso. Si el objetivo es bajar de peso, vale la pena llevar registro por 1-2 semanas para calibrar el tamaño de las porciones.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Cuánto tarda el cuerpo en adaptarse al ayuno intermitente?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'La mayoría de las personas siente hambre incómoda los primeros 3-7 días, sobre todo a la hora en que solían comer antes. Después de 1-2 semanas, el cuerpo suele ajustarse y el hambre matutina disminuye. El dolor de cabeza en los primeros días es común y suele pasar solo.',
      },
    },
  ],
}

export const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'Menú de ayuno intermitente 16:8: qué comer en la ventana',
  description: 'Menú de ayuno intermitente 16:8: qué comer en la ventana de alimentación, un día completo de ejemplo y cómo armar la lista de compras de toda la semana.',
  image: 'https://images.pexels.com/photos/1640771/pexels-photo-1640771.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630',
  datePublished: '2026-09-18',
  dateModified: '2026-09-18',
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

export default function AyunoIntermitenteEs() {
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
            <time className="blog-date" dateTime="2026-09-18">18 sep. 2026</time>
            <span className="blog-meta-sep">·</span>
            <span className="blog-read">9 min de lectura</span>
            <span className="blog-meta-sep">·</span>
            <a href="/es/blog" className="blog-meta-link">Blog</a>
          </div>

          <h1 className="blog-h1">
            Ayuno intermitente 16:8: menú práctico para no fallar en la ventana
          </h1>
          <p className="blog-desc">
            A las 11:58am tu estómago ya sabe que faltan dos minutos para el mediodía. El ayuno intermitente promete cambiar ese reloj interno — no con fuerza de voluntad, sino con una regla de horario simple. Entender el concepto nunca fue lo difícil. Saber qué poner en el plato cuando la ventana por fin se abre, sí.
          </p>

          <div className="answer-box">
            <p>
              Un <strong>menú de ayuno intermitente</strong> organiza tus comidas dentro de una ventana de horario restringida — el protocolo más común es el <strong>16:8</strong>: 16 horas sin comer, 8 horas para acomodar todo.
              Lo que cambia no es la lista de alimentos permitidos, es el horario. Proteína, fibra y grasa buena en cada comida son lo que realmente sostiene el hambre hasta que se abre la siguiente ventana.
            </p>
          </div>

          <img
            src="https://images.pexels.com/photos/1640771/pexels-photo-1640771.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630"
            alt="Recipientes de comida preparada con garbanzos, falafel, arroz y vegetales — comidas para la ventana de alimentación del ayuno intermitente"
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
              <li><a href="#que-es">Qué es el ayuno intermitente</a></li>
              <li><a href="#protocolo">Cómo funciona el protocolo 16:8</a></li>
              <li><a href="#que-comer">Qué comer en la ventana de alimentación</a></li>
              <li><a href="#menu-ejemplo">Un día completo de menú para copiar</a></li>
              <li><a href="#romper-ayuno">Cómo romper el ayuno sin excederte</a></li>
              <li><a href="#errores">Errores que sabotean el ayuno</a></li>
              <li><a href="#planificar">Cómo planificar esto en la práctica</a></li>
              <li><a href="#faq">Preguntas frecuentes</a></li>
            </ol>
          </nav>

          {/* QUÉ ES */}
          <h2 id="que-es">Qué es el ayuno intermitente</h2>

          <p>
            El ayuno intermitente no es una dieta en el sentido tradicional. No hay lista de alimentos prohibidos ni conteo obligatorio de macros. Es un patrón de horario: concentras las comidas en una ventana y pasas el resto del día sin comer.
          </p>
          <p>
            El protocolo más popular es el 16:8 — 16 horas de ayuno, 8 horas de ventana de alimentación. Existen variantes más largas, como el 18:6 o el 20:4, y el ayuno en días alternos, mucho más restrictivo. Para quien empieza, el 16:8 es el punto de entrada más realista.
          </p>
          <p>
            Lo que casi nadie te dice: la mitad de esas 16 horas de ayuno ya pasan mientras duermes. Si duermes 8 horas y te saltas el desayuno, llegas al almuerzo con más de la mitad del trabajo hecho sin darte cuenta.
          </p>
          <p>
            El objetivo práctico no es sufrir de hambre. Es darle al cuerpo un período largo sin digestión activa, algo que para muchas personas también simplifica la rutina — menos comidas que planear, una decisión menos en la mañana con las prisas.
          </p>

          {/* PROTOCOLO 16:8 */}
          <div className="h2-img-block">
            <img
              src="https://images.pexels.com/photos/12499380/pexels-photo-12499380.jpeg?auto=compress&cs=tinysrgb&w=760&h=380"
              alt="Rodajas de manzana junto a una tabla de planificación de comidas y un vaso de agua sobre una mesa de madera"
              className="blog-inline-img"
              width="760"
              height="380"
              loading="lazy"
            />
            <p className="blog-img-credit">Foto: Spencer Stone / Pexels</p>
          </div>

          <h2 id="protocolo" className="img-above">Cómo funciona el protocolo 16:8</h2>

          <p>
            Elige un horario de inicio y cierre para tu ventana y mantenlo igual todos los días — la rutina es lo que ayuda al cuerpo a adaptarse más rápido. Los dos horarios más comunes son mediodía-8pm (te saltas el desayuno, cenas temprano) y 10am-6pm (cenas más temprano, sin snack nocturno).
          </p>
          <p>
            Fuera de la ventana, se permite: agua, café solo, té sin azúcar y agua con gas. Cualquier cosa con calorías —incluido un chorrito de leche o un edulcorante calórico— técnicamente rompe el ayuno, aunque sea poco.
          </p>
          <p>
            Dentro de la ventana, comes con normalidad. No existe restricción de grupo alimentario en el 16:8 puro — la variable que importa es el horario, no el plato. Combinar el ayuno con low carb o un déficit calórico es sumar dos métodos, no un requisito del protocolo.
          </p>
          <p>
            La primera semana suele ser la más difícil, con hambre justo a la hora en que solías comer antes. Después de eso, la mayoría reporta que el hambre matutina disminuye — el cuerpo aprende el nuevo horario igual que aprendió el anterior.
          </p>

          {/* QUÉ COMER */}
          <h2 id="que-comer">Qué comer en la ventana de alimentación</h2>

          <p>
            Aquí está el error más común: tratar la ventana corta como licencia para comer cualquier cosa en cualquier cantidad. Eso sabotea el propio objetivo, ya sea bajar de peso o solo tener más energía durante el día.
          </p>
          <p>
            <strong>Proteína en cada comida.</strong> Huevo, pollo, pescado, tofu, yogur griego, frijoles. Es el macronutriente que más sostiene la saciedad dentro de una ventana corta — sin suficiente proteína, el hambre vuelve demasiado rápido.
          </p>
          <p>
            <strong>Grasa buena con moderación.</strong> Aceite de oliva, palta o aguacate, frutos secos. Ayuda con la saciedad y la absorción de vitaminas, pero en exceso le quita espacio calórico a otros grupos importantes.
          </p>
          <p>
            <strong>Fibra y vegetales en volumen.</strong> Hojas verdes, verduras, fruta con cáscara. Ocupan espacio en el estómago sin costar muchas calorías — algo útil cuando solo tienes 8 horas para acomodar la comida de todo el día.
          </p>
          <p>
            <strong>Carbohidrato de calidad, no cero.</strong> Arroz, camote, avena, frijoles. Eliminar el carbohidrato por completo no es un requisito del ayuno intermitente — es una decisión aparte, y para la mayoría de las personas activas, el carbohidrato de calidad ayuda a sostener la ventana sin cansancio.
          </p>
          <p>
            Lo que casi siempre falla: saltar directo a las frituras y ultraprocesados porque &quot;total, solo voy a comer 3 veces&quot;. Tres comidas malas siguen siendo tres comidas malas — solo que concentradas en menos tiempo.
          </p>

          {/* MENÚ DE EJEMPLO */}
          <h2 id="menu-ejemplo">Un día completo de menú para copiar (ventana mediodía-8pm)</h2>

          <p>
            Un ejemplo real, pensado para quien cocina en casa y no quiere inventar una receta nueva cada día. Ajusta las porciones según tu peso, altura y nivel de actividad — esto es un punto de partida, no una receta médica.
          </p>
          <p>
            <strong>Mediodía — se abre la ventana.</strong> Tortilla de 2-3 huevos con espinaca y queso, una rebanada de pan integral, café sin azúcar. Ligero, para no sobrecargar un estómago que llevaba 16 horas en ayuno.
          </p>
          <p>
            <strong>3:30pm — snack de la ventana.</strong> Yogur natural con una porción de fruta y una cucharada de granola, o un puñado de frutos secos con una fruta. Sostiene el hambre hasta la cena sin pesar.
          </p>
          <p>
            <strong>7:30pm — última comida.</strong> Pollo a la plancha o pescado al horno, arroz o camote, ensalada de hojas verdes con aceite de oliva y vegetales al vapor. Es la comida más completa del día — la última antes de que se cierre la ventana a las 8pm.
          </p>
          <p>
            Fuera de la ventana: agua siempre que la necesites, café solo si te ayuda a concentrarte, té sin azúcar antes de dormir. Nada de picar después de las 8pm, aunque el antojo llegue a las 10pm a mitad de una serie.
          </p>

          {/* ROMPER EL AYUNO */}
          <div className="h2-img-block">
            <img
              src="https://images.pexels.com/photos/1640775/pexels-photo-1640775.jpeg?auto=compress&cs=tinysrgb&w=760&h=380"
              alt="Recipientes de vidrio con comidas preparadas con maíz, aceitunas, tomate y lentejas sobre una encimera"
              className="blog-inline-img"
              width="760"
              height="380"
              loading="lazy"
            />
            <p className="blog-img-credit">Foto: Ella Olsson / Pexels</p>
          </div>

          <h2 id="romper-ayuno" className="img-above">Cómo romper el ayuno sin excederte</h2>

          <p>
            La primera comida después de 16 horas de ayuno no es el momento de atacar el plato más pesado del refrigerador. El estómago lleva rato vacío, y una comida demasiado grasosa como apertura suele causar molestias.
          </p>
          <p>
            Empieza ligero y con proteína: huevo, yogur, fruta con frutos secos. Espera 1-2 horas antes de la comida más completa del día — el cuerpo se ajusta mejor en dos pasos que en una sola comida gigante.
          </p>
          <p>
            Evita tomar mucho líquido junto con la primera comida sólida. Beber demasiada agua o refresco junto al plato le quita espacio al estómago para la comida real, y terminas con hambre otra vez en una hora.
          </p>

          {/* ERRORES COMUNES */}
          <h2 id="errores">Errores que sabotean el ayuno intermitente</h2>

          <ul className="item-list">
            <li><strong>Comer de más para &quot;compensar&quot; las horas sin comer</strong> — esto anula cualquier déficit calórico y encima deja sensación de malestar</li>
            <li><strong>Endulzar el café pensando que no cuenta</strong> — el azúcar y la miel tienen calorías y técnicamente rompen el ayuno</li>
            <li><strong>Saltarte la proteína en las dos primeras comidas</strong> — sin ella, el hambre vuelve mucho antes de la siguiente ventana</li>
            <li><strong>Cambiar el horario de la ventana todos los días</strong> — el cuerpo se adapta con rutina, no con un horario al azar</li>
            <li><strong>Entrenar fuerte en un ayuno prolongado sin adaptación</strong> — el mareo y la caída de rendimiento son señales de ajustar el horario</li>
          </ul>

          <p>
            Ninguno de estos errores es falta de disciplina. Son ajustes de horario y planificación — el tipo de cosa que se vuelve mucho más fácil cuando ya sabes con anticipación qué vas a comer en la ventana del día siguiente.
          </p>

          {/* PLANIFICAR EN LA PRÁCTICA */}
          <h2 id="planificar">Cómo planificar esto en la práctica</h2>

          <p>
            El ayuno intermitente con pocas comidas al día tiene una ventaja que casi nadie menciona: queda menos margen para improvisar. Con 8 horas de ventana y 2-3 comidas, cada una tiene que aportar proteína, fibra y saciedad — no puedes &quot;resolverla&quot; con lo que haya sobrado en el refrigerador.
          </p>
          <p>
            Esto funciona mucho mejor con un <a href="/es/funcionalidades/cardapio-semanal">menú semanal</a> definido con anticipación, en lugar de decidir sobre la marcha qué va a ser la comida del mediodía. Cuando las comidas de la semana ya están elegidas, la única decisión que queda es abrir el refrigerador y cocinar.
          </p>
          <p>
            Lo mismo aplica para la <a href="/es/funcionalidades/despensa">despensa</a>. Huevo, yogur, frutos secos y verduras deben estar en casa antes de que llegue el hambre del mediodía, no después. Una <a href="/es/funcionalidades/lista-de-compras">lista de compras</a> armada a partir del menú de la semana evita la forma más común de sabotaje: abrir la ventana de alimentación y no tener nada listo para comer.
          </p>
          <p>
            Si ya probaste antes un <a href="/es/blog/cardapio-semanal-simples-caseiro">menú semanal sencillo y casero</a>, adaptarlo al ayuno intermitente es solo cuestión de reorganizar los horarios de las mismas comidas, no de reinventar toda la cocina.
          </p>

          {/* FAQ */}
          <h2 id="faq">Preguntas frecuentes sobre el menú de ayuno intermitente</h2>
          <ul className="faq-list">
            <li className="faq-item">
              <p className="faq-q">¿Qué es en la práctica el ayuno intermitente 16:8?</p>
              <p className="faq-a">
                Es pasar 16 horas sin comer y concentrar todas las comidas en una ventana de 8 horas. La mayoría se salta el desayuno y come entre el mediodía y las 8pm. Las 16 horas incluyen el sueño, así que la mitad del ayuno ya pasa mientras duermes.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">¿Puedo tomar café durante el ayuno?</p>
              <p className="faq-a">
                Sí, siempre que sea solo, sin azúcar, leche ni edulcorante con calorías. El café negro, el té sin azúcar y el agua con gas no rompen el ayuno. Un chorrito de leche es discutible — para un ayuno estricto, usa canela o nada.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">¿Qué comer para romper el ayuno sin sentirte mal?</p>
              <p className="faq-a">
                Empieza ligero y con proteína — huevo, yogur natural o fruta con frutos secos. Un plato pesado como primera comida después de 16 horas suele causar molestias digestivas. Deja la comida más completa para 1-2 horas después de abrir la ventana.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">¿El ayuno intermitente realmente ayuda a bajar de peso?</p>
              <p className="faq-a">
                Funciona si genera un déficit calórico a lo largo de la semana — el mismo mecanismo de cualquier dieta. La ventaja del 16:8 es que reduce de forma natural cuánto comes, sin contar calorías. Sin déficit, comer el doble en 8 horas no ayuda a nadie.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">¿Quién no debería hacer ayuno intermitente?</p>
              <p className="faq-a">
                Personas embarazadas o en lactancia, con antecedentes de trastornos alimentarios, personas con diabetes que usan insulina, y niños y adolescentes en crecimiento deben evitarlo o hacerlo solo con supervisión médica. Consulta a un profesional si tomas medicamentos con alimento.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">¿Es necesario contar calorías haciendo ayuno intermitente?</p>
              <p className="faq-a">
                No es obligatorio, pero ayuda al principio. Mucha gente compensa la ventana corta con comida más concentrada y no pierde ni gana peso. Para bajar de peso, vale la pena llevar registro por 1-2 semanas y calibrar las porciones.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">¿Cuánto tarda el cuerpo en adaptarse al ayuno intermitente?</p>
              <p className="faq-a">
                La mayoría siente hambre incómoda los primeros 3-7 días, sobre todo a la hora en que solía comer antes. Después de 1-2 semanas, el cuerpo suele ajustarse y el hambre matutina disminuye. El dolor de cabeza en los primeros días es común y suele pasar solo.
              </p>
            </li>
          </ul>

          <div className="blog-author">
            <div className="blog-author-info">
              <p className="blog-author-name">Gus</p>
              <p className="blog-author-bio">
                Fundador de Mise. Va al supermercado cada semana y todavía a veces se olvida de algún ingrediente.
                Creó la app para resolver el problema que él mismo tenía en la cocina.
              </p>
            </div>
          </div>

          <div className="blog-cta reveal">
            <p className="blog-cta-title">Ventana definida. Menú listo. Lista de compras hecha antes de que llegue el hambre.</p>
            <p className="blog-cta-desc">
              Con Mise, armas el <a href="/es/funcionalidades/cardapio-semanal">menú de la semana</a> con anticipación y generas la{' '}
              <a href="/es/funcionalidades/lista-de-compras">lista de compras</a> sin olvidar lo que debe estar en la despensa.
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
