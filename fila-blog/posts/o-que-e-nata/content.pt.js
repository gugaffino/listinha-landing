import RevealObserver from '../../../../components/RevealObserver'
import { BrandIcon } from '../../../../components/Icon'
import SiteNav from '../../../../components/SiteNav'

export const metadata = {
  title: 'O que é nata: diferença do creme de leite e como usar',
  description: 'Nata é o laticínio mais gordo da geladeira, com mais de 45% de gordura. Veja a diferença do creme de leite, como fazer nata em casa e usar em receitas.',
  alternates: {
    canonical: 'https://www.miseemcasa.com.br/pt/blog/o-que-e-nata',
    languages: {
      pt: 'https://www.miseemcasa.com.br/pt/blog/o-que-e-nata',
      en: 'https://www.miseemcasa.com.br/en/blog/o-que-e-nata',
      es: 'https://www.miseemcasa.com.br/es/blog/o-que-e-nata',
      'x-default': 'https://www.miseemcasa.com.br/pt/blog/o-que-e-nata',
    },
  },
  openGraph: {
    title: 'O que é nata: diferença do creme de leite e como usar',
    description: 'Nata é o laticínio mais gordo da geladeira, com mais de 45% de gordura. Veja a diferença do creme de leite, como fazer nata em casa e usar em receitas.',
    type: 'article',
    url: 'https://www.miseemcasa.com.br/pt/blog/o-que-e-nata',
    images: [
      {
        url: 'https://images.pexels.com/photos/37377279/pexels-photo-37377279.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630',
        width: 1200,
        height: 630,
        alt: 'Mesa de madeira com pão, queijo, leite e ovos — ingredientes de laticínios usados na cozinha',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'O que é nata: diferença do creme de leite e como usar',
    description: 'Nata é o laticínio mais gordo da geladeira, com mais de 45% de gordura. Veja a diferença do creme de leite, como fazer nata em casa e usar em receitas.',
    images: ['https://images.pexels.com/photos/37377279/pexels-photo-37377279.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630'],
  },
}

export const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Nata é a mesma coisa que creme de leite fresco?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Quase, mas não exatamente. Os dois são pasteurizados e não levam amido, mas a nata tem mais gordura — pelo menos 45%, contra cerca de 35% do creme de leite fresco. Na prática, os dois batem chantilly e vão bem em molhos. A nata rende um chantilly mais firme por ter mais gordura.',
      },
    },
    {
      '@type': 'Question',
      name: 'Posso substituir nata por creme de leite de caixinha numa receita?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Depende da receita. Para chantilly e manteiga, não — o creme de leite de caixinha tem pouca gordura (17-25%) e costuma levar espessantes, então não bate em picos firmes. Para molhos cremosos e sopas que não exigem bater, funciona como substituto mais barato, mas talha com mais facilidade perto de ácido ou fervura forte.',
      },
    },
    {
      '@type': 'Question',
      name: 'Nata e natas são a mesma coisa?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Nem sempre. Em Portugal, "natas" é o nome do creme de leite em geral. Natas para bater (cerca de 35% de gordura) equivalem ao creme de leite fresco; natas culinárias costumam ser mais leves, próximas do creme de leite de caixinha. Confira o teor de gordura no rótulo.',
      },
    },
    {
      '@type': 'Question',
      name: 'Como fazer nata em casa?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Precisa de leite pasteurizado e não homogeneizado (confira o rótulo). Não use leite cru: há risco de contaminação, e a venda pra consumo direto é proibida no Brasil. Deixe descansar na geladeira, sem agitar, por 24-48 horas em um pote de boca larga. A gordura sobe e forma uma camada espessa na superfície, que você recolhe com uma colher. Leite de caixinha longa vida não funciona: ele já é homogeneizado e não separa.',
      },
    },
    {
      '@type': 'Question',
      name: 'Nata faz chantilly sem gelatina ou estabilizante?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Sim, e é esse o ponto forte dela. O teor alto de gordura da nata segura a estrutura das bolhas de ar sozinho, sem precisar de gelatina incolor ou estabilizante industrial. O segredo é bater bem gelada — nata, tigela e batedores — e parar no ponto de picos firmes, antes de virar manteiga.',
      },
    },
    {
      '@type': 'Question',
      name: 'Nata pode ser congelada?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Não é recomendado. O congelamento separa a gordura da parte aquosa, e ao descongelar a nata volta com textura granulada, parecida com manteiga derretida misturada em água. Ainda funciona em molhos bem cozidos, mas não bate chantilly nem rende creme liso. O ideal é comprar a quantidade que vai usar em poucos dias.',
      },
    },
  ],
}

export const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'O que é nata: diferença do creme de leite e como usar',
  description: 'Nata é o laticínio mais gordo da geladeira, com mais de 45% de gordura. Veja a diferença do creme de leite, como fazer nata em casa e usar em receitas.',
  image: 'https://images.pexels.com/photos/37377279/pexels-photo-37377279.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630',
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
    '@id': 'https://www.miseemcasa.com.br/pt/blog/o-que-e-nata',
  },
}

export const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.miseemcasa.com.br' },
    { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://www.miseemcasa.com.br/pt/blog' },
    { '@type': 'ListItem', position: 3, name: 'O que é nata', item: 'https://www.miseemcasa.com.br/pt/blog/o-que-e-nata' },
  ],
}

export default function NataPt() {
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
            <li className="breadcrumb-current" aria-current="page">O que é nata</li>
          </ol>
        </nav>

        <div className="blog-header reveal">
          <div className="blog-meta">
            <span className="blog-meta-author">Gus</span>
            <span className="blog-meta-sep">·</span>
            <time className="blog-date" dateTime="__DATE_ISO__">__DATE_PT__</time>
            <span className="blog-meta-sep">·</span>
            <span className="blog-read">7 min de leitura</span>
            <span className="blog-meta-sep">·</span>
            <a href="/pt/blog" className="blog-meta-link">Blog</a>
          </div>

          <h1 className="blog-h1">
            Nata: a gordura do leite que vira chantilly sem enrolação
          </h1>
          <p className="blog-desc">
            Camada espessa que se forma no leite e some rápido da geladeira depois de aberta. Todo mundo já confundiu nata com creme de leite de caixinha numa receita e viu o molho talhar na hora errada. Aqui vai a diferença real entre os três, como fazer nata em casa e quando cada um entra na panela.
          </p>

          <div className="answer-box">
            <p>
              <strong>Nata</strong> é um laticínio rico em gordura — no mínimo 45% — retirado da camada que sobe à superfície do leite não homogeneizado, hoje obtida por centrifugação industrial.
              É mais gorda que o <strong>creme de leite fresco</strong> (por volta de 35%) e muito mais que o <strong>creme de leite de caixinha</strong> (17-25%, geralmente com espessantes).
              Por isso bate chantilly firme sem gelatina, mas não pode fervilhar sem cuidado.
            </p>
          </div>

          <img
            src="https://images.pexels.com/photos/37377279/pexels-photo-37377279.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630"
            alt="Mesa de madeira com pão, queijo, leite e ovos — ingredientes de laticínios usados na cozinha"
            className="blog-hero-img"
            width="1200"
            height="630"
            loading="eager"
          />
          <p className="blog-img-credit">Foto: Matvei / Pexels</p>
        </div>

        <article className="prose">

          <nav className="toc" aria-label="Índice do artigo">
            <p className="toc-title">Neste artigo</p>
            <ol className="toc-list">
              <li><a href="#o-que-e">O que é nata</a></li>
              <li><a href="#diferenca">Nata, creme de leite fresco ou de caixinha: a diferença</a></li>
              <li><a href="#fazer-em-casa">Como fazer nata em casa</a></li>
              <li><a href="#como-usar">Como usar nata na cozinha</a></li>
              <li><a href="#comprar-guardar">Como comprar e guardar</a></li>
              <li><a href="#faq">Perguntas frequentes</a></li>
            </ol>
          </nav>

          {/* O QUE É */}
          <h2 id="o-que-e">O que é nata</h2>

          <p>
            Nata é a camada de gordura que se separa do leite não homogeneizado quando ele descansa sem ser agitado. No leite não homogeneizado, os glóbulos de gordura são mais leves que o restante do líquido e sobem naturalmente para a superfície. Na indústria, o processo é acelerado por centrifugação — mas o princípio físico é o mesmo.
          </p>
          <p>
            A norma brasileira (Instrução Normativa 23/2012 do Ministério da Agricultura) descreve a nata como produto lácteo relativamente rico em gordura, em forma de emulsão de gordura em água. Na prática, isso significa um creme espesso, de cor branca a amarelo-clara, com pelo menos 45% de gordura. Depois de separada, ela é pasteurizada para durar mais na geladeira.
          </p>
          <p>
            Quem já guardou leite não homogeneizado conhece a cena: a camada grossa que fica em cima do pote na geladeira é justamente a nata, e colher ela antes de agitar o resto já é ritual de família em muita casa.
          </p>
          <p>
            No mercado brasileiro, aparece sob rótulos como "nata fresca" ou "nata para bater", vendida em potes pequenos na seção refrigerada de laticínios — perto do creme de leite fresco e dos iogurtes, nunca na prateleira de produtos longa vida.
          </p>

          {/* DIFERENÇA */}
          <h2 id="diferenca">Nata, creme de leite fresco ou de caixinha: a diferença</h2>

          <p>
            Os três aparecem embaralhados em receita de internet, e a confusão custa prato talhado. A diferença real está no teor de gordura e na forma de conservação — não é só nome.
          </p>
          <ul className="item-list">
            <li><strong>Creme de leite de caixinha</strong> — longa vida (UHT), 17-25% de gordura, geralmente com espessantes. Não aguenta fervura forte e talha fácil perto de ingrediente ácido, como tomate.</li>
            <li><strong>Creme de leite fresco</strong> — pasteurizado, por volta de 35% de gordura, sem amido. Mais nobre, usado em molhos finos e sobremesas que pedem textura lisa.</li>
            <li><strong>Nata</strong> — pasteurizada, acima de 45% de gordura, a mais encorpada dos três. Ideal para chantilly e manteiga caseira, porque a gordura alta sustenta a estrutura sozinha.</li>
          </ul>
          <p>
            Na prática de cozinha: para brigadeiro branco, pavê e estrogonofe, o creme de leite de caixinha resolve e sai mais barato. Para chantilly, molho de alta cremosidade e manteiga caseira, nata ou creme de leite fresco entregam resultado melhor — a nata ainda leva vantagem em firmeza por ter mais gordura. É o mesmo tipo de cuidado que vale pra outro laticínio versátil, o <a href="/pt/blog/o-que-e-cream-cheese">cream cheese</a>: o nome parece simples, mas confundir a versão errada muda o resultado do prato.
          </p>

          {/* COMO FAZER EM CASA */}
          <h2 id="fazer-em-casa">Como fazer nata em casa</h2>

          <p>
            Fazer nata em casa pede um ingrediente específico: leite pasteurizado e não homogeneizado (confira o rótulo). Não use leite cru, que pode carregar bactérias e não pode ser vendido pra consumo direto no Brasil. Leite de caixinha longa vida não serve — ele já passou por homogeneização industrial, que quebra os glóbulos de gordura e impede a separação.
          </p>
          <p>
            Com o leite certo, o processo é simples: coloque num pote de boca larga e deixe na geladeira, sem agitar, por 24 a 48 horas. A gordura sobe e forma uma camada espessa na superfície, que você recolhe com uma colher e guarda em pote fechado. Parece feitiçaria na primeira vez, mas é só física — gordura é mais leve que o líquido por baixo.
          </p>
          <p>
            O rendimento é baixo: um litro desse leite costuma dar algumas colheres de nata, não um pote cheio. Por isso, quem faz regularmente costuma comprar esse leite em quantidade maior, só para esse fim.
          </p>

          {/* COMO USAR */}
          <div className="h2-img-block">
            <img
              src="https://images.pexels.com/photos/36731470/pexels-photo-36731470.jpeg?auto=compress&cs=tinysrgb&w=760&h=380"
              alt="Mãe e filha preparando massa de confeitaria em cozinha doméstica — uso de laticínios em receitas caseiras"
              className="blog-inline-img"
              width="760"
              height="380"
              loading="lazy"
            />
            <p className="blog-img-credit">Foto: Vitaly Gariev / Pexels</p>
          </div>

          <h2 id="como-usar" className="img-above">Como usar nata na cozinha</h2>

          <p>
            Nata entra em receita onde o resultado depende de gordura e estrutura, não em qualquer prato que peça "um creme".
          </p>
          <p>
            <strong>Chantilly.</strong> Bata nata bem gelada — ela, a tigela e os batedores — até formar picos firmes. O teor alto de gordura sustenta a estrutura sozinho, sem gelatina incolor nem estabilizante. Pare no ponto certo: bater demais vira manteiga.
          </p>
          <p>
            <strong>Molhos cremosos.</strong> Massas, risotos e carnes ao molho branco ganham corpo com nata adicionada no final, em fogo baixo, para não talhar. Funciona melhor adicionada no final, não fervida junto com o resto.
          </p>
          <p>
            <strong>Sopas.</strong> Um fio de nata na hora de servir deixa a sopa mais aveludada sem precisar de farinha para engrossar.
          </p>
          <p>
            <strong>Sobremesas.</strong> Pavê, mousse e tortas geladas usam nata batida como base ou cobertura. É o mesmo princípio do chantilly, aplicado em receita mais elaborada.
          </p>
          <p>
            <strong>Café com nata.</strong> Em algumas regiões do Brasil, nata no café coado é hábito antigo — mais comum perto de fazenda de leite do que em apartamento de cidade grande, mas ainda vivo.
          </p>
          <p>
            Como ela não dura tanto quanto o creme de caixinha, incluir um prato com nata no <a href="/pt/funcionalidades/cardapio-semanal">cardápio semanal</a> pede planejamento: ela entra na lista de compras perto do dia em que vai ser usada, não no início da semana.
          </p>

          {/* COMPRAR E GUARDAR */}
          <div className="h2-img-block">
            <img
              src="https://images.pexels.com/photos/7451957/pexels-photo-7451957.jpeg?auto=compress&cs=tinysrgb&w=760&h=380"
              alt="Prateleira de laticínios com embalagens de leite em supermercado"
              className="blog-inline-img"
              width="760"
              height="380"
              loading="lazy"
            />
            <p className="blog-img-credit">Foto: Nothing Ahead / Pexels</p>
          </div>

          <h2 id="comprar-guardar" className="img-above">Como comprar e guardar</h2>

          <p>
            Nata fica na seção refrigerada de laticínios do mercado, ao lado do creme de leite fresco e dos iogurtes — nunca na prateleira de produto longa vida. Costuma vir em potes de 200-250g, com preço aproximado de R$ 8-16, variando por marca e região.
          </p>
          <p>
            Depois de aberta, consuma em até 3-5 dias, bem fechada na geladeira. Não congele: o congelamento separa a gordura da parte aquosa, e ao descongelar a textura fica granulada, parecida com manteiga derretida misturada em água. Ainda serve em molho bem cozido, mas não bate chantilly nem rende creme liso.
          </p>
          <p>
            Diferente de tempero seco, nata não é item de <a href="/pt/funcionalidades/despensa">despensa</a> — é item de geladeira com prazo curto, e precisa entrar na lista de compras pensando em quando vai ser usada, não em estoque de mês.
          </p>
          <p>
            Compra errada de creme de leite já estragou mais estrogonofe do que falta de talento na cozinha. Essa, pelo menos, tem solução: saber qual pote pegar antes de sair de casa.
          </p>

          {/* FAQ */}
          <h2 id="faq">Perguntas frequentes sobre nata</h2>
          <ul className="faq-list">
            <li className="faq-item">
              <p className="faq-q">Nata é a mesma coisa que creme de leite fresco?</p>
              <p className="faq-a">
                Quase. Os dois são pasteurizados e sem amido, mas a nata tem mais gordura — pelo menos 45%, contra cerca de 35% do creme de leite fresco. Os dois batem chantilly e vão bem em molhos; a nata rende um chantilly mais firme por ter mais gordura.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Posso substituir nata por creme de leite de caixinha numa receita?</p>
              <p className="faq-a">
                Depende da receita. Para chantilly e manteiga, não — o de caixinha tem pouca gordura e costuma levar espessantes, não bate em picos firmes. Para molho e sopa que não exigem bater, funciona como substituto mais barato, mas talha com mais facilidade perto de ácido ou fervura forte.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Nata e natas são a mesma coisa?</p>
              <p className="faq-a">
                Nem sempre. Em Portugal, "natas" é o nome do creme de leite em geral. Natas para bater (cerca de 35% de gordura) equivalem ao creme de leite fresco; natas culinárias costumam ser mais leves, próximas do creme de leite de caixinha. Confira o teor de gordura no rótulo.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Como fazer nata em casa?</p>
              <p className="faq-a">
                Precisa de leite pasteurizado e não homogeneizado (confira o rótulo). Não use leite cru. Deixe na geladeira, sem agitar, por 24-48 horas num pote de boca larga. A gordura sobe e forma uma camada espessa, que você recolhe com colher. Leite de caixinha longa vida não funciona.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Nata faz chantilly sem gelatina ou estabilizante?</p>
              <p className="faq-a">
                Sim, esse é o ponto forte dela. O teor alto de gordura segura a estrutura das bolhas de ar sozinho. O segredo é bater tudo bem gelado — nata, tigela e batedores — e parar no ponto de picos firmes, antes de virar manteiga.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Nata pode ser congelada?</p>
              <p className="faq-a">
                Não é recomendado. O congelamento separa a gordura da parte aquosa, e a textura volta granulada ao descongelar. Ainda funciona em molho bem cozido, mas não bate chantilly nem rende creme liso. O ideal é comprar só a quantidade que vai usar em poucos dias.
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
            <h2>Nata na geladeira. Validade controlada. Lista certa.</h2>
            <p>
              Com o Mise, você sabe o que tem na <a href="/pt/funcionalidades/despensa">despensa</a> antes de ir ao mercado — e monta a{' '}
              <a href="/pt/funcionalidades/lista-de-compras">lista de compras</a> sem comprar nata que vai vencer antes da hora.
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
