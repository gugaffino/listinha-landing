import RevealObserver from '../../../../components/RevealObserver'
import { BrandIcon } from '../../../../components/Icon'
import SiteNav from '../../../../components/SiteNav'

export const metadata = {
  title: 'Lista de comida para picnic simple: qué llevar y cuánto',
  description: 'Lista de comida para un picnic simple por categoría, cuánto llevar por persona y cómo guardar todo en la hielera para que nada se dañe con el calor del verano.',
  alternates: {
    canonical: 'https://www.miseemcasa.com.br/es/blog/lista-de-comidas-para-piquenique-simples',
    languages: {
      pt: 'https://www.miseemcasa.com.br/pt/blog/lista-de-comidas-para-piquenique-simples',
      en: 'https://www.miseemcasa.com.br/en/blog/lista-de-comidas-para-piquenique-simples',
      es: 'https://www.miseemcasa.com.br/es/blog/lista-de-comidas-para-piquenique-simples',
      'x-default': 'https://www.miseemcasa.com.br/pt/blog/lista-de-comidas-para-piquenique-simples',
    },
  },
  openGraph: {
    title: 'Lista de comida para picnic simple: qué llevar y cuánto',
    description: 'Lista de comida para un picnic simple por categoría, cuánto llevar por persona y cómo guardar todo en la hielera para que nada se dañe con el calor del verano.',
    type: 'article',
    url: 'https://www.miseemcasa.com.br/es/blog/lista-de-comidas-para-piquenique-simples',
    images: [
      {
        url: 'https://images.pexels.com/photos/8845104/pexels-photo-8845104.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630',
        width: 1200,
        height: 630,
        alt: 'Mujer anotando la lista del picnic en un cuaderno antes de salir',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Lista de comida para picnic simple: qué llevar y cuánto',
    description: 'Lista de comida para un picnic simple por categoría, cuánto llevar por persona y cómo guardar todo en la hielera para que nada se dañe con el calor del verano.',
    images: ['https://images.pexels.com/photos/8845104/pexels-photo-8845104.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630'],
  },
}

export const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: '¿Cuánta comida llevar por persona a un picnic?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Una cuenta práctica es 300-350g de comida sólida por persona cuando el picnic reemplaza una comida completa, o 150-200g si es solo una merienda. Suma 1-2 frutas y un postre por persona. Para bebida, calcula 750ml por persona, más si hace calor.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Qué comida aguanta fuera del refrigerador en un picnic?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'El pan, el queso curado, los embutidos, la fruta entera, las galletas y los bizcochos secos aguantan bien unas horas sin hielo. El riesgo está en las ensaladas con mayonesa, las cremas y cualquier cosa con huevo crudo o lácteo fresco: eso debe quedarse en la hielera todo el tiempo, no solo durante el transporte.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Hielera rígida o bolsa térmica: cuál conviene para el picnic?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'La hielera rígida mantiene el hielo sólido por más tiempo y aguanta mejor el sol directo. La bolsa térmica es más fácil de llevar en la mochila o en transporte público, pero pierde el frío más rápido. Para un picnic que dura toda la tarde, usa la hielera. Para una merienda rápida de 1-2 horas, la bolsa resuelve.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Qué nunca puede faltar en la canasta del picnic?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Destapador o sacacorchos, servilletas, una bolsa para la basura y una manta o lona para sentarse. Son los cuatro artículos que no tienen nada de comida pero deciden si el picnic funciona. Olvidar cualquiera de ellos suele ser el momento en que alguien tiene que volver corriendo a casa.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Se puede hacer un picnic sin canasta y manta elegante?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Sí, y la mayoría de los picnics reales funcionan así. Una mochila, una bolsa de mercado grande y una sábana vieja de casa cumplen la misma función. Lo que importa es la lista de comida y el aislamiento térmico, la estética de la canasta es lo de menos.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Cuánto tiempo puede estar la comida fuera sin dañarse con el calor?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'La regla general es 2 horas fuera del refrigerador a temperatura ambiente, y solo 1 hora si la temperatura supera los 32°C, algo común en un picnic de verano al sol directo. Después de ese plazo, el riesgo de contaminación sube aunque el alimento se vea y huela normal.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Qué bebida llevar además de agua a un picnic?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'El jugo natural o el té helado en termo aguantan bien el calor sin necesitar hielo extra, porque ya salen fríos de casa. Las bebidas en lata viajan fácil pero ocupan espacio en la hielera. Si hay alcohol, llévalo separado del hielo que toca la comida y déjalo para el final.',
      },
    },
  ],
}

export const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'Lista de comida para picnic simple: qué llevar y cuánto',
  description: 'Lista de comida para un picnic simple por categoría, cuánto llevar por persona y cómo guardar todo en la hielera para que nada se dañe con el calor del verano.',
  image: 'https://images.pexels.com/photos/8845104/pexels-photo-8845104.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630',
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
    '@id': 'https://www.miseemcasa.com.br/es/blog/lista-de-comidas-para-piquenique-simples',
  },
}

export const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.miseemcasa.com.br' },
    { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://www.miseemcasa.com.br/es/blog' },
    { '@type': 'ListItem', position: 3, name: 'Lista de picnic', item: 'https://www.miseemcasa.com.br/es/blog/lista-de-comidas-para-piquenique-simples' },
  ],
}

export default function PiqueniqueEs() {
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
            <li className="breadcrumb-current" aria-current="page">Lista de picnic</li>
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
            Lista de picnic: qué llevar sin exagerar en la canasta
          </h1>
          <p className="blog-desc">
            Todo picnic tiene el mismo momento: la manta tendida, la canasta abierta, y alguien pregunta dónde quedó el destapador. Esta lista resuelve eso antes de que pase: qué comprar por categoría, cuánto llevar por persona y cómo guardarlo todo sin que se dañe con el calor.
          </p>

          <div className="answer-box">
            <p>
              Una <strong>lista de picnic simple</strong> cubre cuatro grupos: comida que no necesita plato ni cubiertos, bebida con aislamiento térmico, platos desechables o lavables y los artículos pequeños que nadie recuerda hasta que los necesita.
              Para 4 personas en un picnic que reemplaza una comida completa, la cuenta ronda <strong>1,2-1,4kg de comida sólida y 3 litros de bebida</strong>.
              Ajusta hacia arriba si el sol está fuerte: todos terminan tomando más agua de la que planean.
            </p>
          </div>

          <img
            src="https://images.pexels.com/photos/8845104/pexels-photo-8845104.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630"
            alt="Mujer anotando la lista del picnic en un cuaderno antes de salir"
            className="blog-hero-img"
            width="1200"
            height="630"
            loading="eager"
          />
          <p className="blog-img-credit">Foto: Yaroslav Shuraev / Pexels</p>
        </div>

        <article className="prose">

          <nav className="toc" aria-label="Índice del artículo">
            <p className="toc-title">En este artículo</p>
            <ol className="toc-list">
              <li><a href="#que-llevar">Qué llevar a un picnic sin exagerar</a></li>
              <li><a href="#lista-por-categoria">Lista de comida por categoría</a></li>
              <li><a href="#bebida-hielera">Bebida y hielera: lo que no puede faltar</a></li>
              <li><a href="#lo-que-se-olvida">Platos, servilletas y lo que todos olvidan</a></li>
              <li><a href="#cantidad-por-persona">Cuánto comprar por persona</a></li>
              <li><a href="#guardar-transportar">Cómo guardar y transportar sin que se dañe con el calor</a></li>
              <li><a href="#faq">Preguntas frecuentes</a></li>
            </ol>
          </nav>

          {/* QUÉ LLEVAR */}
          <h2 id="que-llevar">Qué llevar a un picnic sin exagerar</h2>

          <p>
            El picnic suele terminar en uno de dos extremos. O alguien prepara un menú entero con tres ensaladas y un pastel que no sobrevive el viaje, o sale de casa con lo que encontró en el refrigerador y descubre en el parque que el destapador se quedó en la cocina. Los dos fallan por el mismo motivo: decidir la comida sin decidir la logística junto con ella.
          </p>
          <p>
            La forma más simple de evitarlo es tratar el picnic como una compra, no como una receta. No necesitas cocinar nada especial, solo decidir qué va en la canasta antes de salir, organizado por categoría. Es la misma lógica de cualquier <a href="/es/funcionalidades/lista-de-compras">lista de compras</a>: separar por grupo evita olvidar algo y evita comprar lo mismo dos veces.
          </p>
          <p>
            Esta lista cubre los cuatro grupos que hacen funcionar un picnic: comida que se come con la mano, bebida con buen aislamiento, platos y el conjunto de artículos pequeños que nadie recuerda hasta el momento exacto en que los necesita.
          </p>

          {/* LISTA POR CATEGORÍA */}
          <div className="h2-img-block">
            <img
              src="https://images.pexels.com/photos/7543099/pexels-photo-7543099.jpeg?auto=compress&cs=tinysrgb&w=760&h=380"
              alt="Pila de panes frescos listos para rellenar y llevar al picnic"
              className="blog-inline-img"
              width="760"
              height="380"
              loading="lazy"
            />
            <p className="blog-img-credit">Foto: Daniel Dan / Pexels</p>
          </div>

          <h2 id="lista-por-categoria" className="img-above">Lista de comida por categoría</h2>

          <p>
            La regla de oro del picnic es simple: si necesitas plato, cuchillo y tenedor para comerlo sentado en una mesa, no es comida de picnic. La comida correcta se come con la mano, de pie o sentado en la manta, sin derramar nada ni necesitar cubiertos.
          </p>

          <h3>Para comer con la mano</h3>
          <ul className="item-list">
            <li><strong>Sándwich clásico</strong> — envuelto en papel aluminio, aguanta bien el transporte</li>
            <li><strong>Empanadas u hojaldres horneados</strong> — ya horneados, no los que hay que freír en el momento</li>
            <li><strong>Tabla de quesos y embutidos curados</strong> — no necesita mucho hielo, solo sombra</li>
            <li><strong>Brochetas de fruta o queso</strong> — porción individual, sin plato</li>
            <li><strong>Mini quiches o tartas saladas</strong> — ya cortados antes de salir de casa</li>
          </ul>

          <h3>Frutas que viajan bien</h3>
          <ul className="item-list">
            <li><strong>Uvas, fresas y cerezas</strong> — ya lavadas en un recipiente cerrado</li>
            <li><strong>Plátano y manzana</strong> — la cáscara protege, no necesita recipiente</li>
            <li><strong>Sandía y melón en cubos</strong> — en un recipiente con tapa, no sobre la cáscara</li>
            <li><strong>Mandarina</strong> — se pela con la mano, cero desorden en la manta</li>
          </ul>

          <h3>Postres que no se derriten</h3>
          <ul className="item-list">
            <li><strong>Brownies o galletas</strong> — aguantan el calor mucho mejor que cualquier cosa con crema</li>
            <li><strong>Barras de granola o cereal</strong> — resuelven sin necesitar empaque extra</li>
            <li><strong>Panqué o bizcocho</strong> — se corta en rebanadas y se envuelve por separado</li>
          </ul>

          <p>
            Fíjate en lo que no está en la lista: ensaladas con mayonesa, postres con crema batida, cualquier cosa que necesite estar fría todo el tiempo para ser segura. Eso no significa que no puedas llevarlos, solo que deben quedarse en la hielera de principio a fin, nunca sueltos en la canasta.
          </p>

          {/* BEBIDA Y HIELERA */}
          <div className="h2-img-block">
            <img
              src="https://images.pexels.com/photos/8880742/pexels-photo-8880742.jpeg?auto=compress&cs=tinysrgb&w=760&h=380"
              alt="Bebida fría con hielo — para mantenerse hidratado en un picnic de calor"
              className="blog-inline-img"
              width="760"
              height="380"
              loading="lazy"
            />
            <p className="blog-img-credit">Foto: Ron Lach / Pexels</p>
          </div>

          <h2 id="bebida-hielera" className="img-above">Bebida y hielera: lo que no puede faltar</h2>

          <p>
            El agua es lo que todos subestiman. La cuenta correcta es al menos 750ml por persona, duplicando si el picnic va a estar al sol directo por más de dos horas. El jugo natural y el té helado en termo aguantan el calor sin depender de hielo extra, porque ya salen fríos de casa.
          </p>
          <p>
            Las bebidas en lata viajan fácil, pero ocupan espacio en la hielera que podría usar la comida que sí necesita frío. Si el picnic incluye alcohol, llévalo separado del compartimento que toca la comida, y déjalo para el final, después de que todos hayan comido.
          </p>
          <p>
            Una hielera rígida con hielo en cubos (no hielo seco, que puede quemar lo que toca) mantiene la temperatura más tiempo que una bolsa térmica en un día de sol fuerte. Para una merienda rápida de una o dos horas, la bolsa resuelve. Para un picnic que se convierte en toda la tarde, la hielera rígida es la opción correcta.
          </p>

          {/* LO QUE SE OLVIDA */}
          <h2 id="lo-que-se-olvida">Platos, servilletas y lo que todos olvidan</h2>

          <p>
            El destapador es el tornillo allen del picnic: nadie piensa en él hasta el segundo exacto en que lo necesita y descubre que se quedó en el cajón de casa. La lista de abajo cubre los artículos que nunca aparecen en ninguna receta, pero que deciden si el picnic funciona.
          </p>
          <ul className="item-list">
            <li><strong>Destapador o sacacorchos</strong></li>
            <li><strong>Servilletas de papel</strong> — más de las que crees que vas a necesitar</li>
            <li><strong>Platos y vasos desechables o de plástico reutilizable</strong></li>
            <li><strong>Bolsa extra para la basura</strong> — deja el parque como lo encontraste</li>
            <li><strong>Manta o lona para sentarse</strong></li>
            <li><strong>Protector solar y repelente</strong></li>
            <li><strong>Toallitas húmedas o gel antibacterial</strong></li>
          </ul>
          <p>
            Si el picnic es para una ocasión específica, como un cumpleaños en el parque, la lógica de planear con anticipación es la misma que cualquier <a href="/es/blog/lista-de-aniversario-o-que-comprar">lista de cumpleaños</a>: decidir todo antes de salir de casa, no a mitad del evento.
          </p>

          {/* CANTIDAD POR PERSONA */}
          <h2 id="cantidad-por-persona">Cuánto comprar por persona</h2>

          <p>
            La cantidad de picnic cambia según la ocasión: una merienda pide menos que un picnic que reemplaza el almuerzo completo. La tabla de abajo cubre los dos escenarios para un adulto.
          </p>

          <table className="cost-table">
            <thead>
              <tr>
                <th>Artículo</th>
                <th>Merienda rápida</th>
                <th>Comida completa</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Comida sólida</td>
                <td>150-200g</td>
                <td>300-350g</td>
              </tr>
              <tr>
                <td>Fruta</td>
                <td>1 pieza</td>
                <td>1-2 piezas</td>
              </tr>
              <tr>
                <td>Postre</td>
                <td>1 porción</td>
                <td>1 porción</td>
              </tr>
              <tr>
                <td>Bebida</td>
                <td>500ml</td>
                <td>750ml-1L</td>
              </tr>
            </tbody>
          </table>

          <p>
            Si el picnic ya es una comida planeada dentro de tu <a href="/es/funcionalidades/cardapio-semanal">menú semanal</a>, vale la pena tratarlo como cualquier otro almuerzo con horario fijo. Solo cambia el lugar donde comes, no la lógica de cuánto comprar.
          </p>

          {/* GUARDAR Y TRANSPORTAR */}
          <h2 id="guardar-transportar">Cómo guardar y transportar sin que se dañe con el calor</h2>

          <p>
            La regla general de seguridad alimentaria es 2 horas fuera del refrigerador a temperatura ambiente, y solo 1 hora si pasa de 32°C, algo común en un picnic de verano al sol. Después de ese plazo, el riesgo de contaminación sube aunque la comida se vea y huela normal.
          </p>
          <p>
            En la práctica: arma la hielera por capas, con lo que necesita más frío en el fondo, cerca del hielo, y lo que tolera temperatura ambiente arriba. Mantén la hielera cerrada y en la sombra: abrirla y cerrarla todo el tiempo derrite el hielo más rápido de lo que parece.
          </p>
          <p>
            Decidir qué va en la canasta antes de salir evita el destino más común de la comida de picnic olvidada al sol: la basura. No es un detalle menor. La FAO estima que América Latina y el Caribe desperdician alrededor del 15% de los alimentos disponibles cada año, y parte empieza justo en decisiones pequeñas como esta, tomadas con prisa en la puerta de casa.
          </p>
          <p>
            Saber qué ya tienes en casa antes de salir a comprar evita llevar comida duplicada u olvidar algo que ya estaba en la <a href="/es/funcionalidades/despensa">despensa</a>. Es la misma ventaja de cualquier lista bien planeada: menos decisiones de último momento, menos comida que sobra o que falta.
          </p>

          {/* FAQ */}
          <h2 id="faq">Preguntas frecuentes sobre la lista de picnic</h2>
          <ul className="faq-list">
            <li className="faq-item">
              <p className="faq-q">¿Cuánta comida llevar por persona a un picnic?</p>
              <p className="faq-a">
                Una cuenta práctica es 300-350g de comida sólida por persona cuando el picnic reemplaza una comida completa, o 150-200g si es solo una merienda. Suma 1-2 frutas y un postre por persona. Para bebida, calcula 750ml por persona, más si hace calor.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">¿Qué comida aguanta fuera del refrigerador en un picnic?</p>
              <p className="faq-a">
                El pan, el queso curado, los embutidos, la fruta entera, las galletas y los bizcochos secos aguantan bien unas horas sin hielo. El riesgo está en las ensaladas con mayonesa, las cremas y cualquier cosa con huevo crudo o lácteo fresco: eso debe quedarse en la hielera todo el tiempo, no solo durante el transporte.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">¿Hielera rígida o bolsa térmica: cuál conviene para el picnic?</p>
              <p className="faq-a">
                La hielera rígida mantiene el hielo sólido por más tiempo y aguanta mejor el sol directo. La bolsa térmica es más fácil de llevar en la mochila, pero pierde el frío más rápido. Para un picnic que dura toda la tarde, usa la hielera. Para una merienda rápida de 1-2 horas, la bolsa resuelve.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">¿Qué nunca puede faltar en la canasta del picnic?</p>
              <p className="faq-a">
                Destapador o sacacorchos, servilletas, una bolsa para la basura y una manta o lona para sentarse. Son los cuatro artículos que no tienen nada de comida pero deciden si el picnic funciona. Olvidar cualquiera de ellos suele ser el momento en que alguien tiene que volver corriendo a casa.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">¿Se puede hacer un picnic sin canasta y manta elegante?</p>
              <p className="faq-a">
                Sí, y la mayoría de los picnics reales funcionan así. Una mochila, una bolsa de mercado grande y una sábana vieja de casa cumplen la misma función. Lo que importa es la lista de comida y el aislamiento térmico, la estética de la canasta es lo de menos.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">¿Cuánto tiempo puede estar la comida fuera sin dañarse con el calor?</p>
              <p className="faq-a">
                La regla general es 2 horas fuera del refrigerador a temperatura ambiente, y solo 1 hora si la temperatura supera los 32°C, algo común en un picnic de verano al sol directo. Después de ese plazo, el riesgo de contaminación sube aunque el alimento se vea y huela normal.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">¿Qué bebida llevar además de agua a un picnic?</p>
              <p className="faq-a">
                El jugo natural o el té helado en termo aguantan bien el calor sin necesitar hielo extra, porque ya salen fríos de casa. Las bebidas en lata viajan fácil pero ocupan espacio en la hielera. Si hay alcohol, llévalo separado del hielo que toca la comida y déjalo para el final.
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
                Fundador de Mise. Hace mercado cada semana y a veces todavía olvida un ingrediente.
                Construyó la app para resolver el problema que él mismo tenía en su cocina.
              </p>
            </div>
          </div>

          <div className="blog-cta reveal">
            <h2>Lista lista antes de salir de casa. Canasta, sin drama.</h2>
            <p>
              Con Mise, sabes qué tienes en la <a href="/es/funcionalidades/despensa">despensa</a> antes de ir al mercado, y armas la{' '}
              <a href="/es/funcionalidades/lista-de-compras">lista de compras</a> del picnic sin olvidar nada.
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
