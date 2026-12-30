// Figma: “Atlas da retórica do medo”, page 2.0.
import Pinned from '../../flow/Pinned';
import WideCalendar from './WideCalendar';
import WideRoute from './WideRoute';
import s from './Tablet.module.css';

export default function Section01Tablet() {
  return (
    <div className={s.tela}>
      <div className={s.barraDoApp} data-layer="barra-do-app">
        <a className={s.voltar} href="#/" data-layer="voltar">
          <span className={s.box}>
            Notícias
          </span>
        </a>
      </div>
      <div className={s.box2} />
      <Corpo />
    </div>
  );
}

/** Figma layer “Mapa · rota” (454:590) */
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
      <WideRoute />
    </div>
  );
}

/** Figma layer “Carta de Miami” (454:615) */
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

/** Figma layer “Comparativo · 2024 × 2026” (454:765) */
function Comparativo20242026() {
  return (
    <div className={s.comparativo20242026} data-anim="reveal">
      <div className={s.cabecalho2}>
        <p className={s.text2}>
          DOIS EPISÓDIOS
        </p>
      </div>
      <div className={s.colunas}>
        <div className={s.coluna2024} data-layer="coluna-2024">
          <p className={s.text68}>
            FEV 2024
          </p>
          <h2 className={s.box6}>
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
          <h2 className={s.box6}>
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

/** Figma layer “Entrevistada · Hannah Maruci” (454:799) */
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
      <div className={s.barra} data-layer="barra" />
    </div>
  );
}

/** Figma layer “Matéria” (454:579) */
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
      <h1 className={s.box3}>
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
        <WideCalendar />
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

/** Figma layer “Corpo” (454:826) */
function Corpo() {
  return (
    <div className={s.corpo} data-layer="corpo">
      <Materia />
    </div>
  );
}
