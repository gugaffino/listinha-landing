import RevealObserver from '../../../../components/RevealObserver'
import { BrandIcon } from '../../../../components/Icon'
import SiteNav from '../../../../components/SiteNav'

export const metadata = {
  title: 'Lista de compras para bebê: o que comprar primeiro',
  description: 'Lista de compras para bebê completa por categoria: quarto, higiene, roupa e alimentação. O que comprar primeiro, quanto custa e como organizar antes do parto.',
  alternates: {
    canonical: 'https://www.miseemcasa.com.br/pt/blog/lista-de-compras-para-bebe',
    languages: {
      pt: 'https://www.miseemcasa.com.br/pt/blog/lista-de-compras-para-bebe',
      en: 'https://www.miseemcasa.com.br/en/blog/lista-de-compras-para-bebe',
      es: 'https://www.miseemcasa.com.br/es/blog/lista-de-compras-para-bebe',
      'x-default': 'https://www.miseemcasa.com.br/pt/blog/lista-de-compras-para-bebe',
    },
  },
  openGraph: {
    title: 'Lista de compras para bebê: o que comprar primeiro',
    description: 'Lista de compras para bebê completa por categoria: quarto, higiene, roupa e alimentação. O que comprar primeiro, quanto custa e como organizar antes do parto.',
    type: 'article',
    url: 'https://www.miseemcasa.com.br/pt/blog/lista-de-compras-para-bebe',
    images: [
      {
        url: 'https://images.pexels.com/photos/5427305/pexels-photo-5427305.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630',
        width: 1200,
        height: 630,
        alt: 'Mulher grávida cortando vegetais na cozinha enquanto o marido cozinha ao fundo',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Lista de compras para bebê: o que comprar primeiro',
    description: 'Lista de compras para bebê completa por categoria: quarto, higiene, roupa e alimentação. O que comprar primeiro, quanto custa e como organizar antes do parto.',
    images: ['https://images.pexels.com/photos/5427305/pexels-photo-5427305.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630'],
  },
}

export const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Quanto custa o enxoval de um bebê recém-nascido?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Varia muito conforme a marca e o que já tem em casa, mas um enxoval básico funcional — berço, carrinho, bebê-conforto, roupas pros primeiros três meses, fraldas e itens de higiene — costuma ficar entre R$ 2.500 e R$ 6.000. Itens usados ou de bazar de bebê podem cortar bastante esse valor, especialmente móveis e roupa.',
      },
    },
    {
      '@type': 'Question',
      name: 'O que comprar primeiro para o bebê?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Compre primeiro o que tem prazo de entrega e montagem longos: berço, carrinho e bebê-conforto. Esses três costumam levar semanas entre encomenda, entrega e montagem. Roupa, fralda e item de higiene dá pra comprar nas últimas semanas, porque giram rápido e não têm prazo de espera.',
      },
    },
    {
      '@type': 'Question',
      name: 'Preciso comprar tudo novo ou posso usar itens usados?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Carrinho, roupa e berço podem ser usados, desde que em bom estado, sem peça faltando ou quebrada. No berço, confira se atende às normas atuais de segurança. Bebê-conforto e cadeirinha de carro são exceção: compre novos, porque o plástico perde resistência com o tempo e você não sabe se a peça usada já sofreu algum impacto.',
      },
    },
    {
      '@type': 'Question',
      name: 'Quantas roupas de bebê preciso comprar?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Pra recém-nascido, 6-8 body de manga curta, 4-6 macacão, 4-6 calça ou short e 2-3 casaquinho já cobrem os primeiros dois meses — bebê troca de roupa várias vezes por dia e suja rápido. Comprar pouco no tamanho RN é de propósito: a maioria passa pro próximo tamanho em 4-6 semanas.',
      },
    },
    {
      '@type': 'Question',
      name: 'O que levar na mala da maternidade?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Pro bebê: body, macacão, fralda, toalha, manta e saída de maternidade. Pra mãe: calcinha pós-parto, absorvente específico, camisola de amamentação e produto de higiene pessoal. Documentos e exames do pré-natal entram separados, numa pasta à mão. Monte a mala com 30-35 semanas — ela não espera o trabalho de parto decidir avisar.',
      },
    },
    {
      '@type': 'Question',
      name: 'Dá pra economizar no enxoval sem faltar o essencial?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Dá, e a maior economia vem de comprar por fase em vez de comprar tudo de uma vez. Roupa de bebê dura pouco tempo no corpo — compre o essencial pro primeiro mês e vá completando. Peça chá de bebê focado em itens específicos, não em dinheiro solto. E pesquise bazar de enxoval usado antes de comprar carrinho e berço novos.',
      },
    },
    {
      '@type': 'Question',
      name: 'Quando devo montar a lista de compras do bebê?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'A partir do quinto mês de gestação já dá pra começar, priorizando os itens com prazo de entrega mais longo. Isso deixa o terceiro trimestre livre pra ajustar detalhes e organizar a mala da maternidade, em vez de correr atrás de berço de última hora.',
      },
    },
  ],
}

export const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'Lista de compras para bebê: o que comprar primeiro',
  description: 'Lista de compras para bebê completa por categoria: quarto, higiene, roupa e alimentação. O que comprar primeiro, quanto custa e como organizar antes do parto.',
  image: 'https://images.pexels.com/photos/5427305/pexels-photo-5427305.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630',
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
    '@id': 'https://www.miseemcasa.com.br/pt/blog/lista-de-compras-para-bebe',
  },
}

export const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.miseemcasa.com.br' },
    { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://www.miseemcasa.com.br/pt/blog' },
    { '@type': 'ListItem', position: 3, name: 'Lista de compras para bebê', item: 'https://www.miseemcasa.com.br/pt/blog/lista-de-compras-para-bebe' },
  ],
}

export default function ListaDeComprasParaBebePt() {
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
            <li className="breadcrumb-current" aria-current="page">Lista de compras para bebê</li>
          </ol>
        </nav>

        <div className="blog-header reveal">
          <div className="blog-meta">
            <span className="blog-meta-author">Gus</span>
            <span className="blog-meta-sep">·</span>
            <time className="blog-date" dateTime="__DATE_ISO__">__DATE_PT__</time>
            <span className="blog-meta-sep">·</span>
            <span className="blog-read">8 min de leitura</span>
            <span className="blog-meta-sep">·</span>
            <a href="/pt/blog" className="blog-meta-link">Blog</a>
          </div>

          <h1 className="blog-h1">
            Bebê chegando: a lista de compras completa pra não esquecer nada
          </h1>
          <p className="blog-desc">
            Todo mundo avisa que "a vida muda" e esquece de dizer o que comprar primeiro. Berço tem prazo de entrega de semanas, fralda não. Carrinho precisa de escolha calma, mamadeira não. Aqui está a lista organizada por categoria, com o que priorizar e quanto custa de verdade.
          </p>

          <div className="answer-box">
            <p>
              Uma <strong>lista de compras para bebê</strong> completa cobre cinco frentes: quarto, higiene, roupa, alimentação e saúde/segurança.
              Os itens com prazo de entrega longo — berço, carrinho, bebê-conforto — entram na lista primeiro, ainda no segundo trimestre.
              O resto (fralda, roupa, item de higiene) dá pra comprar com calma nas últimas semanas, porque não tem fila nem montagem.
            </p>
          </div>

          <img
            src="https://images.pexels.com/photos/5427305/pexels-photo-5427305.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630"
            alt="Mulher grávida cortando vegetais na cozinha enquanto o marido cozinha ao fundo"
            className="blog-hero-img"
            width="1200"
            height="630"
            loading="eager"
          />
          <p className="blog-img-credit">Foto: Amina Filkins / Pexels</p>
        </div>

        <article className="prose">

          <nav className="toc" aria-label="Índice do artigo">
            <p className="toc-title">Neste artigo</p>
            <ol className="toc-list">
              <li><a href="#por-onde-comecar">Por onde começar a lista</a></li>
              <li><a href="#enxoval-categoria">O enxoval por categoria</a></li>
              <li><a href="#comprar-primeiro">O que comprar primeiro</a></li>
              <li><a href="#quanto-custa">Quanto custa o enxoval</a></li>
              <li><a href="#mala-maternidade">Mala da maternidade</a></li>
              <li><a href="#cozinhar-antes">Cozinhar antes do bebê chegar</a></li>
              <li><a href="#faq">Perguntas frequentes</a></li>
            </ol>
          </nav>

          {/* POR ONDE COMEÇAR */}
          <h2 id="por-onde-comecar">Por onde começar a lista</h2>

          <p>
            A dificuldade não é saber que precisa comprar coisa pro bebê. É saber a ordem certa. Quem começa pela parte divertida — roupinha, decoração de quarto — descobre faltando dois meses pro parto que o berço escolhido demora seis semanas pra chegar.
          </p>
          <p>
            Separar a lista por categoria evita duas armadilhas comuns: comprar roupa demais no tamanho recém-nascido (que serve por semanas, não meses) e deixar item com prazo longo pra última hora. Cada categoria tem uma lógica de tempo diferente, e a lista precisa respeitar isso.
          </p>
          <p>
            A partir do quinto mês de gestação já dá pra começar, priorizando o que tem fila de entrega. O terceiro trimestre fica livre pra ajustar detalhes, não pra correr atrás de carrinho de última hora.
          </p>

          {/* ENXOVAL POR CATEGORIA */}
          <div className="h2-img-block">
            <img
              src="https://images.pexels.com/photos/5191391/pexels-photo-5191391.jpeg?auto=compress&cs=tinysrgb&w=760&h=380"
              alt="Mãos escrevendo uma lista de compras em um caderno sobre a bancada da cozinha"
              className="blog-inline-img"
              width="760"
              height="380"
              loading="lazy"
            />
            <p className="blog-img-credit">Foto: cottonbro studio / Pexels</p>
          </div>

          <h2 id="enxoval-categoria" className="img-above">O enxoval por categoria</h2>

          <p>
            <strong>Quarto e mobiliário.</strong> Base pra montar o espaço do bebê, mesmo que seja um canto do quarto dos pais.
          </p>
          <ul className="item-list">
            <li><strong>Berço</strong> com selo do Inmetro e colchão firme, do tamanho do berço</li>
              <li><strong>Sono seguro:</strong> bebê dorme de barriga pra cima, sem travesseiro, protetor de berço, cobertor solto ou bicho de pelúcia</li>
            <li><strong>Trocador</strong> ou cômoda com tampo de trocar fralda</li>
            <li><strong>Luminária</strong> de luz baixa pra troca noturna</li>
            <li><strong>Babá eletrônica</strong> com áudio ou vídeo</li>
            <li><strong>Lixeira</strong> com tampa pra fralda usada</li>
          </ul>

          <p>
            <strong>Higiene.</strong> Itens de giro rápido — compra nas últimas semanas, sem medo de faltar.
          </p>
          <ul className="item-list">
            <li><strong>Fralda</strong> tamanho RN e P (confirma o peso estimado com o pediatra)</li>
            <li><strong>Lenço umedecido</strong> sem perfume</li>
            <li><strong>Sabonete</strong> e <strong>shampoo</strong> neutros pra recém-nascido</li>
            <li><strong>Pomada</strong> pra assadura</li>
            <li><strong>Banheira</strong> e toalha com capuz</li>
            <li><strong>Escova</strong> de cabelo macia</li>
          </ul>

          <p>
            <strong>Roupa.</strong> Compra pouco no tamanho RN — a maioria dos bebês passa pro próximo tamanho em 4-6 semanas.
          </p>
          <ul className="item-list">
            <li><strong>Body</strong> de manga curta e manga longa (6-8 de cada)</li>
            <li><strong>Macacão</strong> de dormir (4-6)</li>
            <li><strong>Calça ou short</strong> (4-6)</li>
            <li><strong>Casaquinho</strong> ou manta leve (2-3)</li>
            <li><strong>Meia</strong> e luva de recém-nascido</li>
            <li><strong>Saída de maternidade</strong></li>
          </ul>

          <p>
            <strong>Alimentação.</strong> Independente da escolha entre amamentação e fórmula, alguns itens entram pra todo mundo.
          </p>
          <ul className="item-list">
            <li><strong>Copinho ou colher dosadora</strong> pra leite ordenhado (quem amamenta não precisa de mamadeira, e bebê em aleitamento exclusivo não toma água)</li>
            <li><strong>Escova</strong> de limpeza, se for usar mamadeira</li>
            <li><strong>Babador</strong> e paninho de boca</li>
            <li><strong>Fórmula infantil</strong>, se for o caso — confirma com o pediatra antes de estocar</li>
          </ul>

          <p>
            <strong>Saúde e segurança.</strong> Itens que não aparecem na foto bonita do chá de bebê, mas resolvem o dia a dia.
          </p>
          <ul className="item-list">
            <li><strong>Termômetro digital</strong></li>
            <li><strong>Aspirador nasal</strong> infantil</li>
            <li><strong>Tesourinha</strong> de unha de bebê</li>
            <li><strong>Protetor de tomada</strong> e tela de proteção</li>
          </ul>

          {/* COMPRAR PRIMEIRO */}
          <h2 id="comprar-primeiro">O que comprar primeiro</h2>

          <p>
            Berço, carrinho e bebê-conforto têm um problema em comum: prazo. Entre escolher, encomendar, entregar e montar, cada um desses três pode levar de duas a seis semanas — às vezes mais, dependendo da marca e da loja. Deixar pra última hora significa decidir com pressa ou pagar frete expresso.
          </p>
          <p>
            Esses três entram na lista logo no quinto ou sexto mês de gestação. O resto — fralda, roupa, item de higiene — tem giro rápido e não exige antecedência. Comprar fralda com três meses de antecedência só ocupa espaço de armário e ainda corre risco de o bebê nascer num peso diferente do esperado.
          </p>
          <p>
            Uma forma simples de organizar: separa a lista em "compra com prazo" e "compra de última semana". A primeira resolve logo. A segunda espera — e assim ninguém gasta energia decidindo detalhe de roupa quando devia estar descansando pro parto.
          </p>

          {/* QUANTO CUSTA */}
          <h2 id="quanto-custa">Quanto custa o enxoval</h2>

          <p>
            O valor varia bastante, mas dá pra montar faixas realistas. Um enxoval básico funcional — berço, carrinho, bebê-conforto, roupa pros primeiros três meses, fralda e item de higiene — costuma ficar, numa estimativa aproximada, entre R$ 2.500 e R$ 6.000, dependendo de marca e se os móveis grandes são novos ou usados.
          </p>
          <p>
            Os três itens de maior prazo (berço, carrinho, bebê-conforto) também são os que mais pesam no orçamento — costumam somar metade do valor total do enxoval. Comprar berço e carrinho em bazar de bebê ou de segunda mão pode cortar bastante o gasto, desde que estejam completos, sem dano e dentro das normas de segurança.
          </p>
          <p>
            Bebê-conforto e cadeirinha de carro são exceção à regra do usado: compra novo. O plástico perde resistência com o tempo e não tem como saber se a peça usada já sofreu algum impacto que comprometeu a estrutura.
          </p>

          {/* MALA DA MATERNIDADE */}
          <div className="h2-img-block">
            <img
              src="https://images.pexels.com/photos/21071800/pexels-photo-21071800.jpeg?auto=compress&cs=tinysrgb&w=760&h=380"
              alt="Refeições congeladas embaladas organizadas dentro do freezer"
              className="blog-inline-img"
              width="760"
              height="380"
              loading="lazy"
            />
            <p className="blog-img-credit">Foto: Carsten Ruthemann / Pexels</p>
          </div>

          <h2 id="mala-maternidade" className="img-above">Mala da maternidade: o que não pode faltar</h2>

          <p>
            A mala costuma ficar pronta entre a 30ª e a 35ª semana — o trabalho de parto não avisa com antecedência.
          </p>
          <ul className="item-list">
            <li><strong>Pro bebê:</strong> body, macacão, fralda, toalha, manta e saída de maternidade</li>
            <li><strong>Pra mãe:</strong> calcinha pós-parto, absorvente específico, camisola de amamentação</li>
            <li><strong>Documentos:</strong> RG, cartão do convênio e exames do pré-natal numa pasta separada</li>
            <li><strong>Higiene pessoal</strong> básica e roupa confortável pra alta</li>
          </ul>

          {/* COZINHAR ANTES */}
          <h2 id="cozinhar-antes">Cozinhar antes do bebê chegar: o freezer é seu aliado</h2>

          <p>
            Tem um item que quase nenhuma lista de enxoval menciona e que faz diferença enorme nas primeiras semanas: comida pronta no freezer. Ninguém quer planejar jantar com o bebê chorando no colo às 19h.
          </p>
          <p>
            A recomendação prática é simples — nas últimas semanas de gestação, em vez de só montar a lista do bebê, monta também um plano de refeições congeláveis. Feijão, molho de tomate, caldo e ensopado congelam bem e resolvem semanas de jantar sem decisão nenhuma.
          </p>
          <p>
            É aqui que o <a href="/pt/funcionalidades/cardapio-semanal">cardápio semanal</a> e a <a href="/pt/funcionalidades/despensa">despensa</a> do Mise ajudam de verdade: você planeja o que vai congelar, confere o que já tem em casa e gera a <a href="/pt/funcionalidades/lista-de-compras">lista de compras</a> certa pros ingredientes — sem abrir geladeira pra adivinhar o que falta às duas da manhã. Se você já está organizando a <a href="/pt/blog/lista-de-compras-para-casa-nova">lista de compras pra casa nova</a>, o princípio é o mesmo: decide uma vez, com calma, antes da rotina virar de cabeça pra baixo.
          </p>

          {/* FAQ */}
          <h2 id="faq">Perguntas frequentes sobre lista de compras para bebê</h2>
          <ul className="faq-list">
            <li className="faq-item">
              <p className="faq-q">Quanto custa o enxoval de um bebê recém-nascido?</p>
              <p className="faq-a">
                Varia conforme a marca e o que já tem em casa, mas um enxoval básico funcional — berço, carrinho, bebê-conforto, roupa pros primeiros três meses, fralda e item de higiene — costuma ficar entre R$ 2.500 e R$ 6.000. Itens usados podem cortar bastante esse valor, especialmente móveis e roupa.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">O que comprar primeiro para o bebê?</p>
              <p className="faq-a">
                Compre primeiro o que tem prazo de entrega e montagem longos: berço, carrinho e bebê-conforto. Esses três costumam levar semanas entre encomenda, entrega e montagem. Fralda, roupa e item de higiene dá pra comprar nas últimas semanas.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Preciso comprar tudo novo ou posso usar itens usados?</p>
              <p className="faq-a">
                Carrinho, roupa e berço podem ser usados, desde que em bom estado, sem peça faltando ou quebrada. No berço, confira se atende às normas atuais de segurança. Bebê-conforto e cadeirinha de carro são exceção: compre novos, porque o plástico perde resistência com o tempo.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Quantas roupas de bebê preciso comprar?</p>
              <p className="faq-a">
                Pra recém-nascido, 6-8 body, 4-6 macacão, 4-6 calça e 2-3 casaquinho cobrem os primeiros dois meses. Comprar pouco no tamanho RN é de propósito — a maioria passa pro próximo tamanho em 4-6 semanas.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">O que levar na mala da maternidade?</p>
              <p className="faq-a">
                Pro bebê: body, macacão, fralda, toalha, manta e saída de maternidade. Pra mãe: calcinha pós-parto, absorvente específico e camisola de amamentação. Documentos e exames entram separados, numa pasta à mão. Monte com 30-35 semanas.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Dá pra economizar no enxoval sem faltar o essencial?</p>
              <p className="faq-a">
                Dá — a maior economia vem de comprar por fase em vez de comprar tudo de uma vez. Peça chá de bebê focado em itens específicos, não em dinheiro solto, e pesquise bazar de enxoval usado antes de comprar carrinho e berço novos.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Quando devo montar a lista de compras do bebê?</p>
              <p className="faq-a">
                A partir do quinto mês de gestação, priorizando os itens com prazo de entrega mais longo. Isso deixa o terceiro trimestre livre pra ajustar detalhes e organizar a mala da maternidade.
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
            <h2>Lista do bebê pronta. Jantar da semana também.</h2>
            <p>
              Com o Mise, você monta o <a href="/pt/funcionalidades/cardapio-semanal">cardápio semanal</a> e congela com antecedência — e a{' '}
              <a href="/pt/funcionalidades/lista-de-compras">lista de compras</a> sai certa, sem decisão de última hora.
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
