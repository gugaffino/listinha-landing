import RevealObserver from '../../../../components/RevealObserver'
import { BrandIcon } from '../../../../components/Icon'
import SiteNav from '../../../../components/SiteNav'

export const metadata = {
  title: 'Beneficios del camarón: nutrientes, calorías y colesterol',
  description: 'El camarón tiene unas 99 kcal y 24g de proteína por 100g, pero también colesterol y sodio altos. Beneficios reales, cuánto comer y cómo cocinarlo sin fritura.',
  alternates: {
    canonical: 'https://www.miseemcasa.com.br/es/blog/beneficios-do-camarao',
    languages: {
      pt: 'https://www.miseemcasa.com.br/pt/blog/beneficios-do-camarao',
      en: 'https://www.miseemcasa.com.br/en/blog/beneficios-do-camarao',
      es: 'https://www.miseemcasa.com.br/es/blog/beneficios-do-camarao',
      'x-default': 'https://www.miseemcasa.com.br/pt/blog/beneficios-do-camarao',
    },
  },
  openGraph: {
    title: 'Beneficios del camarón: nutrientes, calorías y colesterol',
    description: 'El camarón tiene unas 99 kcal y 24g de proteína por 100g, pero también colesterol y sodio altos. Beneficios reales, cuánto comer y cómo cocinarlo sin fritura.',
    type: 'article',
    url: 'https://www.miseemcasa.com.br/es/blog/beneficios-do-camarao',
    images: [
      {
        url: 'https://images.pexels.com/photos/8352344/pexels-photo-8352344.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630',
        width: 1200,
        height: 630,
        alt: 'Camarones y pescados frescos exhibidos sobre hielo en una pescadería — mariscos y crustáceos a la venta',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Beneficios del camarón: nutrientes, calorías y colesterol',
    description: 'El camarón tiene unas 99 kcal y 24g de proteína por 100g, pero también colesterol y sodio altos. Beneficios reales, cuánto comer y cómo cocinarlo sin fritura.',
    images: ['https://images.pexels.com/photos/8352344/pexels-photo-8352344.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630'],
  },
}

export const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: '¿El camarón tiene colesterol alto?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Sí — entre 180 y 190mg por 100g, más que el pollo o la carne de res magra. Pero la ciencia actual muestra que el colesterol dietético afecta el colesterol en sangre mucho menos que la grasa saturada y trans, de la que el camarón tiene poca. Quien ya tiene colesterol alto diagnosticado debería hablar con su médico sobre la frecuencia.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Cuánto camarón puedo comer por semana?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Las guías generales de mariscos sugieren unas dos porciones por semana, cada una del tamaño de la palma de tu mano. El camarón entra en esa cuenta junto con el pescado — no necesita ser un plato diario.',
      },
    },
    {
      '@type': 'Question',
      name: '¿El camarón engorda?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'El camarón solo no — 100g cocido tiene unas 99 calorías y casi cero carbohidratos. Lo que suma calorías es la preparación: empanizado y frito por inmersión puede triplicar la caloría de la porción. A la plancha o salteado, el perfil magro se mantiene.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Una mujer embarazada puede comer camarón?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Sí, siempre que esté bien cocido. El camarón es pequeño y acumula mucho menos mercurio que los pescados grandes como el atún o el pez espada, que sí tienen restricciones durante el embarazo. El cuidado real está en la cocción completa, no en la especie.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Cuál es la diferencia entre camarón, gamba y langostino?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: "Son nombres que cambian según el país y, a veces, el tamaño: en algunos lugares 'langostino' se usa para el más grande y 'gamba' para el más pequeño, mientras que 'camarón' es el término más usado en México y buena parte de Centroamérica. Nutricionalmente, la diferencia entre ellos es mínima.",
      },
    },
    {
      '@type': 'Question',
      name: '¿Cómo se descongela bien el camarón?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Lo ideal es pasarlo del congelador al refrigerador la noche anterior, dejando que se descongele despacio. Con prisa, el agua fría corriente también funciona. Evita dejarlo sobre la mesada a temperatura ambiente — el camarón se descongela muy rápido y puede pasar el margen seguro de manipulación de alimentos.',
      },
    },
    {
      '@type': 'Question',
      name: '¿El camarón frito pierde sus beneficios?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'No pierde lo que ya tenía — la proteína, el selenio y el omega-3 siguen ahí —, pero gana lo que no tenía: grasa y calorías extra de la fritura. Un camarón de 99 calorías puede convertirse en un plato de 250-300 calorías solo por cambiar el método de cocción.',
      },
    },
  ],
}

export const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'Beneficios del camarón: nutrientes, calorías y colesterol',
  description: 'El camarón tiene unas 99 kcal y 24g de proteína por 100g, pero también colesterol y sodio altos. Beneficios reales, cuánto comer y cómo cocinarlo sin fritura.',
  image: 'https://images.pexels.com/photos/8352344/pexels-photo-8352344.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630',
  datePublished: '2026-12-23',
  dateModified: '2026-12-23',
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
    '@id': 'https://www.miseemcasa.com.br/es/blog/beneficios-do-camarao',
  },
}

export const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.miseemcasa.com.br' },
    { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://www.miseemcasa.com.br/es/blog' },
    { '@type': 'ListItem', position: 3, name: 'Beneficios del camarón', item: 'https://www.miseemcasa.com.br/es/blog/beneficios-do-camarao' },
  ],
}

export default function CamaronEs() {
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
            <li className="breadcrumb-current" aria-current="page">Beneficios del camarón</li>
          </ol>
        </nav>

        <div className="blog-header reveal">
          <div className="blog-meta">
            <span className="blog-meta-author">Gus</span>
            <span className="blog-meta-sep">·</span>
            <time className="blog-date" dateTime="2026-12-23">23 dic. 2026</time>
            <span className="blog-meta-sep">·</span>
            <span className="blog-read">7 min de lectura</span>
            <span className="blog-meta-sep">·</span>
            <a href="/es/blog" className="blog-meta-link">Blog</a>
          </div>

          <h1 className="blog-h1">
            ¿El camarón es bueno para la salud? Lo que dice la nutrición antes de freírlo todo en mantequilla
          </h1>
          <p className="blog-desc">
            Se cocina rápido, se ve bien en el plato y desaparece antes que la carne en el asado del fin de semana. Pero el camarón carga una reputación dividida: campeón de proteína, pero también campeón de colesterol dietético. Aquí está lo que realmente importa, sin exagerar los beneficios y sin pánico de colesterol.
          </p>

          <div className="answer-box">
            <p>
              El <strong>camarón</strong> es un crustáceo de agua salada o dulce, con unas <strong>99 calorías y 24 gramos de proteína</strong> por cada 100g cocido, y casi cero carbohidratos.
              Es una fuente real de <strong>omega-3, selenio y vitamina B12</strong>, pero también concentra más colesterol dietético que la mayoría de las carnes, lo que pide moderación si ya cuidas la presión o el corazón.
            </p>
          </div>

          <img
            src="https://images.pexels.com/photos/8352344/pexels-photo-8352344.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630"
            alt="Camarones y pescados frescos exhibidos sobre hielo en una pescadería — mariscos y crustáceos a la venta"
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
              <li><a href="#perfil-nutricional">Qué es el camarón y su perfil nutricional</a></li>
              <li><a href="#beneficios">Beneficios respaldados por evidencia</a></li>
              <li><a href="#colesterol">Colesterol y sodio: la advertencia que nadie recuerda</a></li>
              <li><a href="#como-cocinar">Cómo cocinarlo sin perder los beneficios</a></li>
              <li><a href="#cuanto-comer">Cuánto comer por semana</a></li>
              <li><a href="#comprar-guardar">Cómo comprarlo y guardarlo</a></li>
              <li><a href="#faq">Preguntas frecuentes</a></li>
            </ol>
          </nav>

          {/* PERFIL NUTRICIONAL */}
          <div className="h2-img-block">
            <img
              src="https://images.pexels.com/photos/20121107/pexels-photo-20121107.jpeg?auto=compress&cs=tinysrgb&w=760&h=380"
              alt="Caballa fresca exhibida en un puesto de pescadería al aire libre"
              className="blog-inline-img"
              width="760"
              height="380"
              loading="lazy"
            />
            <p className="blog-img-credit">Foto: Nadine Ginzel / Pexels</p>
          </div>

          <h2 id="perfil-nutricional" className="img-above">Qué es el camarón y su perfil nutricional</h2>

          <p>
            El camarón es un crustáceo decápodo — diez patas, caparazón delgado, cuerpo curvado — que vive en agua salada o dulce según la especie. En el mercado latinoamericano aparece bajo distintos nombres: camarón, gamba o langostino, según el país y el tamaño. El perfil nutricional cambia poco entre ellos.
          </p>
          <p>
            Por cada 100g cocido, el camarón tiene unas 99 calorías, 24g de proteína y menos de 1g de grasa. Es uno de los mariscos con mejor relación proteína-caloría que existe — más proteína por caloría que el pollo, el pescado blanco o la carne de res magra. El carbohidrato es cero, a menos que venga empanizado.
          </p>
          <p>
            Lo que la etiqueta no anuncia es el sodio. Incluso sin condimentar, el camarón ya trae sodio natural — y lo absorbe rápido cuando pasa por salmuera antes de congelarse, una práctica común en la industria. Revisar la etiqueta del camarón congelado marca una diferencia real en el sodio final del plato.
          </p>

          {/* BENEFICIOS */}
          <h2 id="beneficios">Beneficios respaldados por evidencia</h2>

          <p>
            La lista de razones reales para comer camarón es más corta y más sólida que la de otros alimentos que se vuelven &quot;superalimento&quot; en internet. Aquí quedan las que sí se sostienen.
          </p>
          <p>
            <strong>Proteína completa.</strong> Cada 100g cocido cubre cerca de la mitad de la necesidad diaria de proteína de un adulto promedio, en un paquete bajo en calorías — útil para quien entrena o solo quiere mantener masa muscular sin comer un bistec entero al almuerzo.
          </p>
          <p>
            <strong>Selenio y vitamina B12.</strong> Una porción de 100g cubre más del 100% de la recomendación diaria de selenio, un mineral ligado a la función de la tiroides y a la defensa antioxidante. La vitamina B12 también aparece en cantidad relevante — importante para quien redujo la carne roja pero no los mariscos.
          </p>
          <p>
            <strong>Omega-3.</strong> La cantidad es menor que la de pescados grasos como el salmón o la caballa, pero sigue siendo real — y se suma plato tras plato a lo largo de la semana. Combinado con la astaxantina, el pigmento que le da el color rosado al camarón cocido, tiene una acción antioxidante estudiada.
          </p>
          <p>
            La advertencia de siempre: los estudios detrás de estos beneficios ven al camarón como parte de una alimentación variada, no como un suplemento aislado. Un plato de camarón empanizado y frito no carga los mismos números — la fritura cambia toda la composición.
          </p>

          {/* COLESTEROL Y SODIO */}
          <h2 id="colesterol">Colesterol y sodio: la advertencia que nadie recuerda</h2>

          <p>
            El camarón tiene fama de villano del colesterol, y no es una fama del todo infundada. Cien gramos cocidos cargan entre 180mg y 190mg de colesterol dietético, más que la misma porción de pollo, carne de res magra o salmón.
          </p>
          <p>
            Lo que esa fama olvida: en las últimas décadas, la ciencia de la nutrición cambió de postura sobre el colesterol dietético. Para la mayoría de las personas sanas, el colesterol que viene de la comida tiene un efecto mucho menor sobre el colesterol en sangre que la grasa saturada y la grasa trans — y el camarón es bajo en ambas.
          </p>
          <p>
            Esto no es luz verde sin límites. Quien ya tiene colesterol alto diagnosticado, sigue un tratamiento o tiene antecedentes familiares de enfermedad cardiovascular debería hablar con su médico antes de comer camarón con frecuencia — la respuesta individual al colesterol dietético varía bastante de una persona a otra.
          </p>
          <p>
            El sodio es la advertencia más práctica del día a día. El camarón natural ya tiene sodio moderado, pero el camarón procesado — empanizado, sazonado, en salmuera — multiplica ese número fácilmente. Quien controla la presión arterial gana más revisando la etiqueta que eliminando el camarón de la lista.
          </p>

          {/* CÓMO COCINAR */}
          <h2 id="como-cocinar">Cómo cocinarlo sin perder los beneficios</h2>

          <p>
            La forma de cocinarlo cambia el plato más que el camarón en sí. Empanizado y frito por inmersión, ese camarón de 99 calorías se convierte en un plato de 250-300 calorías por porción, buena parte de grasa que antes no estaba ahí.
          </p>
          <p>
            A la plancha, a la parrilla o salteado rápido con ajo y <a href="/es/blog/azeite-de-oliva">aceite de oliva</a> conserva el perfil nutricional casi intacto. Un ceviche o unos camarones al ajillo también funcionan bien — el limón y el ajo suman sabor sin sumar mucha caloría.
          </p>
          <p>
            El error más común en la cocina de casa no es el condimento, es el tiempo. El camarón se cocina rápido — 2 a 3 minutos por lado en un sartén caliente ya basta. Si se pasa de eso, la textura queda chiclosa y el agua interna se evapora, llevándose parte del sabor. Un camarón mal cocido por exceso de fuego es más común que uno mal cocido por falta de condimento.
          </p>
          <p>
            Descongelarlo antes de que llegue al sartén también importa. El camarón congelado directo a la olla suelta agua, enfría el aceite y se cocina de forma despareja — por fuera ya se pasó, por dentro sigue crudo.
          </p>

          {/* CUÁNTO COMER */}
          <h2 id="cuanto-comer">Cuánto comer por semana</h2>

          <p>
            Las guías de nutrición que recomiendan mariscos suelen hablar de unas dos porciones por semana, cada una del tamaño de la palma de tu mano, más o menos 100g. El camarón entra en esa cuenta junto con el pescado — no necesita comerse todos los días para hacer la diferencia.
          </p>
          <p>
            Quien tiene gota o ácido úrico alto debe vigilar la porción: el camarón tiene un nivel moderado de purinas, suficiente para importar en quien ya controla eso con su médico. No es motivo para eliminarlo, es motivo para no exagerar la ración.
          </p>
          <p>
            Una persona embarazada puede comer camarón bien cocido sin preocupación — los mariscos pequeños como el camarón acumulan mucho menos mercurio que los pescados grandes como el atún o el pez espada, que sí tienen restricciones más estrictas. El cuidado real está en la cocción completa, no en la especie.
          </p>
          <p>
            Dentro de un <a href="/es/funcionalidades/cardapio-semanal">menú semanal</a>, el camarón entra bien en una o dos comidas — una cena del viernes, un almuerzo de fin de semana — sin volverse la proteína de todos los días. Altérnalo con pollo, huevo y pescado blanco, que cuestan menos y sostienen el resto de la semana.
          </p>

          {/* COMPRAR Y GUARDAR */}
          <div className="h2-img-block">
            <img
              src="https://images.pexels.com/photos/8351649/pexels-photo-8351649.jpeg?auto=compress&cs=tinysrgb&w=760&h=380"
              alt="Puesto de pescadería concurrido con pescados frescos en bandejas y una báscula"
              className="blog-inline-img"
              width="760"
              height="380"
              loading="lazy"
            />
            <p className="blog-img-credit">Foto: Kindel Media / Pexels</p>
          </div>

          <h2 id="comprar-guardar" className="img-above">Cómo comprarlo y guardarlo</h2>

          <p>
            El camarón fresco aparece en pescaderías y mercados, generalmente ya pelado o con cáscara y cabeza, según la especie y el uso que le vayas a dar. El congelado domina el pasillo del supermercado — y no es inferior, solo necesita que revises la etiqueta para saber cuánto sodio ya trae de fábrica.
          </p>
          <p>
            El tamaño tiene su propia nomenclatura: números como 16/20 o 26/30 indican cuántos camarones hacen una libra, no el tipo de camarón. Mientras menor el número, más grande el camarón — y generalmente más caro.
          </p>
          <p>
            El camarón fresco y crudo dura 1-2 días en el refrigerador, como máximo. Si no lo vas a usar en ese plazo, congélalo — bien sellado en el congelador aguanta meses sin perder mucha calidad. Para descongelarlo, lo correcto es pasarlo al refrigerador de un día para otro; el agua fría corriente funciona si tienes prisa, pero nunca lo dejes sobre la mesada a temperatura ambiente.
          </p>
          <p>
            La frescura se nota por el olor: el buen camarón huele a mar, ligeramente salado. Un olor fuerte a amoniaco es señal de que ya se pasó. En la{' '}
            <a href="/es/funcionalidades/despensa">despensa</a> digital, vale la pena anotar la fecha de vencimiento del paquete junto con la fecha de compra — el camarón es de los productos que más se pierde de vista en el fondo del congelador.
          </p>

          {/* FAQ */}
          <h2 id="faq">Preguntas frecuentes sobre el camarón</h2>
          <ul className="faq-list">
            <li className="faq-item">
              <p className="faq-q">¿El camarón tiene colesterol alto?</p>
              <p className="faq-a">
                Sí — entre 180 y 190mg por 100g, más que el pollo o la carne de res magra. Pero la ciencia actual muestra que el colesterol dietético afecta el colesterol en sangre mucho menos que la grasa saturada y trans, de la que el camarón tiene poca. Quien ya tiene colesterol alto diagnosticado debería hablar con su médico sobre la frecuencia.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">¿Cuánto camarón puedo comer por semana?</p>
              <p className="faq-a">
                Las guías generales de mariscos sugieren unas dos porciones por semana, cada una del tamaño de la palma de tu mano. El camarón entra en esa cuenta junto con el pescado — no necesita ser un plato diario.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">¿El camarón engorda?</p>
              <p className="faq-a">
                El camarón solo no — 100g cocido tiene unas 99 calorías y casi cero carbohidratos. Lo que suma calorías es la preparación: empanizado y frito por inmersión puede triplicar la caloría de la porción. A la plancha o salteado, el perfil magro se mantiene.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">¿Una mujer embarazada puede comer camarón?</p>
              <p className="faq-a">
                Sí, siempre que esté bien cocido. El camarón es pequeño y acumula mucho menos mercurio que los pescados grandes como el atún o el pez espada, que sí tienen restricciones durante el embarazo. El cuidado real está en la cocción completa, no en la especie.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">¿Cuál es la diferencia entre camarón, gamba y langostino?</p>
              <p className="faq-a">
                Son nombres que cambian según el país y, a veces, el tamaño: en algunos lugares &quot;langostino&quot; se usa para el más grande y &quot;gamba&quot; para el más pequeño, mientras que &quot;camarón&quot; es el término más usado en México y buena parte de Centroamérica. Nutricionalmente, la diferencia entre ellos es mínima.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">¿Cómo se descongela bien el camarón?</p>
              <p className="faq-a">
                Lo ideal es pasarlo del congelador al refrigerador la noche anterior, dejando que se descongele despacio. Con prisa, el agua fría corriente también funciona. Evita dejarlo sobre la mesada a temperatura ambiente — el camarón se descongela muy rápido y puede pasar el margen seguro de manipulación de alimentos.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">¿El camarón frito pierde sus beneficios?</p>
              <p className="faq-a">
                No pierde lo que ya tenía — la proteína, el selenio y el omega-3 siguen ahí —, pero gana lo que no tenía: grasa y calorías extra de la fritura. Un camarón de 99 calorías puede convertirse en un plato de 250-300 calorías solo por cambiar el método de cocción.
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
                Fundador de Mise. Hace las compras cada semana y todavía se olvida de algún ingrediente.
                Construyó la app para resolver el problema que él mismo tenía en la cocina.
              </p>
            </div>
          </div>

          <div className="blog-cta reveal">
            <h2>Camarón en la cena del viernes. Lista lista antes de salir de casa.</h2>
            <p>
              Con Mise, sabes qué tienes en la <a href="/es/funcionalidades/despensa">despensa</a> antes de ir a la pescadería — y armas tu{' '}
              <a href="/es/funcionalidades/lista-de-compras">lista de compras</a> sin olvidar el limón.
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
