import RevealObserver from '../../../../components/RevealObserver'
import { BrandIcon } from '../../../../components/Icon'
import SiteNav from '../../../../components/SiteNav'

export const metadata = {
  title: 'Qué comprar en el súper: lista esencial por categoría',
  description: 'No toda lista de compras cambia cada semana. Mira los productos que siempre vuelven al carrito, por categoría, y cómo elegir los más frescos sin perder tiempo.',
  alternates: {
    canonical: 'https://www.miseemcasa.com.br/es/blog/o-que-comprar-no-mercado',
    languages: {
      pt: 'https://www.miseemcasa.com.br/pt/blog/o-que-comprar-no-mercado',
      en: 'https://www.miseemcasa.com.br/en/blog/o-que-comprar-no-mercado',
      es: 'https://www.miseemcasa.com.br/es/blog/o-que-comprar-no-mercado',
      'x-default': 'https://www.miseemcasa.com.br/pt/blog/o-que-comprar-no-mercado',
    },
  },
  openGraph: {
    title: 'Qué comprar en el súper: lista esencial por categoría',
    description: 'No toda lista de compras cambia cada semana. Mira los productos que siempre vuelven al carrito, por categoría, y cómo elegir los más frescos sin perder tiempo.',
    type: 'article',
    url: 'https://www.miseemcasa.com.br/es/blog/o-que-comprar-no-mercado',
    images: [
      {
        url: 'https://images.pexels.com/photos/4124939/pexels-photo-4124939.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630',
        width: 1200,
        height: 630,
        alt: 'Carrito de compras en un pasillo de supermercado lleno de productos de colores',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Qué comprar en el súper: lista esencial por categoría',
    description: 'No toda lista de compras cambia cada semana. Mira los productos que siempre vuelven al carrito, por categoría, y cómo elegir los más frescos sin perder tiempo.',
    images: ['https://images.pexels.com/photos/4124939/pexels-photo-4124939.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630'],
  },
}

export const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: '¿Qué nunca puede faltar en la lista de compras?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Cinco grupos cubren la mayor parte del carrito en casi cualquier visita al súper: verduras y frutas frescas, una proteína (carne, huevo o frijol), un grano o pasta, un lácteo y un producto de limpieza. Esos grupos no cambian aunque cambie el menú de la semana, solo cambia lo que entra dentro de cada uno.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Cuánto gasta al mes una familia pequeña en el súper?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Según estimaciones de canasta básica que distintos países de la región publican, una familia de dos personas destina entre 150 y 250 dólares al mes a alimentos básicos, con bastante variación según el país y el tipo de cambio. El monto cambia según cuánto cocine la familia en casa y cuánta comida se desperdicie.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Cuál es la diferencia entre lo que se compra cada semana y una vez al mes?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Los productos perecederos —frutas, verduras, carne fresca, lácteos— son compra semanal, porque se dañan rápido. Los granos, las conservas y los productos de limpieza duran meses y entran en una compra mensual más grande, de preferencia aprovechando ofertas por cantidad.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Cómo saber si una fruta o verdura está realmente fresca en el súper?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Usa tres sentidos: mira el color, sin manchas oscuras ni partes marchitas. Siente el peso, debe sentirse firme y denso para su tamaño. Huele cuando puedas: la fruta madura y las hierbas frescas tienen aroma, las marchitas no tienen ninguno. Evita las bandejas empacadas en plástico cuando puedas elegir el producto suelto.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Vale la pena ir al súper con hambre?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'No. Ir con hambre aumenta casi siempre la cantidad de productos por impulso, generalmente un puñado de artículos fuera de la lista, casi siempre ultraprocesados. Comer algo pequeño antes de salir reduce bastante ese efecto.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Qué comprar primero cuando la despensa está vacía?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Empieza por lo que dura más y se usa a diario: arroz, frijol o lenteja, aceite, sal, azúcar y café. Después completa con la proteína y las verduras de la semana. Ese orden asegura comidas completas incluso con presupuesto ajustado.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Comprar siempre los mismos productos ayuda a ahorrar?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Sí. Repetir una base de productos reduce la compra por impulso, porque queda menos espacio mental para decidir algo nuevo en el pasillo. Según estudios sobre comportamiento de compra del Food and Brand Lab de la Universidad de Cornell, quienes van sin lista gastan entre 20% y 25% más por visita.',
      },
    },
  ],
}

export const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'Qué comprar en el súper: lista esencial por categoría',
  description: 'No toda lista de compras cambia cada semana. Mira los productos que siempre vuelven al carrito, por categoría, y cómo elegir los más frescos sin perder tiempo.',
  image: 'https://images.pexels.com/photos/4124939/pexels-photo-4124939.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630',
  datePublished: '2026-12-16',
  dateModified: '2026-12-16',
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
    '@id': 'https://www.miseemcasa.com.br/es/blog/o-que-comprar-no-mercado',
  },
}

export const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.miseemcasa.com.br' },
    { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://www.miseemcasa.com.br/es/blog' },
    { '@type': 'ListItem', position: 3, name: 'Qué comprar en el súper', item: 'https://www.miseemcasa.com.br/es/blog/o-que-comprar-no-mercado' },
  ],
}

export default function QueComprarEnElSuperEs() {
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
            <li className="breadcrumb-current" aria-current="page">Qué comprar en el súper</li>
          </ol>
        </nav>

        <div className="blog-header reveal">
          <div className="blog-meta">
            <span className="blog-meta-author">Gus</span>
            <span className="blog-meta-sep">·</span>
            <time className="blog-date" dateTime="2026-12-16">16 dic. 2026</time>
            <span className="blog-meta-sep">·</span>
            <span className="blog-read">7 min de lectura</span>
            <span className="blog-meta-sep">·</span>
            <a href="/es/blog" className="blog-meta-link">Blog</a>
          </div>

          <h1 className="blog-h1">
            Qué comprar en el súper aunque no sepas el menú de la semana
          </h1>
          <p className="blog-desc">
            Entras sin lista, sales con tres bolsas de frituras y sin huevos. Existe una base de productos que se repite en casi toda visita al súper —y saberla de memoria ahorra tiempo, dinero y la segunda vuelta a mitad de semana.
          </p>

          <div className="answer-box">
            <p>
              Casi toda visita al súper cubre los mismos cinco grupos: <strong>verduras y frutas frescas, una proteína, un grano o pasta, un lácteo y un producto de limpieza</strong>.
              Conocer esos cinco grupos —y qué revisar dentro de cada uno— evita comprar mal y corta la vuelta de emergencia a mitad de semana.
            </p>
          </div>

          <img
            src="https://images.pexels.com/photos/4124939/pexels-photo-4124939.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630"
            alt="Carrito de compras en un pasillo de supermercado lleno de productos de colores"
            className="blog-hero-img"
            width="1200"
            height="630"
            loading="eager"
          />
          <p className="blog-img-credit">Foto: Christian Naccarato / Pexels</p>
        </div>

        <article className="prose">

          <nav className="toc" aria-label="Índice del artículo">
            <p className="toc-title">En este artículo</p>
            <ol className="toc-list">
              <li><a href="#base-fija">La base que casi no cambia</a></li>
              <li><a href="#frutas-verduras">Frutas y verduras: qué revisar antes de elegirlas</a></li>
              <li><a href="#proteina">Proteína, granos y huevo: lo que de verdad resuelve la cena</a></li>
              <li><a href="#lacteos">Lácteos y fiambres: lo que se vence primero</a></li>
              <li><a href="#despensa-limpieza">Despensa y limpieza: qué comprar una vez al mes</a></li>
              <li><a href="#regla-de-3">La regla del 3: variar sin complicarte</a></li>
              <li><a href="#errores">Errores que te hacen comprar mal</a></li>
              <li><a href="#faq">Preguntas frecuentes</a></li>
            </ol>
          </nav>

          {/* BASE FIJA */}
          <h2 id="base-fija">La base que casi no cambia</h2>

          <p>
            La mayoría de las listas de compras se ven distintas cada semana, pero no lo son. Cambia la receta, cambia el condimento, cambia la fruta de temporada. El esqueleto de abajo sigue igual: verduras y frutas, proteína, un carbohidrato, un lácteo y un producto de limpieza que siempre se acaba antes de lo esperado.
          </p>
          <p>
            Según estudios sobre comportamiento de compra del Food and Brand Lab de la Universidad de Cornell, quienes van al súper sin lista gastan entre 20% y 25% más por visita, casi siempre en productos que no estaban planeados. El post sobre{' '}
            <a href="/es/blog/lista-de-compras-mercado">cómo organizar la lista del súper por categoría</a> explica ese cálculo hábito por hábito.
          </p>
          <p>
            Saber de memoria esta base de cinco grupos resuelve la mitad del problema antes de salir de casa. La otra mitad es saber elegir bien dentro de cada grupo, que es justo lo que sigue.
          </p>

          {/* FRUTAS Y VERDURAS */}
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

          <h2 id="frutas-verduras" className="img-above">Frutas y verduras: qué revisar antes de elegirlas</h2>

          <p>
            Frutas y verduras son compra semanal, casi sin excepción. Pierden textura y nutrientes rápido —comprar de más de una sola vez solo garantiza desperdicio, no ahorro.
          </p>
          <p>
            Tres señales valen más que cualquier regla general: color, peso y olor. Color sin manchas oscuras ni partes marchitas. Peso firme y denso para el tamaño de la pieza —demasiado liviana suele estar hueca por dentro. Olor cuando se pueda sentir: la fruta madura y las hojas frescas tienen aroma, la marchita no tiene ninguno.
          </p>
          <p>
            Evita la bandeja ya empacada en plástico cuando puedas elegir el producto suelto. El empaque esconde la parte de abajo, y es justo ahí donde suele estar la parte dañada.
          </p>
          <ul className="item-list">
            <li><strong>Cada semana:</strong> hojas verdes, tomate, cebolla, ajo, la fruta de temporada</li>
            <li><strong>Dura más, compra mayor:</strong> papa, zanahoria, calabaza, cebolla y ajo en cantidad</li>
            <li><strong>Última hora:</strong> ensalada ya lista y fruta pelada —más cara, pero resuelve un día complicado</li>
          </ul>

          {/* PROTEÍNA */}
          <h2 id="proteina">Proteína, granos y huevo: lo que de verdad resuelve la cena</h2>

          <p>
            Este es el grupo que decide si la cena sale adelante o termina en pedido a domicilio. El frijol seco cuesta entre 1 y 2 dólares la libra en la mayoría de los mercados de la región —más barato que casi cualquier proteína animal y rinde varios días de comida.
          </p>
          <p>
            El huevo es el producto más flexible de toda la despensa: sirve de proteína en el desayuno, el almuerzo y la cena sin exigir ningún plan. La carne y el pollo valen la compra en mayor cantidad cuando hay congelador —divididos en porciones, se convierten en semanas de comida sin golpear el presupuesto en una sola visita.
          </p>
          <p>
            El pescado es la excepción: compra de último momento, porque la calidad baja rápido fuera de la vitrina refrigerada del súper. Si no lo vas a cocinar ese mismo día o al siguiente, la versión congelada es la opción más segura.
          </p>

          {/* LÁCTEOS */}
          <h2 id="lacteos">Lácteos y fiambres: lo que se vence primero</h2>

          <p>
            Leche, queso fresco y yogur son los primeros en vencerse en el refrigerador —y los primeros en duplicarse sin que nadie note la fecha antes de comprar más.
          </p>
          <p>
            Regla simple: compra la cantidad que la casa realmente consume en una semana, no el envase más grande solo porque sale más barato por litro. El queso madurado (parmesano, tipo gouda curado) aguanta semanas cerrado y vale la pena comprarlo en una pieza mayor. El queso fresco y el requesón, no.
          </p>
          <p>
            La mantequilla dura meses sin abrir —puede entrar en la compra mensual junto con la despensa seca, sin necesidad de repetirla cada semana.
          </p>

          {/* DESPENSA Y LIMPIEZA */}
          <div className="h2-img-block">
            <img
              src="https://images.pexels.com/photos/7262983/pexels-photo-7262983.jpeg?auto=compress&cs=tinysrgb&w=760&h=380"
              alt="Frascos de vidrio con granos y alimentos secos organizados en un estante de madera"
              className="blog-inline-img"
              width="760"
              height="380"
              loading="lazy"
            />
            <p className="blog-img-credit">Foto: Sarah Chai / Pexels</p>
          </div>

          <h2 id="despensa-limpieza" className="img-above">Despensa y limpieza: qué comprar una vez al mes</h2>

          <p>
            Arroz, pasta, harina, aceite, sal, azúcar y café no se dañan en semanas. Por eso no tiene sentido que estén en la lista semanal —solo inflan el carrito y esconden lo que de verdad hay que comprar fresco.
          </p>
          <p>
            Los productos de limpieza siguen la misma lógica: detergente, jabón en polvo, desinfectante y papel higiénico duran meses sin abrir. Comprar una presentación mayor una vez al mes, de preferencia en oferta, sale más barato que reponer un producto a la vez cada semana.
          </p>
          <p>
            La regla práctica: si la fecha de vencimiento pasa de tres meses, no necesita estar en la lista semanal. Forma parte de la reposición mensual, separada del resto.
          </p>

          {/* REGLA DEL 3 */}
          <h2 id="regla-de-3">La regla del 3: variar sin complicarte</h2>

          <p>
            Para no comer siempre lo mismo sin convertir el menú en un proyecto, una regla simple ayuda: cada comida principal lleva una proteína, un carbohidrato y una verdura —nada más complicado que eso.
          </p>
          <p>
            Dentro de cada categoría, el producto cambia libremente. La proteína puede ser huevo, pollo, frijol o pescado. El carbohidrato puede ser arroz, papa o pasta. La verdura puede ser la que esté más fresca y barata esa semana. La estructura es fija, el contenido es libre —y eso es justo lo que evita decidir desde cero cada noche.
          </p>
          <p>
            Esa misma lógica facilita la compra: en vez de pensar en platos específicos, piensas en espacios por llenar. Compras dos tipos de proteína, dos carbohidratos y tres o cuatro verduras de temporada, y la semana se resuelve casi sola. Quien ya arma un{' '}
            <a href="/es/funcionalidades/cardapio-semanal">menú semanal</a> antes de ir al súper convierte esos espacios directo en productos de la lista, sin adivinar en el pasillo.
          </p>

          {/* ERRORES */}
          <h2 id="errores">Errores que te hacen comprar mal</h2>

          <p>
            Ir con hambre es el clásico: sales de casa pensando en la cena y vuelves con tres bolsas de frituras y sin huevos. Los estudios sobre comportamiento de compra muestran un puñado de productos por impulso cada vez que el hambre entra en la ecuación —casi siempre ultraprocesados, casi nunca planeados.
          </p>
          <p>
            No revisar la despensa antes de salir es el segundo error más común. El resultado: tres frascos de sal en casa y nada de arroz. Mirar la alacena antes de salir cuesta dos minutos y evita comprar el doble de algo que ya tienes.
          </p>
          <p>
            El tercer error es tratar toda compra como si fuera igual. Mezclar las verduras semanales con la reposición mensual en una sola lista corrida convierte el carrito en un tira y afloja entre lo que necesita estar fresco y lo que solo necesita estar ahí. Separar los dos —aunque sea en dos columnas de la misma hoja— resuelve eso. Las costumbres en{' '}
            <a href="/es/blog/como-economizar-no-mercado">cómo ahorrar en el súper</a> profundizan justo en ese tipo de desperdicio.
          </p>

          {/* FAQ */}
          <h2 id="faq">Preguntas frecuentes sobre qué comprar en el súper</h2>
          <ul className="faq-list">
            <li className="faq-item">
              <p className="faq-q">¿Qué nunca puede faltar en la lista de compras?</p>
              <p className="faq-a">
                Cinco grupos cubren la mayor parte del carrito en casi toda visita: verduras y frutas frescas, una proteína, un grano o pasta, un lácteo y un producto de limpieza. No cambian aunque cambie el menú de la semana, solo cambia lo que entra dentro de cada uno.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">¿Cuánto gasta al mes una familia pequeña en el súper?</p>
              <p className="faq-a">
                Según estimaciones de canasta básica de distintos países de la región, una familia de dos personas destina entre 150 y 250 dólares al mes a alimentos básicos. El monto varía fuerte según el país y cuánto cocine la familia en casa.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">¿Cuál es la diferencia entre lo que se compra cada semana y una vez al mes?</p>
              <p className="faq-a">
                Los perecederos —frutas, verduras, carne fresca, lácteos— son compra semanal. Los granos, las conservas y los productos de limpieza duran meses y entran en una compra mensual mayor, de preferencia en oferta.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">¿Cómo saber si una fruta o verdura está realmente fresca?</p>
              <p className="faq-a">
                Mira el color, sin manchas oscuras ni partes marchitas. Siente el peso, debe sentirse firme y denso para su tamaño. Huele cuando puedas: lo fresco tiene aroma, lo marchito no tiene ninguno.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">¿Vale la pena ir al súper con hambre?</p>
              <p className="faq-a">
                No. Ir con hambre aumenta la cantidad de productos por impulso, generalmente un puñado de artículos fuera de la lista, casi siempre ultraprocesados. Comer algo pequeño antes de salir reduce ese efecto.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">¿Qué comprar primero cuando la despensa está vacía?</p>
              <p className="faq-a">
                Empieza por lo que dura más y se usa a diario: arroz, frijol, aceite, sal, azúcar y café. Después completa con la proteína y las verduras de la semana.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">¿Comprar siempre los mismos productos ayuda a ahorrar?</p>
              <p className="faq-a">
                Sí. Repetir una base de productos reduce la compra por impulso, porque queda menos espacio mental para decidir algo nuevo en el pasillo. Quienes van sin lista gastan entre 20% y 25% más por visita, según el Food and Brand Lab de Cornell.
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
            <h2>La base de la lista ya está lista. Solo falta llenar lo que faltó.</h2>
            <p>
              Con Mise sabes qué tienes en la <a href="/es/funcionalidades/despensa">despensa</a> antes de ir al súper —y armas la{' '}
              <a href="/es/funcionalidades/lista-de-compras">lista de compras</a> separando lo semanal de lo mensual.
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

          <p>
            La lista cambia de nombre cada semana. Lo que lleva adentro, casi nunca.
          </p>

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
