// Figma: “Atlas da retórica do medo”, page 2.0.
import foto3d6ae1Icon from '../../assets/icons/foto-3d6ae1.svg';
import s from './Reading.module.css';

export default function Section02Reading() {
  return (
    <div className={s.raiz}>
      <LeituraSecao2 />
    </div>
  );
}

/** Figma layer “Cabeçalho” () */
function Cabecalho() {
  return (
    <div className={s.cabecalho}>
      <div className={s.foto}>
        <img className={s.image} src={foto3d6ae1Icon} alt="" />
      </div>
      <div className={s.identidade}>
        <h2 className={s.box}>
          Viktor Orbán
        </h2>
        <p className={s.text}>
          Ex-primeiro-ministro da Hungria
        </p>
      </div>
      <div className={s.bandeiraHungria}>
        <div className={s.box2} />
        <div className={s.box3} />
        <div className={s.box4} />
      </div>
    </div>
  );
}

/** Figma layer “Perfil · Orbán (expandido)” (389:9099) */
function PerfilOrbanExpandido() {
  return (
    <div className={s.perfilOrbanExpandido} data-anim="reveal" data-layer="perfil-orban-expandido">
      <Cabecalho />
      <p className={s.text2}>
        16 anos consecutivos no poder (2010–2026). Derrotado nas eleições parlamentares de abril de 2026.
      </p>
    </div>
  );
}

/** Figma layer “Gráfico · Orbán no poder” (414:409) */
function GraficoOrbanNoPoder() {
  return (
    <div className={s.graficoOrbanNoPoder} data-anim="reveal">
      <p className={s.text4}>
        ORBÁN NO PODER, 1998–2026
      </p>
      <div className={s.linhaDoTempo} data-layer="linha-do-tempo">
        <div className={s.box6} />
        <div className={s.mandato1} data-anim="grow" />
        <p className={s.text5}>
          1º MANDATO
        </p>
        <div className={s.mandato2} data-anim="grow" />
        <p className={s.text6}>
          16 ANOS CONSECUTIVOS
        </p>
        <p className={s.text7}>
          1998
        </p>
        <p className={s.text8}>
          2002
        </p>
        <p className={s.text9}>
          2010
        </p>
        <p className={s.text10}>
          2026
        </p>
        <div className={s.ponto} data-layer="ponto" />
        <div className={s.ponto2} data-layer="ponto" />
        <div className={s.ponto3} data-layer="ponto" />
        <p className={s.text11}>
          2015 · Crise migratória: campanhas do medo
        </p>
        <p className={s.text12}>
          2022 · CPAC em Budapeste
        </p>
        <p className={s.text13}>
          2026 · Derrota em abril
        </p>
      </div>
      <div className={s.supermaioria}>
        <p className={s.text14}>
          SUPERMAIORIA NO PARLAMENTO EM 2010
        </p>
        <div className={s.trilho} data-layer="trilho">
          <div className={s.valor} data-anim="grow" />
        </div>
        <p className={s.text15}>
          Dois terços das cadeiras para a coalizão do Fidesz
        </p>
      </div>
      <p className={s.text16}>
        Fonte: dados do texto da reportagem
      </p>
    </div>
  );
}

/** Figma layer “Texto” () */
function Texto() {
  return (
    <div className={s.texto} data-layer="texto">
      <h1 className={s.box5}>
        A matriz internacional: o laboratório de Budapeste
      </h1>
      <p className={s.text3}>
        Para entender como esse repertório circula, é preciso olhar para a Hungria de Viktor Orbán. Ex-primeiro-ministro derrotado nas eleições parlamentares de abril de 2026 após 16 anos consecutivos no poder, Orbán consolidou-se como uma das principais referências internacionais da direita nacionalista e iliberal. Sua proximidade com o bolsonarismo não se limitou a afinidades ideológicas: em fevereiro de 2022, durante visita a Budapeste, Bolsonaro chamou Orbán de “irmão”; em dezembro de 2023, os dois voltaram a se encontrar em Buenos Aires, na posse de Javier Milei; meses depois, a embaixada húngara abrigou o ex-presidente brasileiro.
      </p>
      <p className={s.text3}>
        Orbán retornou ao cargo em 2010 — após um primeiro mandato entre 1998 e 2002 — com uma supermaioria de dois terços no Parlamento conquistada pela coalizão liderada por seu partido, o Fidesz. Embora o Fidesz tenha nascido como uma legenda liberal e se consolidado inicialmente na direita conservadora, a partir de 2010 Orbán conduziu uma guinada gradual rumo ao que batizou de “democracia cristã iliberal”. Em 2011, aprovou uma nova Constituição sem consenso com a oposição, criticada pelo Parlamento Europeu por enfraquecer o Tribunal Constitucional e a independência do Judiciário. Na sequência, redesenhou o sistema eleitoral, reduzindo cadeiras e alterando distritos em um terreno progressivamente mais favorável ao partido governista.
      </p>
      <GraficoOrbanNoPoder />
      <p className={s.text3}>
        Um dos pilares centrais desse projeto foi Antal Rogán. À frente do Gabinete do Primeiro-Ministro, Rogán transformou a comunicação governamental em estrutura permanente de governabilidade. A estratégia não se limitava a divulgar feitos do Executivo: definia quais assuntos ocupariam o debate público e construía adversários permanentes. A partir da crise migratória europeia de 2015, outdoors, rádio, TV, campanhas digitais e questionários oficiais chamados de “consultas nacionais” passaram a retratar a migração como ameaça à identidade nacional, a União Europeia como força externa invasora e o empresário e filantropo húngaro-americano George Soros como articulador de um suposto plano oculto contra a soberania do país.
      </p>
      <p className={s.text3}>
        É importante destacar que nem toda campanha política controversa pode ser classificada automaticamente como desinformação. O diferencial húngaro foi o uso sistemático de alegações distorcidas e do medo permanente em campanhas financiadas pelo próprio Estado. A partir de maio de 2022, quando Budapeste sediou a primeira edição húngara da Conservative Political Action Conference (CPAC) — com presença de nomes como Eduardo Bolsonaro —, o modelo de Orbán ganhou vitrine global. Mesmo após a derrota eleitoral de abril de 2026, o repertório construído ali seguiu operando como referência para lideranças que buscam disputar não apenas o voto, mas a forma como a população interpreta a realidade.
      </p>
    </div>
  );
}

/** Figma layer “Leitura · Seção 2” (389:9098) */
function LeituraSecao2() {
  return (
    <div className={s.leituraSecao2} data-layer="leitura-secao-2">
      <PerfilOrbanExpandido />
      <Texto />
    </div>
  );
}
