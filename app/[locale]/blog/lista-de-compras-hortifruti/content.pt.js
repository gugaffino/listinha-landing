import RevealObserver from '../../../../components/RevealObserver'
import { BrandIcon } from '../../../../components/Icon'
import SiteNav from '../../../../components/SiteNav'

export const metadata = {
  title: 'Lista de compras hortifruti: guia prático sem desperdício',
  description: 'Lista de compras hortifruti pra organizar frutas, verduras e legumes por categoria, escolher com frescor no mercado e guardar certo quando chegar em casa.',
  alternates: {
    canonical: 'https://www.miseemcasa.com.br/pt/blog/lista-de-compras-hortifruti',
    languages: {
      pt: 'https://www.miseemcasa.com.br/pt/blog/lista-de-compras-hortifruti',
      en: 'https://www.miseemcasa.com.br/en/blog/lista-de-compras-hortifruti',
      es: 'https://www.miseemcasa.com.br/es/blog/lista-de-compras-hortifruti',
      'x-default': 'https://www.miseemcasa.com.br/pt/blog/lista-de-compras-hortifruti',
    },
  },
  openGraph: {
    title: 'Lista de compras hortifruti: guia prático sem desperdício',
    description: 'Lista de compras hortifruti pra organizar frutas, verduras e legumes por categoria, escolher com frescor no mercado e guardar certo quando chegar em casa.',
    type: 'article',
    url: 'https://www.miseemcasa.com.br/pt/blog/lista-de-compras-hortifruti',
    images: [
      {
        url: 'https://images.pexels.com/photos/6658686/pexels-photo-6658686.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630',
        width: 1200,
        height: 630,
        alt: 'Banca de mercado com bananas, romãs e frutas variadas em exposição colorida',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Lista de compras hortifruti: guia prático sem desperdício',
    description: 'Lista de compras hortifruti pra organizar frutas, verduras e legumes por categoria, escolher com frescor no mercado e guardar certo quando chegar em casa.',
    images: ['https://images.pexels.com/photos/6658686/pexels-photo-6658686.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630'],
  },
}

export const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'O que entra na lista de hortifruti?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Hortifruti é a seção de frutas, verduras e legumes frescos — tudo que estraga em dias, não em meses. Entram itens como tomate, cebola, batata, alface, banana e laranja. Não entram enlatados, grãos secos ou congelados, que pertencem à despensa e duram muito mais tempo.',
      },
    },
    {
      '@type': 'Question',
      name: 'Qual a ordem certa pra fazer a lista de hortifruti?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Primeiro olha o que já tem em casa, pra não comprar dobrado. Depois pensa no que vai cozinhar na semana, não no mês inteiro. Por último, separa por grupo — frutas, verduras, legumes — porque isso evita esquecer item e agiliza o giro no corredor do mercado.',
      },
    },
    {
      '@type': 'Question',
      name: 'Quais frutas e verduras não devem ir na geladeira?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Banana, tomate, batata, cebola e alho não vão na geladeira — o frio muda a textura e, no caso da banana e do tomate, trava o amadurecimento de um jeito que não volta atrás. Esses ficam fora, em local fresco e arejado, longe de luz direta.',
      },
    },
    {
      '@type': 'Question',
      name: 'Como saber se uma fruta ou verdura está fresca no mercado?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Usa três sentidos: cheiro, firmeza e cor. Fruta madura tem aroma na casca, não só por dentro. Folha fresca quebra com um estalo seco, não murcha na mão. Cor viva e uniforme é sinal de colheita recente — manchas escuras concentradas num ponto indicam início de apodrecimento.',
      },
    },
    {
      '@type': 'Question',
      name: 'Quanto de hortifruti comprar pra não desperdiçar?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'A regra prática é comprar pra 3-4 dias, não pra semana inteira de uma vez. Hortifruti perde qualidade rápido fora da embalagem industrial. Ir ao mercado duas ou três vezes por semana, em vez de uma vez só, reduz o que sobra e apodrece na gaveta.',
      },
    },
    {
      '@type': 'Question',
      name: 'Posso misturar frutas e verduras na mesma sacola?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Pode no carrinho, mas evita guardar juntas em casa. Maçã, banana e abacate liberam gás etileno e aceleram o amadurecimento do que está ao lado — inclusive de verduras de folha, que murcham mais rápido perto desses alimentos. Separar na despensa e na geladeira rende dias extras de vida útil.',
      },
    },
  ],
}

export const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'Lista de compras hortifruti: guia prático sem desperdício',
  description: 'Lista de compras hortifruti pra organizar frutas, verduras e legumes por categoria, escolher com frescor no mercado e guardar certo quando chegar em casa.',
  image: 'https://images.pexels.com/photos/6658686/pexels-photo-6658686.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630',
  datePublished: '2026-12-11',
  dateModified: '2026-12-11',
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
    '@id': 'https://www.miseemcasa.com.br/pt/blog/lista-de-compras-hortifruti',
  },
}

export const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.miseemcasa.com.br' },
    { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://www.miseemcasa.com.br/pt/blog' },
    { '@type': 'ListItem', position: 3, name: 'Lista de compras hortifruti', item: 'https://www.miseemcasa.com.br/pt/blog/lista-de-compras-hortifruti' },
  ],
}

export default function HortifrutiPt() {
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

      <a href="#main-content" className="skip-link">Pular para o conteúdo</a>

      <SiteNav />

      <main id="main-content" className="blog-page">

        <nav className="breadcrumb" aria-label="Você está aqui">
          <ol className="breadcrumb-nav">
            <li><a href="/">Home</a></li>
            <li aria-hidden="true" className="breadcrumb-sep">/</li>
            <li><a href="/pt/blog">Blog</a></li>
            <li aria-hidden="true" className="breadcrumb-sep">/</li>
            <li className="breadcrumb-current" aria-current="page">Lista de compras hortifruti</li>
          </ol>
        </nav>

        <div className="blog-header reveal">
          <div className="blog-meta">
            <span className="blog-meta-author">Gus</span>
            <span className="blog-meta-sep">·</span>
            <time className="blog-date" dateTime="2026-12-11">11 dez. 2026</time>
            <span className="blog-meta-sep">·</span>
            <span className="blog-read">7 min de leitura</span>
            <span className="blog-meta-sep">·</span>
            <a href="/pt/blog" className="blog-meta-link">Blog</a>
          </div>

          <h1 className="blog-h1">
            Hortifruti: como montar a lista sem esquecer nada e sem desperdiçar
          </h1>
          <p className="blog-desc">
            Você entra no corredor do hortifruti sem lista, sai com três mangas verdes e sem a cebola que ia usar hoje de noite. É a parte da compra que devia ser a mais simples e é a que mais gente erra — porque ninguém escreve &quot;tomate&quot; até estar parado na frente da pilha errada.
          </p>

          <div className="answer-box">
            <p>
              <strong>Lista de compras hortifruti</strong> é a lista separada pra frutas, verduras e legumes — a parte da compra que estraga em dias, não em meses, e por isso pede quantidade certa, não estoque.
              Monta por categoria, olha o que já tem em casa antes de sair, e compra pensando na semana, não no mês inteiro.
            </p>
          </div>

          <img
            src="https://images.pexels.com/photos/6658686/pexels-photo-6658686.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630"
            alt="Banca de mercado com bananas, romãs e frutas variadas em exposição colorida"
            className="blog-hero-img"
            width="1200"
            height="630"
            loading="eager"
          />
          <p className="blog-img-credit">Foto: Outside Chance / Pexels</p>
        </div>

        <article className="prose">

          <nav className="toc" aria-label="Índice do artigo">
            <p className="toc-title">Neste artigo</p>
            <ol className="toc-list">
              <li><a href="#o-que-e">O que entra na lista de hortifruti</a></li>
              <li><a href="#organizar-lista">Como organizar a lista antes de ir ao mercado</a></li>
              <li><a href="#escolher-frescor">Como escolher com frescor no mercado</a></li>
              <li><a href="#quanto-comprar">Quanto comprar sem desperdiçar</a></li>
              <li><a href="#como-guardar">Como guardar quando chegar em casa</a></li>
              <li><a href="#faq">Perguntas frequentes</a></li>
            </ol>
          </nav>

          {/* O QUE É */}
          <h2 id="o-que-e">O que entra na lista de hortifruti</h2>

          <p>
            Hortifruti é o nome que o mercado dá pra seção de frutas, verduras e legumes frescos. A palavra vem de &quot;horticultura&quot; e &quot;fruticultura&quot; — tudo que sai direto da terra ou da árvore, sem passar por lata, pacote ou congelador.
          </p>
          <p>
            A diferença pra despensa é simples: despensa guarda o que dura meses. Hortifruti dura dias. Arroz e feijão esperam na prateleira até você precisar. Alface não espera — ou vira comida essa semana, ou vira lixo.
          </p>
          <p>
            Isso muda como a lista deveria ser feita. Não é uma lista só, com tudo junto e misturado. São três grupos com lógica própria:
          </p>
          <ul className="item-list">
            <li><strong>Frutas</strong> — banana, maçã, laranja, mamão, uva, abacate, limão</li>
            <li><strong>Verduras</strong> — alface, couve, rúcula, espinafre, agrião, cheiro-verde</li>
            <li><strong>Legumes</strong> — tomate, cebola, batata, cenoura, abobrinha, pimentão, berinjela</li>
          </ul>
          <p>
            Separar por grupo na hora de escrever a lista já evita um erro comum: lembrar da fruta da sobremesa e esquecer o legume do almoço de segunda, porque os dois ficaram soltos na mesma linha mental.
          </p>

          {/* ORGANIZAR LISTA */}
          <div className="h2-img-block">
            <img
              src="https://images.pexels.com/photos/37321079/pexels-photo-37321079.jpeg?auto=compress&cs=tinysrgb&w=760&h=380"
              alt="Variedade colorida de vegetais frescos expostos em banca de mercado"
              className="blog-inline-img"
              width="760"
              height="380"
              loading="lazy"
            />
            <p className="blog-img-credit">Foto: Muhamad Guruh Budi Hartono / Pexels</p>
          </div>

          <h2 id="organizar-lista" className="img-above">Como organizar a lista antes de ir ao mercado</h2>

          <p>
            A Embrapa tem uma cartilha sobre compra, armazenamento e consumo de frutas e hortaliças, e o primeiro conselho não é sobre o mercado — é sobre a sua casa. Antes de escrever qualquer coisa, olha o que já tem na fruteira e na gaveta da geladeira.
          </p>
          <p>
            Depois disso, pensa no que vai realmente cozinhar nos próximos dias — não numa semana ideal que nunca acontece. Se a receita de quinta pede pimentão e você não cozinha quinta de verdade, o pimentão vai murchar sem servir pra nada.
          </p>
          <p>
            Terceiro passo: divide por grupo, exatamente como na seção anterior. A própria recomendação da Embrapa é organizar a lista assim pra evitar desperdício, seja na compra presencial, on-line ou por entrega.
          </p>
          <p>
            Isso fica bem mais simples com um plano de refeições da semana já pronto — e a lista de hortifruti sai quase sozinha de dentro do <a href="/pt/funcionalidades/cardapio-semanal">cardápio semanal</a>, em vez de nascer do zero toda vez que você entra no mercado.
          </p>

          {/* ESCOLHER FRESCOR */}
          <h2 id="escolher-frescor">Como escolher com frescor no mercado</h2>

          <p>
            Preço bom não compensa fruta murcha. Três sentidos resolvem a maior parte da escolha: cheiro, firmeza e cor.
          </p>
          <p>
            <strong>Frutas.</strong> Aroma que sai da casca, sem precisar aproximar o nariz, é sinal de ponto certo. Casca opaca ou com cheiro de fermentado é fruta passada. Aperte com cuidado: deve ceder levemente, não amassar.
          </p>
          <p>
            <strong>Verduras de folha.</strong> Folha fresca quebra com um estalo seco quando dobrada. Se murcha na mão sem resistência, já perdeu água e vai durar menos dias em casa do que parece na banca.
          </p>
          <p>
            <strong>Legumes.</strong> Cor uniforme, casca firme e sem manchas escuras concentradas. Tomate com ponto mole num único lugar específico já começou a apodrecer por dentro, mesmo que o resto pareça bom.
          </p>
          <p>
            Dica que ninguém avisa: dá pra pedir pra sentir o peso. Legume mais pesado pro tamanho costuma ter mais água e menos fibra formada — geralmente é mais fresco do que o vizinho mais leve e enrugado.
          </p>

          {/* QUANTO COMPRAR */}
          <h2 id="quanto-comprar">Quanto comprar sem desperdiçar</h2>

          <p>
            O Brasil desperdiça cerca de 46 milhões de toneladas de alimento por ano, segundo a Embrapa — e boa parte desse desperdício começa dentro de casa, com compra sem planejamento de uso. Hortifruti é o grupo mais sensível a isso, porque é o que estraga primeiro.
          </p>
          <p>
            A regra prática: compra pra 3-4 dias, não pra semana inteira de uma vez. Quem vai ao mercado 2-3 vezes por semana — a frequência média do brasileiro, segundo a ABRAS — tende a desperdiçar menos hortifruti do que quem faz uma única compra mensal gigante.
          </p>
          <p>
            Isso parece dar mais trabalho. Na prática, é o contrário: menos sobra na geladeira significa menos tomate mole esquecido atrás do pote de maionese, achado só quando o cheiro denuncia.
          </p>
          <p>
            Pra calibrar quantidade, pensa em porções por refeição, não em quilos redondos. Uma cabeça de alface rende 3-4 porções de salada — se a casa tem duas pessoas, meia alface sobra e murcha antes do fim de semana.
          </p>

          {/* COMO GUARDAR */}
          <div className="h2-img-block">
            <img
              src="https://images.pexels.com/photos/4443442/pexels-photo-4443442.jpeg?auto=compress&cs=tinysrgb&w=760&h=380"
              alt="Variedade de frutas e vegetais frescos organizados dentro da geladeira"
              className="blog-inline-img"
              width="760"
              height="380"
              loading="lazy"
            />
            <p className="blog-img-credit">Foto: Polina Tankilevitch / Pexels</p>
          </div>

          <h2 id="como-guardar" className="img-above">Como guardar quando chegar em casa</h2>

          <p>
            Nem tudo que vem do hortifruti vai pra geladeira. Banana, tomate, batata, cebola e alho ficam melhor fora — em local fresco, arejado e sem luz direta. O frio muda a textura dessas coisas, e no caso da banana e do tomate, trava o amadurecimento sem voltar atrás depois.
          </p>
          <p>
            O resto — folhas, a maioria dos legumes, frutas já maduras — vai pra gaveta certa da geladeira. Quem quiser entender zona por zona, tem um guia completo sobre <a href="/pt/blog/como-organizar-a-despensa">como organizar a despensa</a> e a geladeira junto.
          </p>
          <p>
            Um detalhe que explica metade dos murchos prematuros: maçã, banana e abacate liberam gás etileno e aceleram o amadurecimento de tudo que está perto. Uma alface do lado de um abacate maduro murcha em metade do tempo. Separar esses alimentos na gaveta rende dias extras de vida útil pra quase tudo.
          </p>
          <p>
            Com a <a href="/pt/funcionalidades/despensa">despensa</a> em dia, fica fácil ver o que falta antes de sair de casa — e a próxima <a href="/pt/funcionalidades/lista-de-compras">lista de compras</a> do hortifruti já nasce sabendo o que realmente precisa entrar.
          </p>

          {/* FAQ */}
          <h2 id="faq">Perguntas frequentes sobre lista de compras hortifruti</h2>
          <ul className="faq-list">
            <li className="faq-item">
              <p className="faq-q">O que entra na lista de hortifruti?</p>
              <p className="faq-a">
                Frutas, verduras e legumes frescos — o que estraga em dias, não em meses. Tomate, cebola, batata, alface, banana e laranja entram. Enlatados, grãos secos e congelados ficam na despensa, não no hortifruti.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Qual a ordem certa pra fazer a lista de hortifruti?</p>
              <p className="faq-a">
                Primeiro olha o que já tem em casa. Depois pensa no que vai cozinhar nos próximos dias, não no mês inteiro. Por último, separa por grupo — frutas, verduras, legumes — pra não esquecer item e agilizar o corredor do mercado.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Quais frutas e verduras não devem ir na geladeira?</p>
              <p className="faq-a">
                Banana, tomate, batata, cebola e alho ficam fora. O frio muda a textura e, no caso da banana e do tomate, trava o amadurecimento de um jeito que não volta atrás. Deixa em local fresco e arejado, sem luz direta.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Como saber se uma fruta ou verdura está fresca no mercado?</p>
              <p className="faq-a">
                Cheiro, firmeza e cor resolvem a maior parte. Fruta madura tem aroma na casca. Folha fresca quebra com estalo seco. Cor viva e uniforme indica colheita recente — mancha escura concentrada é sinal de início de apodrecimento.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Quanto de hortifruti comprar pra não desperdiçar?</p>
              <p className="faq-a">
                Compra pra 3-4 dias, não pra semana inteira de uma vez. Ir ao mercado duas ou três vezes por semana, em vez de fazer uma compra mensal gigante, reduz o que sobra e apodrece esquecido na gaveta.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Posso misturar frutas e verduras na mesma sacola?</p>
              <p className="faq-a">
                No carrinho pode. Em casa, evita guardar juntas. Maçã, banana e abacate liberam etileno e aceleram o amadurecimento do que está ao lado — inclusive folhas, que murcham mais rápido perto desses alimentos.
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
                Fundador do Mise. Faz mercado toda semana e ainda esquece ingrediente às vezes.
                Construiu o app pra resolver a dor que ele mesmo tinha na cozinha.
              </p>
            </div>
          </div>

          <div className="blog-cta reveal">
            <h2>Hortifruti sem lembrar de cabeça. Lista pronta antes de sair.</h2>
            <p>
              Com o Mise, você vê o que falta na <a href="/pt/funcionalidades/despensa">despensa</a> antes de ir ao mercado — e a{' '}
              <a href="/pt/funcionalidades/lista-de-compras">lista de compras</a> do hortifruti sai organizada por categoria, sem esquecer nada.
            </p>
            <div className="actions">
              <a
                href="https://listinha-puce.vercel.app"
                className="btn btn-primary btn-lg"
                target="_blank"
                rel="noopener"
              >
                Comece grátis
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M13 5l7 7-7 7" />
                </svg>
              </a>
            </div>
          </div>

          <a href="#top" className="back-to-top" aria-label="Voltar ao topo">Voltar ao topo ↑</a>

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
          <p className="footer-copy">© 2026 Mise. Feito com cuidado no Brasil.</p>
          <a href="/pt/blog" className="footer-link">Blog</a>
          <a href="/pt/funcionalidades" className="footer-link">Funcionalidades</a>
        </div>
      </footer>
    </>
  )
}
