import RevealObserver from '../../../../components/RevealObserver'
import { BrandIcon } from '../../../../components/Icon'
import SiteNav from '../../../../components/SiteNav'

export const metadata = {
  title: 'Leche de coco: ¿es saludable? Beneficios y calorías',
  description: 'La leche de coco tiene hierro, potasio y grasa buena (MCT), pero es calórica y alta en grasa saturada. Qué dice la ciencia y cómo usarla con moderación.',
  alternates: {
    canonical: 'https://www.miseemcasa.com.br/es/blog/leite-de-coco-e-saudavel',
    languages: {
      pt: 'https://www.miseemcasa.com.br/pt/blog/leite-de-coco-e-saudavel',
      en: 'https://www.miseemcasa.com.br/en/blog/leite-de-coco-e-saudavel',
      es: 'https://www.miseemcasa.com.br/es/blog/leite-de-coco-e-saudavel',
      'x-default': 'https://www.miseemcasa.com.br/pt/blog/leite-de-coco-e-saudavel',
    },
  },
  openGraph: {
    title: 'Leche de coco: ¿es saludable? Beneficios y calorías',
    description: 'La leche de coco tiene hierro, potasio y grasa buena (MCT), pero es calórica y alta en grasa saturada. Qué dice la ciencia y cómo usarla con moderación.',
    type: 'article',
    url: 'https://www.miseemcasa.com.br/es/blog/leite-de-coco-e-saudavel',
    images: [
      {
        url: 'https://images.pexels.com/photos/4294735/pexels-photo-4294735.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630',
        width: 1200,
        height: 630,
        alt: 'Leche de coco fresca en un frasco de vidrio junto a coco rallado y mitades de coco sobre una mesa',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Leche de coco: ¿es saludable? Beneficios y calorías',
    description: 'La leche de coco tiene hierro, potasio y grasa buena (MCT), pero es calórica y alta en grasa saturada. Qué dice la ciencia y cómo usarla con moderación.',
    images: ['https://images.pexels.com/photos/4294735/pexels-photo-4294735.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630'],
  },
}

export const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: '¿La leche de coco y el agua de coco son lo mismo?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'No. El agua de coco es el líquido natural de dentro del coco verde —baja en calorías, rica en potasio, casi sin grasa. La leche de coco se extrae de la pulpa blanca madura, prensada con agua —mucho más calórica y grasosa. Son dos productos distintos que conviven en la misma repisa del supermercado.',
      },
    },
    {
      '@type': 'Question',
      name: '¿La leche de coco engorda?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Depende de la cantidad. Una o dos cucharadas en un curry que rinde para cuatro porciones casi no suman nada a la cuenta calórica. Tomarse la lata entera como si fuera agua de coco, todos los días, es otra historia —la versión enlatada tiene entre 190 y 230 kcal cada 100ml.',
      },
    },
    {
      '@type': 'Question',
      name: '¿La leche de coco tiene colesterol?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'No. Es un producto 100% vegetal, así que no contiene colesterol —el colesterol solo existe en alimentos de origen animal. Sí tiene bastante grasa saturada en forma de triglicéridos de cadena media (MCT), que el cuerpo procesa distinto a la grasa saturada animal, pero igual conviene usarla con moderación.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Puedo sustituir la leche de coco por leche de vaca en las recetas?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'En recetas saladas y dulces, sí, en la misma proporción —el sabor cambia, pero la textura funciona bien. Nutricionalmente no son equivalentes: la leche de vaca tiene bastante más proteína y menos grasa. Para quien tiene intolerancia a la lactosa o sigue una dieta vegana, es un buen reemplazo.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Por qué la leche de coco se separa dentro de la lata?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Es normal, no se echó a perder. La parte grasa sube y queda sólida o cremosa arriba, el líquido más fino queda abajo. Basta con mezclarla bien antes de usarla. Si la lata está fría, esa separación se nota todavía más —y es justo esa capa de arriba la que se usa como "crema de coco" batida en postres.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Quien tiene intolerancia a la lactosa puede tomar leche de coco?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Sí. La leche de coco no tiene lactosa ni las proteínas de la leche de vaca, así que es segura para quien tiene intolerancia a la lactosa o alergia a la proteína de la leche. Vale la pena revisar la etiqueta de las versiones en caja, que a veces llevan espesantes y azúcar añadida.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Cuál es la diferencia entre la leche de coco de lata y la de caja?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'La de lata es más concentrada y grasosa —ideal para cocinar curry, guisos y sopas. La de caja (tipo tetra pak) viene diluida con más agua, pensada para tomar sola o en licuados, y suele llevar un estabilizante como goma guar para que no se separe en la repisa.',
      },
    },
  ],
}

export const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'Leche de coco: ¿es saludable? Beneficios y calorías',
  description: 'La leche de coco tiene hierro, potasio y grasa buena (MCT), pero es calórica y alta en grasa saturada. Qué dice la ciencia y cómo usarla con moderación.',
  image: 'https://images.pexels.com/photos/4294735/pexels-photo-4294735.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630',
  datePublished: '2026-12-25',
  dateModified: '2026-12-25',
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
    '@id': 'https://www.miseemcasa.com.br/es/blog/leite-de-coco-e-saudavel',
  },
}

export const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.miseemcasa.com.br' },
    { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://www.miseemcasa.com.br/es/blog' },
    { '@type': 'ListItem', position: 3, name: 'Leche de coco', item: 'https://www.miseemcasa.com.br/es/blog/leite-de-coco-e-saudavel' },
  ],
}

export default function LecheDeCocoEs() {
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
            <li className="breadcrumb-current" aria-current="page">Leche de coco</li>
          </ol>
        </nav>

        <div className="blog-header reveal">
          <div className="blog-meta">
            <span className="blog-meta-author">Gus</span>
            <span className="blog-meta-sep">·</span>
            <time className="blog-date" dateTime="2026-12-25">25 dic. 2026</time>
            <span className="blog-meta-sep">·</span>
            <span className="blog-read">7 min de lectura</span>
            <span className="blog-meta-sep">·</span>
            <a href="/es/blog" className="blog-meta-link">Blog</a>
          </div>

          <h1 className="blog-h1">
            Leche de coco: qué es, si es saludable y cómo usarla en la cocina
          </h1>
          <p className="blog-desc">
            Vive en la misma repisa que el agua de coco, pero no tiene nada que ver con ella. Es la base del curry, de platos típicos del Caribe y Brasil, y de la mitad de los licuados veganos —y también tiene bastantes más calorías de lo que la mayoría piensa. Aquí está lo que confirma la ciencia sobre la leche de coco, sin exagerar el beneficio y sin satanizar la lata.
          </p>

          <div className="answer-box">
            <p>
              <strong>La leche de coco</strong> es saludable con moderación: tiene hierro, potasio y grasa buena en forma de triglicéridos de cadena media (MCT), pero también es calórica y alta en grasa saturada.
              La versión enlatada tiene entre <strong>190 y 230 kcal cada 100ml</strong> —casi el doble que la leche entera de vaca.
              No sustituye a la leche común en proteína, pero es una alternativa sólida para quien tiene intolerancia a la lactosa o sigue una dieta vegana.
            </p>
          </div>

          <img
            src="https://images.pexels.com/photos/4294735/pexels-photo-4294735.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630"
            alt="Leche de coco fresca en un frasco de vidrio junto a coco rallado y mitades de coco sobre una mesa"
            className="blog-hero-img"
            width="1200"
            height="630"
            loading="eager"
          />
          <p className="blog-img-credit">Foto: Tijana Drndarski / Pexels</p>
        </div>

        <article className="prose">

          <nav className="toc" aria-label="Índice del artículo">
            <p className="toc-title">En este artículo</p>
            <ol className="toc-list">
              <li><a href="#que-es">Qué es la leche de coco</a></li>
              <li><a href="#agua-coco-diferencia">Leche de coco o agua de coco: cuál es la diferencia</a></li>
              <li><a href="#es-saludable">¿La leche de coco es saludable? Qué dice la ciencia</a></li>
              <li><a href="#calorias-engorda">Calorías: ¿la leche de coco engorda?</a></li>
              <li><a href="#como-usar">Cómo usarla en la cocina</a></li>
              <li><a href="#comprar-guardar">Cómo comprarla y guardarla</a></li>
              <li><a href="#faq">Preguntas frecuentes</a></li>
            </ol>
          </nav>

          {/* QUÉ ES */}
          <h2 id="que-es">Qué es la leche de coco</h2>

          <p>
            La leche de coco es el líquido que se extrae de la pulpa blanca madura del coco, rallada y prensada con agua caliente, y después colada. No es el líquido que ya viene naturalmente dentro del coco —ese es el agua de coco, un producto completamente distinto que explico en el siguiente punto.
          </p>
          <p>
            Es un ingrediente central en la cocina del sudeste asiático (sobre todo en curries tailandeses e indios) y también en buena parte de la cocina costera de Brasil y el Caribe, en guisos de pescado y mariscos. La grasa de la leche de coco es lo que le da cuerpo y textura cremosa a esos platos —sin ella, un curry es solo verduras con caldo.
          </p>
          <p>
            En el proceso industrial, el primer prensado de la pulpa rallada genera un líquido más concentrado y graso, que a veces se vende aparte como "crema de coco". Los prensados siguientes, con más agua, dan una leche más diluida. Lo que llega a la repisa del supermercado suele ser una mezcla estandarizada de esos prensados.
          </p>
          <p>
            En el mercado aparece en tres formatos: lata (más grasosa, pensada para cocinar), caja tipo tetra pak (más diluida, pensada para tomar sola o en licuados) y en polvo, que se reconstituye con agua.
          </p>

          {/* AGUA DE COCO VS LECHE DE COCO */}
          <h2 id="agua-coco-diferencia">Leche de coco o agua de coco: cuál es la diferencia</h2>

          <p>
            La confusión es común porque los dos productos están uno al lado del otro en la misma repisa y comparten parte del nombre. Quien agarra la lata equivocada en el súper solo se da cuenta al abrirla —y lo que iba a ser un licuado liviano termina siendo una bomba calórica.
          </p>
          <p>
            El agua de coco es el líquido que ya existe naturalmente dentro del coco verde, antes de madurar. Tiene cerca de 19 kcal cada 100ml, es rica en potasio y otros electrolitos, y casi no tiene grasa. Es básicamente una bebida isotónica natural.
          </p>
          <p>
            La leche de coco no existe lista dentro del coco —hay que hacerla, prensando la pulpa blanca madura con agua. El resultado es un líquido opaco y cremoso, con 190-230 kcal cada 100ml en la versión enlatada, y bastante grasa. Son parientes solo en el nombre.
          </p>
          <p>
            Regla práctica: si la receta pide "leche de coco" para un curry o un postre, es la versión grasosa de lata o caja. Si solo quieres hidratarte después de entrenar, lo que buscas es agua de coco —y ninguna lata de leche de coco sirve para eso.
          </p>

          {/* ES SALUDABLE */}
          <div className="h2-img-block">
            <img
              src="https://images.pexels.com/photos/37332211/pexels-photo-37332211.jpeg?auto=compress&cs=tinysrgb&w=760&h=380"
              alt="Manos rompiendo huevos en un tazón con verduras y harina, preparando un plato casero —el tipo de receta en que suele entrar la leche de coco"
              className="blog-inline-img"
              width="760"
              height="380"
              loading="lazy"
            />
            <p className="blog-img-credit">Foto: Gu Ko / Pexels</p>
          </div>

          <h2 id="es-saludable" className="img-above">¿La leche de coco es saludable? Qué dice la ciencia</h2>

          <p>
            La respuesta corta es: depende de la cantidad y de con qué la compares. La leche de coco no es veneno ni milagro —es un ingrediente graso con algunos puntos a favor y otros que piden atención.
          </p>
          <p>
            <strong>A favor:</strong> buena parte de la grasa de la leche de coco viene en forma de triglicéridos de cadena media (MCT), que el hígado procesa más rápido que la grasa saturada de cadena larga de la mantequilla o la carne grasosa —se convierten en energía disponible casi de inmediato, en vez de quedar almacenados. El ácido láurico, presente en buena cantidad, muestra actividad antimicrobiana en estudios de laboratorio, pero la evidencia en personas que lo consumen como comida —no como suplemento concentrado— todavía es limitada.
          </p>
          <p>
            <strong>Nutrientes:</strong> tiene potasio, hierro, magnesio y manganeso en cantidades moderadas. Al ser 100% vegetal, no tiene colesterol —el colesterol solo existe en alimentos de origen animal. En cambio, tiene bastante menos proteína que la leche de vaca: cerca de 2g cada 100ml, contra 3-3,5g de la leche entera.
          </p>
          <p>
            <strong>Lo que pide cuidado:</strong> es alta en grasa saturada según los estándares que recomiendan organismos de salud como la OMS, que sugieren moderar este tipo de grasa en la dieta. Buena parte de las promesas más exageradas sobre la leche de coco —que "adelgaza", "fortalece el sistema inmune", "mejora la piel"— vienen de estudios con aceite de coco concentrado o con dosis mucho más altas que las que usa cualquier receta, no con la leche diluida que va a la olla. Conviene tratarlas con el mismo escepticismo que cualquier otra promesa de alimento milagroso.
          </p>

          {/* CALORÍAS */}
          <h2 id="calorias-engorda">Calorías: ¿la leche de coco engorda?</h2>

          <p>
            El número concreto: la leche de coco enlatada entera tiene entre 190 y 230 kcal cada 100ml, con cerca de 20g de grasa —la mayoría en forma de MCT— y solo 2g de proteína. Es casi el doble de las 60 kcal de la leche entera de vaca en la misma cantidad.
          </p>
          <p>
            Que engorde o no depende de la cantidad y el contexto, no del ingrediente solo. Una o dos cucharadas en un curry que rinde para cuatro porciones diluyen tanto la caloría que casi no suman en la cuenta del día. El problema es tratar la lata como bebida —tomarse medio litro de leche de coco pensando que es agua de coco "liviana y saludable", que es justo la confusión descrita más arriba.
          </p>
          <p>
            Quien está cuidando calorías o colesterol debe usarla con moderación, sobre todo la versión de lata. Quien solo quiere cocinar un curry de vez en cuando no necesita preocuparse por la cuenta —el problema nunca fue la cucharada en la olla, fue la lata entera tomada directo del vaso.
          </p>

          {/* CÓMO USAR */}
          <h2 id="como-usar">Cómo usar la leche de coco en la cocina</h2>

          <p>
            La leche de coco entra fácil en el <a href="/es/funcionalidades/cardapio-semanal">menú de la semana</a> porque resuelve textura y sabor en platos que probablemente ya forman parte de la rutina.
          </p>
          <p>
            <strong>Curry y guisos.</strong> El uso clásico. Se agrega hacia el final de la cocción, después de que los aromáticos y la proteína ya tomaron sabor. Se cocina a fuego lento, no a hervor fuerte, para que no se corte.
          </p>
          <p>
            <strong>Sopas.</strong> Se disuelve bien en caldo caliente. Funciona con pollo, verduras, garbanzos —cualquier cosa que pida una salsa cremosa y especiada. Usa la versión de lata, más concentrada.
          </p>
          <p>
            <strong>Licuados y bebidas veganas.</strong> La versión de caja, más diluida, reemplaza a la leche común en un licuado de banana, mango o aguacate. Queda más cremoso que con agua sola, más ligero que con la leche de lata.
          </p>
          <p>
            <strong>Postres y cremas.</strong> La parte sólida que sube en la lata fría funciona como crema batida vegana, con un poco de azúcar. También reemplaza la crema de leche en recetas de mousse y pudín vegano.
          </p>
          <p>
            <strong>Arroz con coco.</strong> Cambia parte del agua de cocción por leche de coco —más o menos mitad agua, mitad leche. Queda perfumado y combina bien con pescado y mariscos.
          </p>

          {/* COMPRAR Y GUARDAR */}
          <div className="h2-img-block">
            <img
              src="https://images.pexels.com/photos/7262983/pexels-photo-7262983.jpeg?auto=compress&cs=tinysrgb&w=760&h=380"
              alt="Colección de frascos de vidrio con distintos alimentos secos, organizados en una repisa de madera"
              className="blog-inline-img"
              width="760"
              height="380"
              loading="lazy"
            />
            <p className="blog-img-credit">Foto: Sarah Chai / Pexels</p>
          </div>

          <h2 id="comprar-guardar" className="img-above">Cómo comprar y guardar la leche de coco</h2>

          <p>
            Para cocinar —curry, sopa, arroz con coco— elige la lata, más grasosa y concentrada. Para tomar sola o en licuados, la caja tipo tetra pak es más liviana y práctica, pero vale la pena leer la etiqueta: muchas versiones llevan espesante (la goma guar es la más común) y, a veces, azúcar añadida que no hace falta.
          </p>
          <p>
            Precio aproximado en la región: una lata de 400ml suele costar entre 1 y 2 dólares; una caja de 1 litro, entre 2 y 4 dólares, aunque varía bastante según el país. La marca casi no hace diferencia de calidad —lo que importa es revisar la lista de ingredientes y evitar versiones con muchos aditivos.
          </p>
          <p>
            Una lata sin abrir dura meses a temperatura ambiente, por lo general 1-2 años según la fecha impresa. Una vez abierta, va al refrigerador y dura 3-4 días. Si sobra y no la vas a usar pronto, congélala en una cubeta de hielo —descongela solo la cantidad que necesites para la próxima receta.
          </p>
          <p>
            Que se separe dentro de la lata es normal: la parte grasa sube y se espesa, el líquido más fino queda abajo. Mézclala bien antes de usarla. En la <a href="/es/funcionalidades/despensa">despensa</a>, la lata va tranquila junto a otras conservas —solo hay que acordarse de reponerla cuando se acabe, algo que Mise hace solo cuando marcas el artículo como comprado en el{' '}
            <a href="/es/blog/lista-de-compras-mercado">día del súper</a>.
          </p>

          {/* FAQ */}
          <h2 id="faq">Preguntas frecuentes sobre la leche de coco</h2>
          <ul className="faq-list">
            <li className="faq-item">
              <p className="faq-q">¿La leche de coco y el agua de coco son lo mismo?</p>
              <p className="faq-a">
                No. El agua de coco es el líquido natural de dentro del coco verde —baja en calorías, rica en potasio, casi sin grasa. La leche de coco se extrae de la pulpa blanca madura, prensada con agua —mucho más calórica y grasosa. Son dos productos distintos que conviven en la misma repisa.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">¿La leche de coco engorda?</p>
              <p className="faq-a">
                Depende de la cantidad. Una o dos cucharadas en un curry que rinde para cuatro porciones casi no suman nada a la cuenta calórica. Tomarse la lata entera como si fuera agua de coco, todos los días, es otra historia —la versión enlatada tiene entre 190 y 230 kcal cada 100ml.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">¿La leche de coco tiene colesterol?</p>
              <p className="faq-a">
                No. Es un producto 100% vegetal, así que no contiene colesterol —el colesterol solo existe en alimentos de origen animal. Tiene bastante grasa saturada en forma de MCT, que el cuerpo procesa distinto, pero igual conviene usarla con moderación.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">¿Puedo sustituir la leche de coco por leche de vaca en las recetas?</p>
              <p className="faq-a">
                En recetas saladas y dulces, sí, en la misma proporción —el sabor cambia, pero la textura funciona bien. Nutricionalmente no son equivalentes: la leche de vaca tiene más proteína y menos grasa. Para quien tiene{' '}
                <a href="/es/blog/o-que-e-queijo-cottage">intolerancia a la lactosa</a> o sigue una dieta vegana, es un buen reemplazo.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">¿Por qué la leche de coco se separa dentro de la lata?</p>
              <p className="faq-a">
                Es normal, no se echó a perder. La parte grasa sube y queda sólida o cremosa arriba, el líquido más fino queda abajo. Basta con mezclarla bien antes de usarla. Fría, esa separación se nota más —y es esa capa de arriba la que se usa como crema de coco en postres.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">¿Quien tiene intolerancia a la lactosa puede tomar leche de coco?</p>
              <p className="faq-a">
                Sí. La leche de coco no tiene lactosa ni las proteínas de la leche de vaca, así que es segura para quien tiene intolerancia o alergia a la proteína de la leche. Vale la pena revisar la etiqueta de las versiones en caja, que a veces llevan espesante y azúcar añadida.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">¿Cuál es la diferencia entre la leche de coco de lata y la de caja?</p>
              <p className="faq-a">
                La de lata es más concentrada y grasosa —ideal para cocinar curry, guisos y sopas. La de caja viene diluida con más agua, pensada para tomar sola o en licuados, y suele llevar un estabilizante como goma guar para que no se separe en la repisa.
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
            <h2>Leche de coco en la lista. Sin ir corriendo al súper a mitad del curry.</h2>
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
