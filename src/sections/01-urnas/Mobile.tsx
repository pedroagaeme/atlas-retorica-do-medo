// Figma: “Atlas da retórica do medo”, page 2.0.
import Pinned from '../../flow/Pinned';
import RouteLine from './RouteLine';
import contornoAmericas741c2cIcon from '../../assets/icons/contorno-americas-741c2c.svg';
import pontoBrasilC4799cIcon from '../../assets/icons/ponto-brasil-c4799c.svg';
import pontoMiami5488a7Icon from '../../assets/icons/ponto-miami-5488a7.svg';
import marcaFev20245ffa2aIcon from '../../assets/icons/marca-fev-2024-5ffa2a.svg';
import marcador2302a6Icon from '../../assets/icons/marcador-2302a6.svg';
import s from './Mobile.module.css';

export default function Section01Mobile() {
  return (
    <div className={s.n01Secao1PaginaInteiraDev} data-grid="paper">
      <div className={s.barraDoApp} data-layer="barra-do-app">
        <a className={s.voltar} href="#/" data-layer="voltar">
          <span className={s.box}>
            Notícias
          </span>
        </a>
      </div>
      <Materia />
      <div className={s.barraDeAbas} data-layer="barra-de-abas">
        <div className={s.abaAtiva}>
          <div className={s.placeholderUltimas} />
          <div className={s.sublinhado} />
        </div>
        <div className={s.placeholderBrasil} />
        <div className={s.placeholderMundo} />
        <div className={s.placeholderSalvos} />
      </div>
    </div>
  );
}

/** Figma layer “Mapa” (359:356) */
function Mapa() {
  return (
    <div className={s.mapa}>
      <div className={s.contornoAmericas}>
        <img className={s.image} src={contornoAmericas741c2cIcon} alt="" />
      </div>
      <div className={s.rota} data-layer="rota">
        <RouteLine />
      </div>
      <div className={s.pontoBrasil} data-layer="ponto-brasil">
        <img className={s.image} src={pontoBrasilC4799cIcon} alt="" />
      </div>
      <div className={s.rotuloBrasil} data-layer="rotulo-brasil">
        <p className={s.text2}>
          BRASIL
        </p>
      </div>
      <div className={s.pontoArgentina} data-layer="ponto-argentina">
        <img className={s.image} src={pontoBrasilC4799cIcon} alt="" />
      </div>
      <div className={s.rotuloArgentina} data-layer="rotulo-argentina">
        <p className={s.text2}>
          ARGENTINA
        </p>
      </div>
      <div className={s.pontoEquador} data-layer="ponto-equador">
        <img className={s.image} src={pontoBrasilC4799cIcon} alt="" />
      </div>
      <div className={s.rotuloEquador} data-layer="rotulo-equador">
        <p className={s.text2}>
          EQUADOR
        </p>
      </div>
      <div className={s.pontoMiami} data-layer="ponto-miami">
        <img className={s.image} src={pontoMiami5488a7Icon} alt="" />
      </div>
      <div className={s.rotuloMiami} data-layer="rotulo-miami">
        <p className={s.text2}>
          MIAMI
        </p>
      </div>
    </div>
  );
}

/** Figma layer “Mapa · rota” (359:352) */
function MapaRota() {
  return (
    <div className={s.mapaRota} data-anim="reveal">
      <div className={s.cabecalho}>
        <p className={s.text6}>
          A ROTA
        </p>
        <p className={s.text7}>
          27 → 28 OUT 2026
        </p>
      </div>
      <Mapa />
    </div>
  );
}

/** Figma layer “Carta de Miami” (359:377) */
function CartaDeMiami() {
  return (
    <div className={s.cartaDeMiami} data-anim="reveal">
      <div className={s.topo} data-layer="topo">
        <p className={s.text8}>
          CARTA DE MIAMI
        </p>
        <div className={s.contadorDeVersoes}>
          <p className={s.text9}>
            VERSÃO 1 DE 3
          </p>
          <p className={s.text10}>
            VERSÃO 3 DE 3
          </p>
        </div>
      </div>
      <div className={s.citacaoEdicaoAoVivo} data-layer="citacao-edicao-ao-vivo">
        <p className={s.text11}>
          “verdadeiro presidente eleito
        </p>
        <p className={s.text12}>
          do Brasil”
        </p>
        <div className={s.riscoLinha1} data-layer="risco-linha-1" />
        <div className={s.riscoLinha2} data-layer="risco-linha-2" />
        <div className={s.digitacao} data-layer="digitacao">
          <p className={s.text11}>
            “líder” da oposição
          </p>
        </div>
        <div className={s.cursor} data-layer="cursor" />
      </div>
      <p className={s.text13}>
        Na versão final, o título recuou para “líder” da oposição. As alegações de fraude seguiram sem provas.
      </p>
    </div>
  );
}

/** Figma layer “Linha do tempo” (359:399) */
function LinhaDoTempo() {
  return (
    <div className={s.linhaDoTempo} data-layer="linha-do-tempo">
      <div className={s.eixo} />
      <div className={s.ano2024} />
      <p className={s.text14}>
        2024
      </p>
      <div className={s.ano2025} />
      <p className={s.text15}>
        2025
      </p>
      <div className={s.ano2026} />
      <p className={s.text16}>
        2026
      </p>
      <div className={s.marcaFev2024} data-layer="marca-fev-2024">
        <img className={s.image} src={marcaFev20245ffa2aIcon} alt="" />
      </div>
      <div className={s.marcaOut2026} data-layer="marca-out-2026">
        <img className={s.image} src={marcaFev20245ffa2aIcon} alt="" />
      </div>
      <p className={s.text17}>
        FEV
      </p>
      <p className={s.text18}>
        OUT
      </p>
      <div className={s.rastro} data-layer="rastro" />
      <div className={s.marcador} data-layer="marcador">
        <img className={s.image} src={marcador2302a6Icon} alt="" />
      </div>
    </div>
  );
}

/** Figma layer “Palco dos meses” (359:416) */
function PalcoDosMeses() {
  return (
    <div className={s.palcoDosMeses} data-layer="palco-dos-meses">
      <div className={s.mesOutubro2026} data-layer="mes-outubro-2026">
        <p className={s.text21}>
          D
        </p>
        <p className={s.text22}>
          S
        </p>
        <p className={s.text23}>
          T
        </p>
        <p className={s.text24}>
          Q
        </p>
        <p className={s.text25}>
          Q
        </p>
        <p className={s.text26}>
          S
        </p>
        <p className={s.text27}>
          S
        </p>
        <p className={s.text28}>
          1
        </p>
        <p className={s.text29}>
          2
        </p>
        <p className={s.text30}>
          3
        </p>
        <p className={s.text31}>
          4
        </p>
        <p className={s.text32}>
          5
        </p>
        <p className={s.text33}>
          6
        </p>
        <p className={s.text34}>
          7
        </p>
        <p className={s.text35}>
          8
        </p>
        <p className={s.text36}>
          9
        </p>
        <p className={s.text37}>
          10
        </p>
        <p className={s.text38}>
          11
        </p>
        <p className={s.text39}>
          12
        </p>
        <p className={s.text40}>
          13
        </p>
        <p className={s.text41}>
          14
        </p>
        <p className={s.text42}>
          15
        </p>
        <p className={s.text43}>
          16
        </p>
        <p className={s.text44}>
          17
        </p>
        <p className={s.text45}>
          18
        </p>
        <p className={s.text46}>
          19
        </p>
        <p className={s.text47}>
          20
        </p>
        <p className={s.text48}>
          21
        </p>
        <p className={s.text49}>
          22
        </p>
        <p className={s.text50}>
          23
        </p>
        <p className={s.text51}>
          24
        </p>
        <div className={s.marca25} data-layer="marca-25" />
        <p className={s.text52}>
          25
        </p>
        <p className={s.text53}>
          26
        </p>
        <div className={s.marca27} data-layer="marca-27" />
        <p className={s.text54}>
          27
        </p>
        <div className={s.marca28} data-layer="marca-28" />
        <p className={s.text55}>
          28
        </p>
        <p className={s.text56}>
          29
        </p>
        <p className={s.text57}>
          30
        </p>
        <p className={s.text58}>
          31
        </p>
      </div>
      <div className={s.mesFevereiro2024} data-layer="mes-fevereiro-2024">
        <p className={s.text21}>
          D
        </p>
        <p className={s.text22}>
          S
        </p>
        <p className={s.text23}>
          T
        </p>
        <p className={s.text24}>
          Q
        </p>
        <p className={s.text25}>
          Q
        </p>
        <p className={s.text26}>
          S
        </p>
        <p className={s.text27}>
          S
        </p>
        <p className={s.text28}>
          1
        </p>
        <p className={s.text29}>
          2
        </p>
        <p className={s.text30}>
          3
        </p>
        <p className={s.text31}>
          4
        </p>
        <p className={s.text32}>
          5
        </p>
        <p className={s.text33}>
          6
        </p>
        <p className={s.text34}>
          7
        </p>
        <div className={s.marca8} data-layer="marca-8" />
        <p className={s.text59}>
          8
        </p>
        <p className={s.text36}>
          9
        </p>
        <p className={s.text37}>
          10
        </p>
        <p className={s.text38}>
          11
        </p>
        <div className={s.marca12} data-layer="marca-12" />
        <p className={s.text60}>
          12
        </p>
        <div className={s.marca13} data-layer="marca-13" />
        <p className={s.text61}>
          13
        </p>
        <div className={s.marca14} data-layer="marca-14" />
        <p className={s.text62}>
          14
        </p>
        <p className={s.text42}>
          15
        </p>
        <p className={s.text43}>
          16
        </p>
        <p className={s.text44}>
          17
        </p>
        <p className={s.text45}>
          18
        </p>
        <p className={s.text46}>
          19
        </p>
        <p className={s.text47}>
          20
        </p>
        <p className={s.text48}>
          21
        </p>
        <p className={s.text49}>
          22
        </p>
        <p className={s.text50}>
          23
        </p>
        <p className={s.text51}>
          24
        </p>
        <p className={s.text63}>
          25
        </p>
        <p className={s.text53}>
          26
        </p>
        <p className={s.text64}>
          27
        </p>
        <p className={s.text65}>
          28
        </p>
        <p className={s.text56}>
          29
        </p>
      </div>
    </div>
  );
}

/** Figma layer “Palco das legendas” (359:500) */
function PalcoDasLegendas() {
  return (
    <div className={s.palcoDasLegendas} data-layer="palco-das-legendas">
      <div className={s.legendaOut2026} data-layer="legenda-out-2026">
        <div className={s.item} data-layer="item">
          <div className={s.box3} />
          <p className={s.text66}>
            25
          </p>
          <p className={s.text67}>
            eleição presidencial
          </p>
        </div>
        <div className={s.item} data-layer="item">
          <div className={s.box4} />
          <p className={s.text66}>
            27
          </p>
          <p className={s.text67}>
            Flávio deixa o Brasil
          </p>
        </div>
        <div className={s.item} data-layer="item">
          <div className={s.box4} />
          <p className={s.text66}>
            28
          </p>
          <p className={s.text67}>
            carta de Miami
          </p>
        </div>
      </div>
      <div className={s.legendaFev2024} data-layer="legenda-fev-2024">
        <div className={s.item} data-layer="item">
          <div className={s.box3} />
          <p className={s.text66}>
            8
          </p>
          <p className={s.text67}>
            Operação Tempus Veritatis
          </p>
        </div>
        <div className={s.item} data-layer="item">
          <div className={s.box4} />
          <p className={s.text66}>
            12–14
          </p>
          <p className={s.text67}>
            Embaixada da Hungria
          </p>
        </div>
      </div>
    </div>
  );
}

/** Figma layer “Calendário · salto no tempo” (359:395) */
function CalendarioSaltoNoTempo() {
  return (
    <div className={s.calendarioSaltoNoTempo} data-anim="reveal">
      <div className={s.cabecalho}>
        <p className={s.text6}>
          CALENDÁRIO
        </p>
        <p className={s.text7}>
          VOLTANDO NO TEMPO
        </p>
      </div>
      <LinhaDoTempo />
      <div className={s.mesJanela} data-layer="mes-janela">
        <p className={s.text19}>
          OUTUBRO 2026
        </p>
        <p className={s.text20}>
          FEVEREIRO 2024
        </p>
      </div>
      <PalcoDosMeses />
      <PalcoDasLegendas />
    </div>
  );
}

/** Figma layer “Colunas” (359:530) */
function Colunas() {
  return (
    <div className={s.colunas}>
      <div className={s.coluna2024} data-layer="coluna-2024">
        <p className={s.text68}>
          FEV 2024
        </p>
        <h2 className={s.box5}>
          Jair
        </h2>
        <div className={s.itemOnde} data-layer="item-onde">
          <p className={s.text69}>
            ONDE
          </p>
          <p className={s.text70}>
            Embaixada da Hungria, em Brasília
          </p>
        </div>
        <div className={s.itemQuando} data-layer="item-quando">
          <p className={s.text69}>
            QUANDO
          </p>
          <p className={s.text70}>
            Quatro dias após a Operação Tempus Veritatis
          </p>
        </div>
        <div className={s.itemPassaporte} data-layer="item-passaporte">
          <p className={s.text69}>
            PASSAPORTE
          </p>
          <p className={s.text70}>
            Entrega determinada pela PF
          </p>
        </div>
      </div>
      <div className={s.coluna2026} data-layer="coluna-2026">
        <p className={s.text68}>
          OUT 2026
        </p>
        <h2 className={s.box5}>
          Flávio
        </h2>
        <div className={s.itemOnde} data-layer="item-onde">
          <p className={s.text69}>
            ONDE
          </p>
          <p className={s.text70}>
            Miami, nos Estados Unidos
          </p>
        </div>
        <div className={s.itemQuando} data-layer="item-quando">
          <p className={s.text69}>
            QUANDO
          </p>
          <p className={s.text70}>
            Dois dias após a derrota nas urnas
          </p>
        </div>
        <div className={s.itemPassaporte} data-layer="item-passaporte">
          <p className={s.text69}>
            PASSAPORTE
          </p>
          <p className={s.text70}>
            Intimado a entregar; impedido de deixar o país
          </p>
        </div>
      </div>
    </div>
  );
}

/** Figma layer “Comparativo · 2024 × 2026” (359:527) */
function Comparativo20242026() {
  return (
    <div className={s.comparativo20242026} data-anim="reveal">
      <div className={s.cabecalho2}>
        <p className={s.text2}>
          DOIS EPISÓDIOS
        </p>
      </div>
      <Colunas />
      <div className={s.emComum} data-layer="em-comum">
        <p className={s.text71}>
          EM COMUM
        </p>
        <p className={s.text72}>
          A contestação institucional e a retórica de perseguição política no centro da disputa.
        </p>
      </div>
    </div>
  );
}

/** Figma layer “Trecho · linhas” (359:563) */
function TrechoLinhas() {
  return (
    <div className={s.trechoLinhas} data-layer="trecho-linhas">
      <p className={s.text77}>
        Para a cientista política
      </p>
      <p className={s.text77}>
        Hannah Maruci Aflalo, doutora
      </p>
      <p className={s.text77}>
        pela Universidade de São
      </p>
      <p className={s.text77}>
        Paulo (USP), questionar
      </p>
      <p className={s.text77}>
        reiteradamente a validade do
      </p>
      <p className={s.text77}>
        pleito expõe uma fragilidade
      </p>
      <p className={s.text77}>
        mais profunda na confiança
      </p>
      <p className={s.text77}>
        democrática — parte de um
      </p>
      <p className={s.text77}>
        deslocamento global à extrema
      </p>
      <p className={s.text77}>
        direita que hoje atravessa a
      </p>
      <p className={s.text77}>
        Europa e a América Latina.
      </p>
    </div>
  );
}

/** Figma layer “Entrevistada · Hannah Maruci” (359:561) */
function EntrevistadaHannahMaruci() {
  return (
    <div className={s.entrevistadaHannahMaruci} data-anim="reveal" data-layer="entrevistada">
      <div className={s.entrevistadoFoto}>
        <div className={s.fotoDoEntrevistadoEspacoReservado}>
          <p className={s.text73}>
            FOTO
          </p>
        </div>
        <div className={s.identificacao}>
          <p className={s.text74}>
            ENTREVISTADA
          </p>
          <p className={s.text75}>
            Hannah Maruci Aflalo
          </p>
          <p className={s.text76}>
            Cientista política (USP)
          </p>
        </div>
      </div>
      <TrechoLinhas />
      <div className={s.barra} data-layer="barra" />
    </div>
  );
}

/** Figma layer “Matéria” (359:341) */
function Materia() {
  return (
    <div className={s.materia} data-layer="materia">
      <div className={s.chapeu} data-layer="chapeu">
        <div className={s.selo}>
          <p className={s.text}>
            URGENTE
          </p>
        </div>
        <p className={s.text2}>
          POLÍTICA · ELEIÇÕES 2026
        </p>
      </div>
      <h1 className={s.box2}>
        A disputa além das urnas
      </h1>
      <p className={s.text3}>
        De Miami, Flávio Bolsonaro contestou as urnas dois dias após a derrota. O gesto ecoa a estadia do pai na Embaixada da Hungria e expõe uma rede que atravessa fronteiras.
      </p>
      <div className={s.assinatura} data-layer="assinatura">
        <p className={s.text4}>
          28 OUT 2026 · 9:41 · 6 MIN DE LEITURA
        </p>
      </div>
      <p className={s.text5}>
        Em 25 de outubro de 2026, Flávio Bolsonaro perdeu a eleição presidencial para Luiz Inácio Lula da Silva por mais de 4,4 milhões de votos. Dois dias depois, o senador deixou o Brasil rumo aos Estados Unidos — com escalas na Argentina e no Equador —, apesar de ter sido intimado a entregar seus passaportes e impedido judicialmente de deixar o país.
      </p>
      <div className={s.espacoWidget} />
      <MapaRota />
      <div className={s.espacoWidget} />
      <p className={s.text5}>
        Na manhã de 28 de outubro, já em Miami, aliados divulgaram uma carta em que Flávio contestava, sem apresentar provas, a legitimidade das urnas.
      </p>
      <div className={s.espacoWidget} />
      <Pinned time={[900, 3000]}>
        <CartaDeMiami />
      </Pinned>
      <div className={s.espacoWidget} />
      <p className={s.text5}>
        O documento passou por três versões em questão de minutos. Na primeira, Flávio se apresentava como o “verdadeiro presidente eleito do Brasil”, agradecia publicamente ao presidente argentino Javier Milei e ao presidente norte-americano Donald Trump pelo acolhimento e trazia um brasão histórico com a inscrição “Estados Unidos do Brazil” — denominação adotada após a Proclamação da República, em 1889, e substituída oficialmente em 1967. Na versão final, recuou do título de presidente eleito para o de “líder” da oposição. Ainda assim, a sequência deslocou o debate para além de uma derrota eleitoral: colocou em questão a disposição de uma liderança política de reconhecer os limites institucionais de sua própria atuação e aceitar o resultado de um processo democrático.
      </p>
      <div className={s.espacoWidget} />
      <Pinned time={[700, 2700]}>
        <CalendarioSaltoNoTempo />
      </Pinned>
      <div className={s.espacoWidget} />
      <p className={s.text5}>
        Uma sequência com elementos semelhantes havia ocorrido em fevereiro de 2024, envolvendo o pai, e não o filho. Entre os dias 12 e 14 daquele mês, durante o Carnaval, Jair Messias Bolsonaro permaneceu na Embaixada da Hungria, em Brasília, recebido pelo então embaixador húngaro Miklós Halmai. A estadia, revelada semanas depois pelo The New York Times a partir de imagens de câmeras de segurança, ocorreu quatro dias após a Polícia Federal deflagrar a Operação Tempus Veritatis — que investigava uma suposta organização criminosa envolvida em uma tentativa de golpe de Estado relacionada à derrota de 2022 — e determinar a entrega do passaporte do ex-presidente.
      </p>
      <p className={s.text5}>
        A defesa do ex-presidente afirmou que ele havia sido convidado para manter contatos com autoridades húngaras, e não houve comprovação pública de que a estadia tivesse como objetivo formal solicitar asilo. Ainda assim, a proximidade entre a operação policial e a permanência em uma representação estrangeira — cuja inviolabilidade é protegida pelo direito internacional — tornou o episódio politicamente significativo.
      </p>
      <div className={s.espacoWidget} />
      <Comparativo20242026 />
      <div className={s.espacoWidget} />
      <p className={s.text5}>
        O refúgio temporário de Jair na embaixada húngara e a saída de Flávio para os Estados Unidos não são episódios idênticos, tampouco podem ser tratados como provas automáticas de uma mesma intenção. Há, contudo, um elemento que permite aproximá-los: nos dois casos, a contestação institucional e a retórica de perseguição política passaram a ocupar o centro da disputa.
      </p>
      <div className={s.espacoWidget} />
      <EntrevistadaHannahMaruci />
      <div className={s.espacoWidget} />
      <p className={s.text5}>
        Ao longo da última década, movimentos de extrema direita — aqui entendidos como projetos políticos que combinam nacionalismo excludente, ataque a instituições de controle democrático e retórica antissistema — passaram a compartilhar discursos, símbolos e estratégias de mobilização para além das fronteiras nacionais.
      </p>
      <div className={s.olho} data-anim="reveal">
        <p className={s.text78}>
          “
        </p>
        <p className={s.text79}>
          A combinação entre contestação eleitoral, apelo a lideranças estrangeiras e recuperação de símbolos históricos expõe como a extrema direita constrói narrativas de legitimidade para além das fronteiras nacionais.
        </p>
      </div>
    </div>
  );
}
