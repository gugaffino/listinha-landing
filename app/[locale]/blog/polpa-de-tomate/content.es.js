import RevealObserver from '../../../../components/RevealObserver'
import { BrandIcon } from '../../../../components/Icon'
import SiteNav from '../../../../components/SiteNav'

export const metadata = {
  title: 'Pulpa de tomate: qué es y su diferencia con el concentrado',
  description: 'La pulpa de tomate no es lo mismo que el concentrado o la salsa. La diferencia entre los tres, cómo usar cada uno, prepararla en casa y guardarla ya abierta.',
  alternates: {
    canonical: 'https://www.miseemcasa.com.br/es/blog/polpa-de-tomate',
    languages: {
      pt: 'https://www.miseemcasa.com.br/pt/blog/polpa-de-tomate',
      en: 'https://www.miseemcasa.com.br/en/blog/polpa-de-tomate',
      es: 'https://www.miseemcasa.com.br/es/blog/polpa-de-tomate',
      'x-default': 'https://www.miseemcasa.com.br/pt/blog/polpa-de-tomate',
    },
  },
  openGraph: {
    title: 'Pulpa de tomate: qué es y su diferencia con el concentrado',
    description: 'La pulpa de tomate no es lo mismo que el concentrado o la salsa. La diferencia entre los tres, cómo usar cada uno, prepararla en casa y guardarla ya abierta.',
    type: 'article',
    url: 'https://www.miseemcasa.com.br/es/blog/polpa-de-tomate',
    images: [
      {
        url: 'https://images.pexels.com/photos/6611594/pexels-photo-6611594.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630',
        width: 1200,
        height: 630,
        alt: 'Frascos de vidrio con conservas caseras ordenados en una repisa de madera',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Pulpa de tomate: qué es y su diferencia con el concentrado',
    description: 'La pulpa de tomate no es lo mismo que el concentrado o la salsa. La diferencia entre los tres, cómo usar cada uno, prepararla en casa y guardarla ya abierta.',
    images: ['https://images.pexels.com/photos/6611594/pexels-photo-6611594.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630'],
  },
}

export const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: '¿La pulpa de tomate es lo mismo que el concentrado de tomate?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'No. La pulpa es líquida y de sabor suave. El concentrado es la pulpa cocida durante horas hasta reducirse en una pasta espesa y concentrada, que suele venderse en lata pequeña o tubo. Si usas concentrado en lugar de pulpa sin diluirlo, el plato queda demasiado salado y pesado.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Qué diferencia hay entre pulpa, puré y salsa de tomate?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Pulpa y puré son prácticamente lo mismo en la práctica cotidiana — tomate pasado, sin piel ni semillas, con poco o ningún condimento. La salsa ya viene lista para comer: tiene cebolla, ajo, hierbas, a veces azúcar y mucha más sal. La pulpa es la base neutra; la salsa es casi un plato terminado.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Cómo uso pulpa de tomate en una receta que pide salsa?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Sofríe cebolla y ajo en aceite de oliva, añade la pulpa, sal, una pizca de azúcar para cortar la acidez y las hierbas que pida la receta. Deja reducir 10-15 minutos a fuego bajo. En 15 minutos tienes la salsa que la receta quería, con el condimento en el punto que tú elegiste.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Se puede hacer pulpa de tomate en casa?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Sí. Escalda los tomates en agua hirviendo durante 1 minuto, pásalos a agua con hielo, retira la piel y las semillas, y licúa o pasa por un colador. Cocina 5-10 minutos para que espese un poco. Se congela bien en porciones, y sale más económica que la versión envasada cuando el tomate está en oferta.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Cuánto dura la pulpa de tomate abierta en el refrigerador?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'De 3 a 5 días en un frasco de vidrio bien cerrado en el refrigerador. Después de eso, la acidez del tomate ya no garantiza que sea segura. Si no la vas a usar toda, congela el resto en porciones pequeñas y sácalas según necesites.',
      },
    },
    {
      '@type': 'Question',
      name: '¿La pulpa de tomate engorda o tiene muchas calorías?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'No. Sin azúcar ni aceite añadido, queda cerca de 20-30 calorías por cada 100g, similar al tomate fresco, porque es sobre todo agua y fibra. Lo que cambia la cuenta es lo que agregas después: azúcar, exceso de aceite o una salsa industrial con más sal.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Dónde comprar buena pulpa de tomate?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'En cualquier supermercado, en la sección de conservas y enlatados. Lee la etiqueta: la mejor opción solo lleva tomate y, como mucho, ácido cítrico como conservante. Las marcas con azúcar o sal al inicio de la lista de ingredientes están más cerca de una salsa que de una pulpa neutra.',
      },
    },
  ],
}

export const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'Pulpa de tomate: qué es y su diferencia con el concentrado',
  description: 'La pulpa de tomate no es lo mismo que el concentrado o la salsa. La diferencia entre los tres, cómo usar cada uno, prepararla en casa y guardarla ya abierta.',
  image: 'https://images.pexels.com/photos/6611594/pexels-photo-6611594.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630',
  datePublished: '2026-12-07',
  dateModified: '2026-12-07',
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
    '@id': 'https://www.miseemcasa.com.br/es/blog/polpa-de-tomate',
  },
}

export const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.miseemcasa.com.br' },
    { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://www.miseemcasa.com.br/es/blog' },
    { '@type': 'ListItem', position: 3, name: 'Pulpa de tomate', item: 'https://www.miseemcasa.com.br/es/blog/polpa-de-tomate' },
  ],
}

export default function PulpaDeTomateEs() {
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
            <li><a href="/">Inicio</a></li>
            <li aria-hidden="true" className="breadcrumb-sep">/</li>
            <li><a href="/es/blog">Blog</a></li>
            <li aria-hidden="true" className="breadcrumb-sep">/</li>
            <li className="breadcrumb-current" aria-current="page">Pulpa de tomate</li>
          </ol>
        </nav>

        <div className="blog-header reveal">
          <div className="blog-meta">
            <span className="blog-meta-author">Gus</span>
            <span className="blog-meta-sep">·</span>
            <time className="blog-date" dateTime="2026-12-07">7 dic. 2026</time>
            <span className="blog-meta-sep">·</span>
            <span className="blog-read">7 min de lectura</span>
            <span className="blog-meta-sep">·</span>
            <a href="/es/blog" className="blog-meta-link">Blog</a>
          </div>

          <h1 className="blog-h1">
            Pulpa de tomate: para qué sirve y en qué se diferencia del concentrado
          </h1>
          <p className="blog-desc">
            Todos tienen una lata o un envase en la alacena. Pocas personas saben decir, al momento, si eso es pulpa, concentrado, puré o salsa — y la receta sale distinta según la respuesta. Aquí está la diferencia práctica, sin vueltas.
          </p>

          <div className="answer-box">
            <p>
              <strong>La pulpa de tomate</strong> es tomate cocido y pasado, sin piel ni semillas, con poco o ningún condimento añadido.
              Es una base neutra, no una salsa lista.
              A diferencia del <strong>concentrado</strong>, que es más espeso, y de la <strong>salsa</strong>, que ya viene condimentada, la pulpa te deja decidir la sal y el resto de la receta.
            </p>
          </div>

          <img
            src="https://images.pexels.com/photos/6611594/pexels-photo-6611594.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630"
            alt="Frascos de vidrio con conservas caseras ordenados en una repisa de madera"
            className="blog-hero-img"
            width="1200"
            height="630"
            loading="eager"
          />
          <p className="blog-img-credit">Foto: Dale Jackson / Pexels</p>
        </div>

        <article className="prose">

          <nav className="toc" aria-label="Índice del artículo">
            <p className="toc-title">En este artículo</p>
            <ol className="toc-list">
              <li><a href="#que-es">Qué es la pulpa de tomate</a></li>
              <li><a href="#diferencia">Pulpa, concentrado, puré y salsa: la diferencia</a></li>
              <li><a href="#nutricion">Vale la pena por el licopeno</a></li>
              <li><a href="#como-usar">Cómo usarla en la cocina</a></li>
              <li><a href="#casera">Cómo hacerla en casa</a></li>
              <li><a href="#comprar-guardar">Cómo comprarla y guardarla</a></li>
              <li><a href="#faq">Preguntas frecuentes</a></li>
            </ol>
          </nav>

          {/* QUÉ ES */}
          <div className="h2-img-block">
            <img
              src="https://images.pexels.com/photos/10054918/pexels-photo-10054918.jpeg?auto=compress&cs=tinysrgb&w=760&h=380"
              alt="Tomates frescos, una botella de aceite de oliva y un molinillo de pimienta sobre una mesa de cocina"
              className="blog-inline-img"
              width="760"
              height="380"
              loading="lazy"
            />
            <p className="blog-img-credit">Foto: Ron Lach / Pexels</p>
          </div>

          <h2 id="que-es" className="img-above">Qué es la pulpa de tomate</h2>

          <p>
            La pulpa de tomate es el resultado de cocer y pasar el tomate maduro, sin piel ni semillas, por un proceso sencillo de cocción y triturado. El resultado es líquido, de color rojo intenso, con sabor a tomate puro y poco o ningún condimento añadido.
          </p>
          <p>
            Suele venderse en lata, envase de cartón tipo Tetra Pak o frasco de vidrio, justo al lado del concentrado, el puré y la salsa en la misma sección del supermercado. Esa cercanía es justo la razón por la que mucha gente toma el producto equivocado.
          </p>
          <p>
            La lista de ingredientes ideal es corta: tomate y, como mucho, ácido cítrico como conservante. Algunas marcas añaden azúcar o sal — no es un defecto, pero acerca el producto a una salsa ya lista en lugar de a una base neutra. Vale la pena leer la etiqueta antes de decidir.
          </p>
          <p>
            La escena clásica: la receta pide pulpa, en la alacena solo hay concentrado, y el plato queda demasiado espeso y salado porque nadie lo diluyó. Lo contrario también pasa — alguien usa pulpa pensando que es concentrado y después se queja de que la salsa salió "aguada". No salió aguada. Es otro producto haciendo justo lo que debía hacer.
          </p>

          {/* DIFERENCIA */}
          <h2 id="diferencia">Pulpa, concentrado, puré y salsa: la diferencia</h2>

          <p>
            Los cuatro vienen del mismo tomate, pero en distintos puntos de concentración y condimento. Entender esto evita el error más común al cocinar con productos de tomate en casa.
          </p>
          <p>
            <strong>Pulpa.</strong> Tomate pasado o licuado, consistencia líquida, sabor suave. Poco o ningún condimento. Es la base neutra de este artículo.
          </p>
          <p>
            <strong>Puré.</strong> En la práctica, casi lo mismo que la pulpa. Si la etiqueta dice puré o pulpa, trátalo como el mismo producto.
          </p>
          <p>
            <strong>Concentrado (o pasta de tomate).</strong> La pulpa cocida por horas hasta perder buena parte del agua. Se convierte en una pasta espesa, oscura y concentrada, que suele venderse en lata pequeña o tubo. Usarlo sin diluir en agua o caldo deja cualquier receta salada y pegajosa.
          </p>
          <p>
            <strong>Salsa de tomate.</strong> Es la pulpa ya condimentada — cebolla, ajo, hierbas, a veces azúcar y, en general, mucha más sal. Es un plato casi terminado, no un ingrediente base. Cuando la receta pide "salsa" y solo tienes pulpa, el ajuste es simple: condiméntala tú mismo.
          </p>
          <p>
            Regla práctica para el día a día: si la receta pide salsa y tienes pulpa, sofríe cebolla y ajo antes de añadirla. Si pide pulpa y tienes concentrado, dilúyelo en agua o caldo hasta que vuelva a quedar líquido. En los dos casos, probar y ajustar la sal al final resuelve el resto.
          </p>

          {/* NUTRICIÓN / LICOPENO */}
          <div className="h2-img-block">
            <img
              src="https://images.pexels.com/photos/35567499/pexels-photo-35567499.jpeg?auto=compress&cs=tinysrgb&w=760&h=380"
              alt="Hileras de frascos de conservas de vidrio en una repisa de madera rústica"
              className="blog-inline-img"
              width="760"
              height="380"
              loading="lazy"
            />
            <p className="blog-img-credit">Foto: Yasin Onuş / Pexels</p>
          </div>

          <h2 id="nutricion" className="img-above">Vale la pena por el licopeno</h2>

          <p>
            El tomate en cualquier forma es sobre todo agua y fibra. Sin azúcar ni aceite añadido, la pulpa queda cerca de 20-30 calorías por cada 100g, similar al tomate fresco. Lo que de verdad cambia la cuenta es lo que se añade después: azúcar, exceso de aceite o una salsa industrial con más sal.
          </p>
          <p>
            El licopeno es el pigmento que le da el color rojo al tomate y tiene un efecto antioxidante estudiado. La parte curiosa: cocinar el tomate aumenta la cantidad de licopeno que el cuerpo puede absorber, en lugar de destruir el beneficio como pasa con otras vitaminas sensibles al calor.
          </p>
          <p>
            La combinación que funciona mejor es tomate cocido con un poco de <a href="/es/blog/azeite-de-oliva">aceite de oliva</a> — el licopeno es liposoluble, así que la grasa ayuda a la absorción. Es básicamente la razón por la que una salsa de tomate sofrita en aceite no es solo cuestión de sabor. Es química de cocina trabajando a tu favor.
          </p>
          <p>
            No es medicina ni suplemento. Es un ingrediente barato que, usado con regularidad, entra en una alimentación razonable sin exigir ningún cambio de hábito forzado.
          </p>

          {/* CÓMO USAR */}
          <h2 id="como-usar">Cómo usar pulpa de tomate en la cocina</h2>

          <p>
            La pulpa funciona en casi cualquier plato que pida una base de tomate — la ventaja es que tú decides el condimento, no la fábrica.
          </p>
          <p>
            <strong>Salsa para pasta.</strong> Sofríe cebolla y <a href="/es/blog/o-que-e-alho">ajo</a> en aceite de oliva, añade la pulpa, sal y una pizca de azúcar para cortar la acidez. Deja reducir 10-15 minutos a fuego bajo. Albahaca u orégano al final.
          </p>
          <p>
            <strong>Guisos y estofados.</strong> Se añade junto con la carne o los frijoles, al inicio de la cocción, para dar cuerpo y color al caldo. Funciona bien en carne guisada, chili y caldos más espesos.
          </p>
          <p>
            <strong>Sopas.</strong> Una taza de pulpa se diluye bien en caldo de verduras o de carne. Aporta acidez y color sin necesitar tomate fresco picado.
          </p>
          <p>
            <strong>Pizza casera.</strong> Condimenta la pulpa con ajo, orégano y un chorrito de aceite de oliva antes de extenderla en la masa. Sale más económico y más simple que comprar salsa de pizza lista.
          </p>
          <p>
            Un hábito que vale la pena: congela la pulpa que sobre en una cubeta de hielo o en recipientes pequeños. Al cocinar, solo sacas la cantidad justa del congelador, sin abrir una lata nueva para usar la mitad.
          </p>

          {/* CASERA */}
          <h2 id="casera">Cómo hacer pulpa de tomate en casa</h2>

          <p>
            Vale la pena prepararla cuando el tomate maduro está en oferta o sobra de la compra de la semana.
          </p>
          <p>
            Escalda los tomates en agua hirviendo durante 1 minuto, pásalos a agua con hielo, y la piel se desprende fácilmente con la mano. Corta, retira las semillas, y licúa — o pasa por un colador si prefieres sin ningún trozo.
          </p>
          <p>
            Cocina a fuego medio por 5-10 minutos para que espese un poco y concentre el sabor. No hace falta sal ni condimento en este punto — eso se deja para el momento de usarla.
          </p>
          <p>
            Se congela bien hasta por 3 meses, en porciones del tamaño que sueles usar en una receta. Cuando el kilo de tomate baja en el mercado, vale la pena hacer un lote grande y guardarlo — sale más económico que comprarla lista.
          </p>

          {/* COMPRAR Y GUARDAR */}
          <h2 id="comprar-guardar">Cómo comprarla y guardarla en la alacena</h2>

          <p>
            Cualquier supermercado tiene pulpa de tomate en la sección de conservas y enlatados. Precio habitual: entre 1 y 2 dólares por envase de 300-500g, dependiendo de la marca.
          </p>
          <p>
            Lee la etiqueta antes de decidir. La mejor opción solo lleva tomate y, como mucho, ácido cítrico. Las marcas con azúcar o sal al inicio de la lista de ingredientes ya están más cerca de una salsa condimentada que de una pulpa neutra.
          </p>
          <p>
            Sin abrir, la lata o el envase dura meses en la <a href="/es/funcionalidades/despensa">alacena</a>, junto con el resto de las conservas. Ya abierta, pasa a un frasco de vidrio bien cerrado en el refrigerador y dura 3-5 días. Si no vas a usarla toda en ese plazo, congela el resto en porciones.
          </p>
          <p>
            Vale la pena dejar la pulpa de tomate como artículo fijo en el <a href="/es/funcionalidades/cardapio-semanal">plan de comidas semanal</a> — es la base de salsa, sopa o guiso en al menos tres o cuatro cenas de una semana normal.
          </p>

          {/* FAQ */}
          <h2 id="faq">Preguntas frecuentes sobre la pulpa de tomate</h2>
          <ul className="faq-list">
            <li className="faq-item">
              <p className="faq-q">¿La pulpa de tomate es lo mismo que el concentrado de tomate?</p>
              <p className="faq-a">
                No. La pulpa es líquida y de sabor suave. El concentrado es la pulpa cocida por horas hasta reducirse en una pasta espesa. Usar concentrado en lugar de pulpa sin diluirlo deja el plato demasiado salado y pesado.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">¿Qué diferencia hay entre pulpa, puré y salsa de tomate?</p>
              <p className="faq-a">
                Pulpa y puré son prácticamente lo mismo. La salsa ya viene lista para comer, con cebolla, ajo, hierbas y mucha más sal. La pulpa es la base neutra; la salsa es casi un plato terminado.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">¿Cómo uso pulpa de tomate en una receta que pide salsa?</p>
              <p className="faq-a">
                Sofríe cebolla y ajo en aceite de oliva, añade la pulpa, sal, una pizca de azúcar y las hierbas que pida la receta. Deja reducir 10-15 minutos. En 15 minutos tienes la salsa, condimentada como tú quieres.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">¿Se puede hacer pulpa de tomate en casa?</p>
              <p className="faq-a">
                Sí. Escalda los tomates, retira piel y semillas, licúa o cuela y cocina 5-10 minutos para que espese. Se congela bien en porciones y sale más económica cuando el tomate está en oferta.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">¿Cuánto dura la pulpa de tomate abierta en el refrigerador?</p>
              <p className="faq-a">
                De 3 a 5 días en un frasco de vidrio bien cerrado. Después de eso, la acidez del tomate ya no garantiza que sea segura. Congela el resto en porciones pequeñas si no la vas a usar toda.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">¿La pulpa de tomate engorda o tiene muchas calorías?</p>
              <p className="faq-a">
                No. Sin azúcar ni aceite añadido, queda cerca de 20-30 calorías por cada 100g, similar al tomate fresco. Lo que cambia la cuenta es lo que agregas después.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">¿Dónde comprar buena pulpa de tomate?</p>
              <p className="faq-a">
                En cualquier supermercado, en la sección de conservas. Lee la etiqueta: la mejor opción solo lleva tomate y, como mucho, ácido cítrico como conservante.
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
                Fundador de Mise. Hace mercado cada semana y todavía olvida algún ingrediente a veces.
                Construyó la app para resolver el problema que él mismo tenía en la cocina.
              </p>
            </div>
          </div>

          <div className="blog-cta reveal">
            <h2>Pulpa de tomate en la alacena. Cebolla y ajo en la lista. Cena resuelta.</h2>
            <p>
              Con Mise, sabes qué tienes en tu <a href="/es/funcionalidades/despensa">alacena</a> antes de ir al supermercado — y armas tu{' '}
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
