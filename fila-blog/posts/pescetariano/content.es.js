import RevealObserver from '../../../../components/RevealObserver'
import { BrandIcon } from '../../../../components/Icon'
import SiteNav from '../../../../components/SiteNav'

export const metadata = {
  title: 'Dieta pescetariana: qué es, qué comer y menú de 7 días',
  description: 'Ser pescetariano es comer pescado pero dejar la carne roja y el pollo. Qué es, en qué se diferencia del vegetariano, qué comer, qué evitar y menú de 7 días.',
  alternates: {
    canonical: 'https://www.miseemcasa.com.br/es/blog/pescetariano',
    languages: {
      pt: 'https://www.miseemcasa.com.br/pt/blog/pescetariano',
      en: 'https://www.miseemcasa.com.br/en/blog/pescetariano',
      es: 'https://www.miseemcasa.com.br/es/blog/pescetariano',
      'x-default': 'https://www.miseemcasa.com.br/pt/blog/pescetariano',
    },
  },
  openGraph: {
    title: 'Dieta pescetariana: qué es, qué comer y menú de 7 días',
    description: 'Ser pescetariano es comer pescado pero dejar la carne roja y el pollo. Qué es, en qué se diferencia del vegetariano, qué comer, qué evitar y menú de 7 días.',
    type: 'article',
    url: 'https://www.miseemcasa.com.br/es/blog/pescetariano',
    images: [
      {
        url: 'https://images.pexels.com/photos/8352344/pexels-photo-8352344.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630',
        width: 1200,
        height: 630,
        alt: 'Exhibición colorida de pescados y mariscos frescos sobre hielo en un puesto de mercado — la base de la dieta pescetariana',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Dieta pescetariana: qué es, qué comer y menú de 7 días',
    description: 'Ser pescetariano es comer pescado pero dejar la carne roja y el pollo. Qué es, en qué se diferencia del vegetariano, qué comer, qué evitar y menú de 7 días.',
    images: ['https://images.pexels.com/photos/8352344/pexels-photo-8352344.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630'],
  },
}

export const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: '¿Un pescetariano es vegetariano?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Técnicamente no. El vegetarianismo, en la definición más usada, excluye todo tipo de carne, incluido el pescado. Pescetariano es una categoría aparte: la base es vegetariana —frutas, verduras, granos, legumbres— pero con pescado y mariscos en el plato. Mucha gente dice "vegetariano que come pescado" como atajo, pero el término correcto es pescetariano.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Cuál es la diferencia entre pescetariano y flexitariano?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'El pescetariano tiene una regla fija: pescado sí, el resto de la carne no. El flexitariano no tiene una regla fija —come mayormente vegetal, pero permite carne, pollo o pescado de vez en cuando, sin un criterio definido. Pescetariano es una dieta con un límite claro. Flexitariano es una dirección general, no un límite.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Un pescetariano puede comer huevo y queso?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Sí, en la mayoría de las definiciones. La dieta pescetariana excluye la carne de origen terrestre —res, cerdo, pollo, embutidos— pero mantiene huevos y lácteos, igual que en una dieta ovolactovegetariana. Quien quiere ser más estricto elimina los lácteos por decisión propia, pero eso no es una regla de la dieta.',
      },
    },
    {
      '@type': 'Question',
      name: '¿La dieta pescetariana ayuda a bajar de peso?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Puede ayudar, pero no es automático. La dieta suele tener más fibra y menos grasa saturada que una alimentación con carne roja a diario, lo que favorece la saciedad con menos calorías. Pero es perfectamente posible subir de peso siendo pescetariano, igual que siendo omnívoro —depende del total de calorías, no solo del grupo de alimentos que se excluye.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Es caro ser pescetariano?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Depende del pescado. La sardina, la tilapia y las conservas suelen costar parecido al pollo. El salmón, el atún fresco y los mariscos como el camarón y el pulpo cuestan bastante más. Una dieta pescetariana equilibrada, con pescado económico en el día a día y pescado caro como excepción, no tiene por qué costar más que una dieta con carne de res de buena calidad.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Un pescetariano corre el riesgo de que le falte algún nutriente?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Menos que un vegetariano estricto. El pescado cubre buena parte de la vitamina B12, el hierro hemo y el omega-3 que los vegetarianos suelen necesitar suplementar o buscar en fuentes vegetales menos eficientes. El punto real de atención es variar el tipo de pescado —depender solo del atún en lata trae preocupación por mercurio si el consumo es muy frecuente.',
      },
    },
  ],
}

export const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'Dieta pescetariana: qué es, qué comer y menú de 7 días',
  description: 'Ser pescetariano es comer pescado pero dejar la carne roja y el pollo. Qué es, en qué se diferencia del vegetariano, qué comer, qué evitar y menú de 7 días.',
  image: 'https://images.pexels.com/photos/8352344/pexels-photo-8352344.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630',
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
    '@id': 'https://www.miseemcasa.com.br/es/blog/pescetariano',
  },
}

export const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.miseemcasa.com.br' },
    { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://www.miseemcasa.com.br/es/blog' },
    { '@type': 'ListItem', position: 3, name: 'Pescetariano', item: 'https://www.miseemcasa.com.br/es/blog/pescetariano' },
  ],
}

export default function PescetarianoEs() {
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
            <li className="breadcrumb-current" aria-current="page">Pescetariano</li>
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
            Dieta pescetariana: qué comer, qué dejar y cómo empezar
          </h1>
          <p className="blog-desc">
            Dejar la carne de golpe intimida. Dejar solo la carne roja y el pollo, manteniendo el pescado, es el punto medio que mucha gente ni sabía que tenía nombre. Aquí está qué significa ser pescetariano, qué cambia en la cocina y un menú de 7 días para probar antes de decidir si te quedas con él.
          </p>

          <div className="answer-box">
            <p>
              <strong>Pescetariano</strong> es quien sigue una alimentación de base vegetariana —frutas, verduras, granos, legumbres— pero mantiene el pescado y los mariscos en el plato.
              La carne de res, de cerdo y de ave quedan fuera; los huevos y los lácteos, en la mayoría de las definiciones, se mantienen.
            </p>
          </div>

          <img
            src="https://images.pexels.com/photos/8352344/pexels-photo-8352344.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630"
            alt="Exhibición colorida de pescados y mariscos frescos sobre hielo en un puesto de mercado — la base de la dieta pescetariana"
            className="blog-hero-img"
            width="1200"
            height="630"
            loading="eager"
          />
          <p className="blog-img-credit">Foto: Kindel Media / Pexels</p>
        </div>

        <article className="prose">

          <nav className="toc" aria-label="Índice del artículo">
            <p className="toc-title">En este artículo</p>
            <ol className="toc-list">
              <li><a href="#que-es">Qué es la dieta pescetariana</a></li>
              <li><a href="#diferencias">Pescetariano, vegetariano o flexitariano</a></li>
              <li><a href="#que-comer">Qué puedes comer</a></li>
              <li><a href="#que-dejar">Qué queda fuera</a></li>
              <li><a href="#menu">Menú de 7 días</a></li>
              <li><a href="#beneficios">Beneficios</a></li>
              <li><a href="#puntos-de-atencion">Puntos de atención</a></li>
              <li><a href="#vale-la-pena">¿Vale la pena?</a></li>
              <li><a href="#faq">Preguntas frecuentes</a></li>
            </ol>
          </nav>

          {/* QUÉ ES */}
          <div className="h2-img-block">
            <img
              src="https://images.pexels.com/photos/20121107/pexels-photo-20121107.jpeg?auto=compress&cs=tinysrgb&w=760&h=380"
              alt="Caballas frescas exhibidas en un puesto de mercado al aire libre — un pescado permitido en la dieta pescetariana"
              className="blog-inline-img"
              width="760"
              height="380"
              loading="lazy"
            />
            <p className="blog-img-credit">Foto: Nadine Ginzel / Pexels</p>
          </div>

          <h2 id="que-es" className="img-above">Qué es la dieta pescetariana</h2>

          <p>
            <strong>Pescetariano</strong> es quien sigue una alimentación de base vegetariana —frutas, verduras, granos integrales y legumbres— y mantiene el pescado y los mariscos como única fuente de carne. El término surgió alrededor de 1990, una mezcla del italiano <em>pesce</em> (pescado) con "vegetariano". No es un invento reciente de blog de dietas: lleva décadas en los diccionarios de inglés.
          </p>
          <p>
            La lógica detrás es práctica, no ideológica. Se elimina la carne con la huella ambiental más pesada y la relación más fuerte con enfermedad cardiovascular —la carne roja procesada y los embutidos— sin renunciar a la comodidad de tener una proteína animal completa en el refrigerador. Para quien intenta volverse vegetariano y se traba la primera semana sin opción de cena, el pescetarianismo suele ser el puente que sí funciona.
          </p>
          <p>
            No existe un organismo que regule las reglas exactas del pescetarianismo —cada persona ajusta su propio nivel de exigencia. La base común, eso sí, siempre es la misma: sin carne terrestre, con pescado permitido.
          </p>

          {/* DIFERENCIAS */}
          <h2 id="diferencias">Pescetariano, vegetariano o flexitariano</h2>

          <p>
            Los tres términos aparecen mezclados en el menú de un restaurante y confunden hasta a quien ya tiene decidido qué come. La diferencia está en la regla, no en la intención.
          </p>
          <ul className="item-list">
            <li><strong>Vegetariano:</strong> ninguna carne, pescado incluido. Los huevos y los lácteos varían según el subtipo (ovolactovegetariano, lactovegetariano, etc.)</li>
            <li><strong>Vegano:</strong> ningún producto de origen animal, ni miel, ni lácteo, ni huevo.</li>
            <li><strong>Pescetariano:</strong> base vegetariana con pescado y mariscos permitidos. Los huevos y los lácteos generalmente se mantienen.</li>
            <li><strong>Flexitariano:</strong> come mayormente vegetal, pero sin una regla fija —carne, pollo o pescado aparecen de vez en cuando, sin un criterio definido.</li>
          </ul>
          <p>
            La diferencia práctica entre pescetariano y flexitariano es el límite. El pescetariano tiene una regla clara: pescado sí, el resto no. El flexitariano no tiene ningún límite —es una dirección general, más fácil de seguir y más fácil de olvidar a mitad de semana.
          </p>

          {/* QUÉ COMER */}
          <h2 id="que-comer">Qué puedes comer en la dieta pescetariana</h2>

          <p>
            La lista de alimentos permitidos es más larga que la de cualquier otra dieta restrictiva de carne —eso es justo lo que hace que el pescetarianismo sea más fácil de mantener a largo plazo.
          </p>

          <h3>Pescados y mariscos</h3>
          <ul className="item-list">
            <li><strong>Pescados económicos:</strong> tilapia, sardina, caballa, merluza</li>
            <li><strong>Pescados de precio más alto:</strong> salmón, atún, róbalo, lenguado</li>
            <li><strong>Mariscos:</strong> camarón, calamar, pulpo, mejillón, ostra</li>
            <li>Conservas: la sardina y el atún en lata funcionan sin problema y resuelven una semana ocupada</li>
          </ul>

          <h3>Base vegetal</h3>
          <ul className="item-list">
            <li>Frutas, verduras y hortalizas —sin restricción</li>
            <li>Granos integrales: arroz integral, avena, quinoa</li>
            <li>Legumbres: frijoles, lentejas, garbanzos —importantes para el hierro no hemo</li>
            <li>Frutos secos: nueces, almendras, castañas</li>
          </ul>

          <h3>Huevos y lácteos</h3>
          <p>
            Permitidos en la mayoría de las definiciones. El huevo, el queso, el yogur y la leche se mantienen en el menú, igual que en una dieta ovolactovegetariana. Quien quiere ir más allá elimina los lácteos por decisión propia —no es una exigencia de la dieta.
          </p>

          {/* QUÉ DEJAR */}
          <h2 id="que-dejar">Qué queda fuera</h2>

          <p>
            La lista de lo que se deja es más corta y más directa que en otras dietas restrictivas —es solo la carne de animal terrestre.
          </p>
          <ul className="item-list">
            <li>Carne de res —todos los cortes</li>
            <li>Carne de cerdo —incluido el tocino y el jamón</li>
            <li>Aves —pollo, pavo, pato</li>
            <li>Embutidos de carne —salami, mortadela, chorizo</li>
            <li>Caldos y condimentos preparados con extracto de carne</li>
          </ul>
          <p>
            Tu <a href="/es/funcionalidades/lista-de-compras">lista de compras</a> cambia menos de lo que parece: las secciones de frutas y verduras, granos y pescadería siguen igual. Lo único que desaparece es una sección —la de carnes rojas y pollo.
          </p>

          {/* MENÚ */}
          <div className="h2-img-block">
            <img
              src="https://images.pexels.com/photos/1640771/pexels-photo-1640771.jpeg?auto=compress&cs=tinysrgb&w=760&h=380"
              alt="Recipientes de meal prep con garbanzos, arroz y vegetales coloridos — menú semanal pescetariano organizado"
              className="blog-inline-img"
              width="760"
              height="380"
              loading="lazy"
            />
            <p className="blog-img-credit">Foto: Ella Olsson / Pexels</p>
          </div>

          <h2 id="menu" className="img-above">Menú de 7 días</h2>

          <p>
            Un ejemplo de semana pescetariana equilibrada, combinando pescado económico entre semana con algo más especial el fin de semana. Arma tu <a href="/es/funcionalidades/cardapio-semanal">menú semanal</a> con anticipación —decidir la cena a último momento es el motivo más común de que el pollo se cuele sin querer.
          </p>

          <ul className="item-list">
            <li><strong>Lunes:</strong> Omelette de espinaca (desayuno) · Tilapia a la plancha con arroz integral (almuerzo) · Sopa de lentejas (cena)</li>
            <li><strong>Martes:</strong> Yogur con granola (desayuno) · Ensalada de garbanzos con atún (almuerzo) · Sardinas al horno con verduras (cena)</li>
            <li><strong>Miércoles:</strong> Huevos revueltos con tomate (desayuno) · Salmón al horno con quinoa (almuerzo) · Wrap de camarón (cena)</li>
            <li><strong>Jueves:</strong> Licuado de plátano (desayuno) · Guiso de pescado (almuerzo) · Caballa a la plancha con puré (cena)</li>
            <li><strong>Viernes:</strong> Panqueques de avena (desayuno) · Risotto de camarón (almuerzo) · Poke de atún (cena)</li>
            <li><strong>Sábado:</strong> Huevos pochados con palta (desayuno) · Guiso de pescado con leche de coco (almuerzo) · Ceviche (cena)</li>
            <li><strong>Domingo:</strong> Panqueques con fruta (desayuno) · Pulpo a la plancha con papas (almuerzo) · Sopa de verduras con lentejas (cena)</li>
          </ul>

          <div className="blog-inline-cta">
            <p>Arma el menú de la semana. <em>Mise lo convierte en lista.</em></p>
            <a href="https://listinha-puce.vercel.app" className="btn btn-primary" target="_blank" rel="noopener">
              Empieza gratis →
            </a>
          </div>

          {/* BENEFICIOS */}
          <h2 id="beneficios">Beneficios</h2>

          <h3>Cubre lo que le falta al vegetariano</h3>
          <p>
            La vitamina B12, el hierro hemo y el omega-3 están entre los puntos que un vegetariano estricto necesita vigilar de cerca, muchas veces con suplemento. El pescado aporta los tres de forma directa —sin depender de fuentes vegetales que el cuerpo absorbe peor.
          </p>

          <h3>Omega-3 sin esfuerzo extra</h3>
          <p>
            Los pescados grasos como la sardina, el salmón y la caballa son la fuente más eficiente de omega-3 que existe. Comer pescado dos o tres veces por semana ya cubre buena parte de la recomendación, sin necesidad de cápsula de aceite de pescado.
          </p>

          <h3>Menos carne con mayor huella ambiental</h3>
          <p>
            La carne de res tiene la huella de carbono más alta por kilo entre las proteínas animales comunes. Cambiar buena parte del consumo de carne roja por pescado reduce ese impacto sin exigir renunciar del todo a la proteína animal —el motivo que más se menciona entre quienes eligen el pescetarianismo antes que pasar directo al vegetarianismo.
          </p>

          {/* PUNTOS DE ATENCIÓN */}
          <h2 id="puntos-de-atencion">Puntos de atención</h2>

          <h3>Mercurio en pescados grandes</h3>
          <p>
            Los pescados más grandes y más arriba en la cadena alimentaria —atún, tiburón, pez espada— acumulan más mercurio. Comer variado, alternando con pescados más pequeños como la sardina y la tilapia, reduce bastante el riesgo. Las embarazadas, quienes amamantan y los niños deben evitar los pescados grandes y seguir la orientación médica. Depender solo del atún en lata todos los días es el escenario que sí genera preocupación real.
          </p>

          <h3>El precio del buen pescado</h3>
          <p>
            El salmón, los mariscos y el pescado fresco de pescadería cuestan más que el pollo —en algunos casos, más que la carne de res de buena calidad. La salida práctica es pescado económico (sardina, tilapia, conserva) en el día a día y pescado caro como excepción de fin de semana, no como base de la semana.
          </p>

          <h3>La sostenibilidad de la pesca</h3>
          <p>
            No todo pescado es igual de sostenible —la sobrepesca es un problema real en algunas especies. Buscar un sello de pesca responsable o preferir especies de cultivo certificado y de origen local reduce ese impacto, pero exige una atención que la carne genérica de supermercado no pide.
          </p>

          {/* VALE LA PENA */}
          <h2 id="vale-la-pena">¿Vale la pena?</h2>

          <p>Depende de qué esté motivando el cambio.</p>
          <p>
            Si el objetivo es reducir la carne roja por salud cardiovascular o impacto ambiental sin renunciar a una proteína animal completa, el pescetarianismo es uno de los caminos más fáciles de sostener —mucho más fácil que dejar toda la carne de una vez. También es la puerta de entrada más común para quien está considerando volverse vegetariano y quiere probar el terreno primero.
          </p>
          <p>
            Si el motivo es solo bajar de peso, el corte específico de carne importa menos que el total de calorías de la semana. Una <a href="/es/blog/lista-de-compras-saudavel">lista de compras saludable</a> bien armada resuelve eso sin importar si incluye o no carne roja.
          </p>
          <p>
            Comparado con la <a href="/es/blog/dieta-carnivora">dieta carnívora</a>, que va en la dirección opuesta y elimina todo lo que no sea animal, el pescetarianismo es el punto medio que sobrevive a una cena familiar —nadie te pregunta por qué no estás comiendo pollo.
          </p>

          {/* FAQ */}
          <h2 id="faq">Preguntas frecuentes sobre el pescetarianismo</h2>

          <ul className="faq-list">
            <li className="faq-item">
              <p className="faq-q">¿Un pescetariano es vegetariano?</p>
              <p className="faq-a">
                Técnicamente no. El vegetarianismo excluye todo tipo de carne, incluido el pescado. El pescetariano tiene una base vegetariana pero mantiene el pescado y los mariscos en el plato —es una categoría aparte, no un subtipo de vegetarianismo.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">¿Cuál es la diferencia entre pescetariano y flexitariano?</p>
              <p className="faq-a">
                El pescetariano sigue una regla fija: pescado sí, el resto de la carne no. El flexitariano no tiene una regla fija —come mayormente vegetal, pero permite cualquier carne de vez en cuando, sin un criterio definido.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">¿Un pescetariano puede comer huevo y queso?</p>
              <p className="faq-a">
                Sí, en la mayoría de las definiciones. La dieta excluye la carne terrestre —res, cerdo, pollo, embutidos— pero mantiene huevos y lácteos, como en una dieta ovolactovegetariana.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">¿La dieta pescetariana ayuda a bajar de peso?</p>
              <p className="faq-a">
                Puede ayudar, pero no es automático. Suele tener más fibra y menos grasa saturada que una dieta con carne roja a diario, pero el resultado final depende del total de calorías de la semana, no solo de la carne que se excluye.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">¿Es caro ser pescetariano?</p>
              <p className="faq-a">
                Depende del pescado. La sardina, la tilapia y las conservas cuestan parecido al pollo. El salmón y los mariscos cuestan más. Usando pescado económico en el día a día y pescado caro como excepción, el costo queda parecido a una dieta con carne de res de buena calidad.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">¿Un pescetariano corre el riesgo de que le falte algún nutriente?</p>
              <p className="faq-a">
                Menos que un vegetariano estricto. El pescado cubre buena parte de la vitamina B12, el hierro hemo y el omega-3. El punto real de atención es variar el tipo de pescado —depender solo del atún en lata trae preocupación por mercurio con un consumo muy frecuente.
              </p>
            </li>
          </ul>

          {/* AUTHOR */}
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
                Fundador de Mise. Pasó un mes intentando ser pescetariano y descubrió que el problema nunca fue el pescado —fue acordarse de descongelarlo a tiempo.
              </p>
            </div>
          </div>

          <div className="blog-cta reveal">
            <h2>
              Pescado en la despensa.<br />
              <em>Lista lista antes de ir al súper.</em>
            </h2>
            <p>
              Conecta el menú, la despensa y la lista de compras en un solo lugar.
              Pescetariano, vegetariano u omnívoro —lo que decidas comer, la lista ya está hecha.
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
