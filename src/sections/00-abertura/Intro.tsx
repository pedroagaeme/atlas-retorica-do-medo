// Figma: “Atlas da retórica do medo”, page 2.0.
import type { ReactNode } from 'react';
import icone09174dIcon from '../../assets/icons/icone-09174d.svg';
import glyphJornal1dfb07Icon from '../../assets/icons/glyph-jornal-1dfb07.svg';
import avatar4e1c2eIcon from '../../assets/icons/avatar-4e1c2e.svg';
import icone29c404Icon from '../../assets/icons/icone-29c404.svg';
import icone19250eIcon from '../../assets/icons/icone-19250e.svg';
import iconeE0b7d5Icon from '../../assets/icons/icone-e0b7d5.svg';
import avatar01fc2cIcon from '../../assets/icons/avatar-01fc2c.svg';
import icone191616Icon from '../../assets/icons/icone-191616.svg';
import icone3b212bIcon from '../../assets/icons/icone-3b212b.svg';
import s from './Intro.module.css';

export default function Section00Intro({ children }: { children?: ReactNode }) {
  return (
    <div className={s.n00AberturaNoticias} data-grid="paper">
      <Manchete />
      <Celular />
      <div className={s.noticiasSalto} data-layer="noticias-salto">
        <div className={s.noticiasConteudo} data-layer="noticias-conteudo">
          {children}
        </div>
      </div>
    </div>
  );
}

/** Figma layer “Manchete” (314:827) */
function Manchete() {
  return (
    <div className={s.manchete} data-layer="manchete">
      <div className={s.titulo} data-layer="titulo">
        <p className={s.text}>
          ATLAS DA
        </p>
        <p className={s.text}>
          RETÓRICA
        </p>
        <div className={s.doMedo}>
          <p className={s.text}>
            DO
          </p>
          <div className={s.destaque} data-layer="destaque">
            <p className={s.text2}>
              MEDO
            </p>
          </div>
        </div>
      </div>
      <p className={s.text3}>
        A infraestrutura digital e estética da extrema direita na América Latina.
      </p>
    </div>
  );
}

/** Figma layer “Tela inicial” (314:837) */
function TelaInicial() {
  return (
    <div className={s.telaInicial} data-layer="tela-inicial">
      <p className={s.text4}>
        9:41
      </p>
      <div className={s.appLorem} data-layer="app-lorem">
        <div className={s.icone}>
          <img className={s.image} src={icone09174dIcon} alt="" />
        </div>
      </div>
      <p className={s.text5}>
        lorem
      </p>
      <div className={s.appIpsum} data-layer="app-ipsum" />
      <p className={s.text6}>
        ipsum
      </p>
      <div className={s.appDolor} data-layer="app-dolor" />
      <p className={s.text7}>
        dolor
      </p>
      <div className={s.appSit} data-layer="app-sit" />
      <p className={s.text8}>
        sit
      </p>
      <div className={s.appAmet} data-layer="app-amet" />
      <p className={s.text9}>
        amet
      </p>
      <div className={s.appElit} data-layer="app-elit" />
      <p className={s.text10}>
        elit
      </p>
      <div className={s.appSed} data-layer="app-sed" />
      <p className={s.text11}>
        sed
      </p>
      <div className={s.appTempor} data-layer="app-tempor" />
      <p className={s.text12}>
        tempor
      </p>
      <div className={s.appMagna} data-layer="app-magna" />
      <p className={s.text13}>
        magna
      </p>
      <div className={s.appNoticias} data-layer="app-noticias">
        <div className={s.glyphJornal}>
          <img className={s.image} src={glyphJornal1dfb07Icon} alt="" />
        </div>
        <div className={s.notificacao} data-layer="notificacao">
          <p className={s.text14}>
            1
          </p>
        </div>
      </div>
      <p className={s.text15}>
        Notícias
      </p>
      <div className={s.appAliqua} data-layer="app-aliqua" />
      <p className={s.text16}>
        aliqua
      </p>
      <div className={s.appEnim} data-layer="app-enim" />
      <p className={s.text17}>
        enim
      </p>
      <div className={s.appMinim} data-layer="app-minim" />
      <p className={s.text18}>
        minim
      </p>
      <div className={s.appVeniam} data-layer="app-veniam" />
      <p className={s.text19}>
        veniam
      </p>
      <div className={s.appQuis} data-layer="app-quis" />
      <p className={s.text20}>
        quis
      </p>
      <div className={s.appNostrud} data-layer="app-nostrud" />
      <p className={s.text21}>
        nostrud
      </p>
      <div className={s.appUllamco} data-layer="app-ullamco" />
      <p className={s.text22}>
        ullamco
      </p>
      <div className={s.appLabor} data-layer="app-labor" />
      <p className={s.text23}>
        labor
      </p>
      <div className={s.appNisi} data-layer="app-nisi" />
      <p className={s.text24}>
        nisi
      </p>
      <div className={s.appAute} data-layer="app-aute" />
      <p className={s.text25}>
        aute
      </p>
      <div className={s.dock} />
      <div className={s.dockApp} />
      <div className={s.dockApp2} />
      <div className={s.dockApp3} />
      <div className={s.dockApp4} />
    </div>
  );
}

/** Figma layer “App social” (314:890) */
export function AppSocial() {
  return (
    <div className={s.appSocial} data-layer="app-social">
      <div className={s.feed} data-layer="feed">
        <div className={s.post}>
          <div className={s.cabecalho}>
            <div className={s.perfil} data-layer="perfil">
              <div className={s.avatar}>
                <img className={s.image} src={avatar4e1c2eIcon} alt="" />
              </div>
              <div className={s.nomes}>
                <p className={s.text26}>
                  lorem.ipsum
                </p>
                <p className={s.text27}>
                  @lorem · 2h
                </p>
              </div>
            </div>
          </div>
          <p className={s.text28}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.
          </p>
          <div className={s.reacoes}>
            <div className={s.reacao}>
              <div className={s.icone2}>
                <img className={s.image} src={icone29c404Icon} alt="" />
              </div>
              <p className={s.text29}>
                1,2 mil
              </p>
            </div>
            <div className={s.reacao}>
              <div className={s.icone3}>
                <img className={s.image} src={icone19250eIcon} alt="" />
              </div>
              <p className={s.text29}>
                84
              </p>
            </div>
            <div className={s.reacao}>
              <div className={s.icone4}>
                <img className={s.image} src={iconeE0b7d5Icon} alt="" />
              </div>
              <p className={s.text29}>
                31
              </p>
            </div>
          </div>
        </div>
        <div className={s.post}>
          <div className={s.cabecalho}>
            <div className={s.perfil} data-layer="perfil">
              <div className={s.avatar}>
                <img className={s.image} src={avatar4e1c2eIcon} alt="" />
              </div>
              <div className={s.nomes}>
                <p className={s.text26}>
                  lorem.ipsum
                </p>
                <p className={s.text27}>
                  @lorem · 2h
                </p>
              </div>
            </div>
          </div>
          <p className={s.text28}>
            Lorem ipsum dolor sit amet.
          </p>
          <div className={s.imagem} />
          <div className={s.reacoes}>
            <div className={s.reacao}>
              <div className={s.icone2}>
                <img className={s.image} src={icone29c404Icon} alt="" />
              </div>
              <p className={s.text29}>
                1,2 mil
              </p>
            </div>
            <div className={s.reacao}>
              <div className={s.icone3}>
                <img className={s.image} src={icone19250eIcon} alt="" />
              </div>
              <p className={s.text29}>
                84
              </p>
            </div>
            <div className={s.reacao}>
              <div className={s.icone4}>
                <img className={s.image} src={iconeE0b7d5Icon} alt="" />
              </div>
              <p className={s.text29}>
                31
              </p>
            </div>
          </div>
        </div>
        <div className={s.post}>
          <div className={s.cabecalho}>
            <div className={s.perfil} data-layer="perfil">
              <div className={s.avatar}>
                <img className={s.image} src={avatar01fc2cIcon} alt="" />
              </div>
              <div className={s.nomes}>
                <p className={s.text26}>
                  lorem_ipsum.oficial
                </p>
                <p className={s.text27}>
                  @lorem · 2h
                </p>
              </div>
            </div>
          </div>
          <p className={s.text30}>
            <span className={s.box}>
              {"LOREM IPSUM "}
            </span>
            <span className={s.box2}>
              #@%&!
            </span>
            <span className={s.box}>
              {" DOLOR SIT AMET!!!"}
            </span>
          </p>
          <div className={s.reacoes}>
            <div className={s.reacao}>
              <div className={s.icone3}>
                <img className={s.image} src={icone191616Icon} alt="" />
              </div>
              <p className={s.text31}>
                12,4 mil
              </p>
            </div>
            <div className={s.reacao}>
              <div className={s.icone3}>
                <img className={s.image} src={icone19250eIcon} alt="" />
              </div>
              <p className={s.text31}>
                3,1 mil
              </p>
            </div>
            <div className={s.reacao}>
              <div className={s.icone4}>
                <img className={s.image} src={iconeE0b7d5Icon} alt="" />
              </div>
              <p className={s.text31}>
                8,7 mil
              </p>
            </div>
          </div>
        </div>
        <div className={s.post}>
          <div className={s.cabecalho}>
            <div className={s.perfil} data-layer="perfil">
              <div className={s.avatar}>
                <img className={s.image} src={avatar4e1c2eIcon} alt="" />
              </div>
              <div className={s.nomes}>
                <p className={s.text26}>
                  lorem.ipsum
                </p>
                <p className={s.text27}>
                  @lorem · 2h
                </p>
              </div>
            </div>
          </div>
          <p className={s.text28}>
            Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.
          </p>
          <div className={s.reacoes}>
            <div className={s.reacao}>
              <div className={s.icone2}>
                <img className={s.image} src={icone29c404Icon} alt="" />
              </div>
              <p className={s.text29}>
                1,2 mil
              </p>
            </div>
            <div className={s.reacao}>
              <div className={s.icone3}>
                <img className={s.image} src={icone19250eIcon} alt="" />
              </div>
              <p className={s.text29}>
                84
              </p>
            </div>
            <div className={s.reacao}>
              <div className={s.icone4}>
                <img className={s.image} src={iconeE0b7d5Icon} alt="" />
              </div>
              <p className={s.text29}>
                31
              </p>
            </div>
          </div>
        </div>
        <div className={s.post}>
          <div className={s.cabecalho}>
            <div className={s.perfil} data-layer="perfil">
              <div className={s.avatar}>
                <img className={s.image} src={avatar4e1c2eIcon} alt="" />
              </div>
              <div className={s.nomes}>
                <p className={s.text26}>
                  lorem.ipsum
                </p>
                <p className={s.text27}>
                  @lorem · 2h
                </p>
              </div>
            </div>
          </div>
          <p className={s.text28}>
            Sed ut perspiciatis unde omnis iste natus.
          </p>
          <div className={s.imagem} />
          <div className={s.reacoes}>
            <div className={s.reacao}>
              <div className={s.icone2}>
                <img className={s.image} src={icone29c404Icon} alt="" />
              </div>
              <p className={s.text29}>
                1,2 mil
              </p>
            </div>
            <div className={s.reacao}>
              <div className={s.icone3}>
                <img className={s.image} src={icone19250eIcon} alt="" />
              </div>
              <p className={s.text29}>
                84
              </p>
            </div>
            <div className={s.reacao}>
              <div className={s.icone4}>
                <img className={s.image} src={iconeE0b7d5Icon} alt="" />
              </div>
              <p className={s.text29}>
                31
              </p>
            </div>
          </div>
        </div>
        <div className={s.post}>
          <div className={s.cabecalho}>
            <div className={s.perfil} data-layer="perfil">
              <div className={s.avatar}>
                <img className={s.image} src={avatar01fc2cIcon} alt="" />
              </div>
              <div className={s.nomes}>
                <p className={s.text26}>
                  lorem_ipsum.oficial
                </p>
                <p className={s.text27}>
                  @lorem · 2h
                </p>
              </div>
            </div>
          </div>
          <p className={s.text30}>
            <span className={s.box}>
              {"NEQUE PORRO "}
            </span>
            <span className={s.box2}>
              $%#@!
            </span>
            <span className={s.box}>
              {" QUISQUAM EST!!"}
            </span>
          </p>
          <div className={s.reacoes}>
            <div className={s.reacao}>
              <div className={s.icone3}>
                <img className={s.image} src={icone191616Icon} alt="" />
              </div>
              <p className={s.text31}>
                12,4 mil
              </p>
            </div>
            <div className={s.reacao}>
              <div className={s.icone3}>
                <img className={s.image} src={icone19250eIcon} alt="" />
              </div>
              <p className={s.text31}>
                3,1 mil
              </p>
            </div>
            <div className={s.reacao}>
              <div className={s.icone4}>
                <img className={s.image} src={iconeE0b7d5Icon} alt="" />
              </div>
              <p className={s.text31}>
                8,7 mil
              </p>
            </div>
          </div>
        </div>
        <div className={s.post}>
          <div className={s.cabecalho}>
            <div className={s.perfil} data-layer="perfil">
              <div className={s.avatar}>
                <img className={s.image} src={avatar4e1c2eIcon} alt="" />
              </div>
              <div className={s.nomes}>
                <p className={s.text26}>
                  lorem.ipsum
                </p>
                <p className={s.text27}>
                  @lorem · 2h
                </p>
              </div>
            </div>
          </div>
          <p className={s.text28}>
            Duis aute irure dolor in reprehenderit in voluptate velit esse.
          </p>
          <div className={s.reacoes}>
            <div className={s.reacao}>
              <div className={s.icone2}>
                <img className={s.image} src={icone29c404Icon} alt="" />
              </div>
              <p className={s.text29}>
                1,2 mil
              </p>
            </div>
            <div className={s.reacao}>
              <div className={s.icone3}>
                <img className={s.image} src={icone19250eIcon} alt="" />
              </div>
              <p className={s.text29}>
                84
              </p>
            </div>
            <div className={s.reacao}>
              <div className={s.icone4}>
                <img className={s.image} src={iconeE0b7d5Icon} alt="" />
              </div>
              <p className={s.text29}>
                31
              </p>
            </div>
          </div>
        </div>
        <div className={s.post}>
          <div className={s.cabecalho}>
            <div className={s.perfil} data-layer="perfil">
              <div className={s.avatar}>
                <img className={s.image} src={avatar4e1c2eIcon} alt="" />
              </div>
              <div className={s.nomes}>
                <p className={s.text26}>
                  lorem.ipsum
                </p>
                <p className={s.text27}>
                  @lorem · 2h
                </p>
              </div>
            </div>
          </div>
          <p className={s.text28}>
            Excepteur sint occaecat cupidatat non proident, sunt in culpa.
          </p>
          <div className={s.reacoes}>
            <div className={s.reacao}>
              <div className={s.icone2}>
                <img className={s.image} src={icone29c404Icon} alt="" />
              </div>
              <p className={s.text29}>
                1,2 mil
              </p>
            </div>
            <div className={s.reacao}>
              <div className={s.icone3}>
                <img className={s.image} src={icone19250eIcon} alt="" />
              </div>
              <p className={s.text29}>
                84
              </p>
            </div>
            <div className={s.reacao}>
              <div className={s.icone4}>
                <img className={s.image} src={iconeE0b7d5Icon} alt="" />
              </div>
              <p className={s.text29}>
                31
              </p>
            </div>
          </div>
        </div>
        <div className={s.post}>
          <div className={s.cabecalho}>
            <div className={s.perfil} data-layer="perfil">
              <div className={s.avatar}>
                <img className={s.image} src={avatar01fc2cIcon} alt="" />
              </div>
              <div className={s.nomes}>
                <p className={s.text26}>
                  lorem_ipsum.oficial
                </p>
                <p className={s.text27}>
                  @lorem · 2h
                </p>
              </div>
            </div>
          </div>
          <p className={s.text30}>
            <span className={s.box}>
              {"AT VERO EOS ET "}
            </span>
            <span className={s.box2}>
              &*#%@!
            </span>
            <span className={s.box}>
              {" ACCUSAMUS!!!"}
            </span>
          </p>
          <div className={s.reacoes}>
            <div className={s.reacao}>
              <div className={s.icone3}>
                <img className={s.image} src={icone191616Icon} alt="" />
              </div>
              <p className={s.text31}>
                12,4 mil
              </p>
            </div>
            <div className={s.reacao}>
              <div className={s.icone3}>
                <img className={s.image} src={icone19250eIcon} alt="" />
              </div>
              <p className={s.text31}>
                3,1 mil
              </p>
            </div>
            <div className={s.reacao}>
              <div className={s.icone4}>
                <img className={s.image} src={iconeE0b7d5Icon} alt="" />
              </div>
              <p className={s.text31}>
                8,7 mil
              </p>
            </div>
          </div>
        </div>
        <div className={s.post}>
          <div className={s.cabecalho}>
            <div className={s.perfil} data-layer="perfil">
              <div className={s.avatar}>
                <img className={s.image} src={avatar4e1c2eIcon} alt="" />
              </div>
              <div className={s.nomes}>
                <p className={s.text26}>
                  lorem.ipsum
                </p>
                <p className={s.text27}>
                  @lorem · 2h
                </p>
              </div>
            </div>
          </div>
          <p className={s.text28}>
            Nemo enim ipsam voluptatem quia voluptas.
          </p>
          <div className={s.imagem} />
          <div className={s.reacoes}>
            <div className={s.reacao}>
              <div className={s.icone2}>
                <img className={s.image} src={icone29c404Icon} alt="" />
              </div>
              <p className={s.text29}>
                1,2 mil
              </p>
            </div>
            <div className={s.reacao}>
              <div className={s.icone3}>
                <img className={s.image} src={icone19250eIcon} alt="" />
              </div>
              <p className={s.text29}>
                84
              </p>
            </div>
            <div className={s.reacao}>
              <div className={s.icone4}>
                <img className={s.image} src={iconeE0b7d5Icon} alt="" />
              </div>
              <p className={s.text29}>
                31
              </p>
            </div>
          </div>
        </div>
        <div className={s.post}>
          <div className={s.cabecalho}>
            <div className={s.perfil} data-layer="perfil">
              <div className={s.avatar}>
                <img className={s.image} src={avatar4e1c2eIcon} alt="" />
              </div>
              <div className={s.nomes}>
                <p className={s.text26}>
                  lorem.ipsum
                </p>
                <p className={s.text27}>
                  @lorem · 2h
                </p>
              </div>
            </div>
          </div>
          <p className={s.text28}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.
          </p>
          <div className={s.reacoes}>
            <div className={s.reacao}>
              <div className={s.icone2}>
                <img className={s.image} src={icone29c404Icon} alt="" />
              </div>
              <p className={s.text29}>
                1,2 mil
              </p>
            </div>
            <div className={s.reacao}>
              <div className={s.icone3}>
                <img className={s.image} src={icone19250eIcon} alt="" />
              </div>
              <p className={s.text29}>
                84
              </p>
            </div>
            <div className={s.reacao}>
              <div className={s.icone4}>
                <img className={s.image} src={iconeE0b7d5Icon} alt="" />
              </div>
              <p className={s.text29}>
                31
              </p>
            </div>
          </div>
        </div>
        <div className={s.post}>
          <div className={s.cabecalho}>
            <div className={s.perfil} data-layer="perfil">
              <div className={s.avatar}>
                <img className={s.image} src={avatar01fc2cIcon} alt="" />
              </div>
              <div className={s.nomes}>
                <p className={s.text26}>
                  lorem_ipsum.oficial
                </p>
                <p className={s.text27}>
                  @lorem · 2h
                </p>
              </div>
            </div>
          </div>
          <p className={s.text30}>
            <span className={s.box}>
              {"NAM LIBERO "}
            </span>
            <span className={s.box2}>
              #@!
            </span>
            <span className={s.box2}>
              %
            </span>
            <span className={s.box}>
              {" TEMPORE, CUM SOLUTA!!"}
            </span>
          </p>
          <div className={s.reacoes}>
            <div className={s.reacao}>
              <div className={s.icone3}>
                <img className={s.image} src={icone191616Icon} alt="" />
              </div>
              <p className={s.text31}>
                12,4 mil
              </p>
            </div>
            <div className={s.reacao}>
              <div className={s.icone3}>
                <img className={s.image} src={icone19250eIcon} alt="" />
              </div>
              <p className={s.text31}>
                3,1 mil
              </p>
            </div>
            <div className={s.reacao}>
              <div className={s.icone4}>
                <img className={s.image} src={iconeE0b7d5Icon} alt="" />
              </div>
              <p className={s.text31}>
                8,7 mil
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className={s.barraSuperior}>
        <p className={s.text32}>
          9:41
        </p>
        <p className={s.text33}>
          lorem
        </p>
        <div className={s.icone5}>
          <img className={s.image} src={icone3b212bIcon} alt="" />
        </div>
        <div className={s.icone6}>
          <img className={s.image} src={icone3b212bIcon} alt="" />
        </div>
      </div>
      <div className={s.barraInferior}>
        <div className={s.aba} />
        <div className={s.aba2} />
        <div className={s.aba3} />
        <div className={s.aba4} />
        <div className={s.aba5} />
      </div>
      <div className={s.indicador} />
    </div>
  );
}

/** Figma layer “Tela” (314:836) */
function Tela() {
  return (
    <div className={s.tela}>
      <TelaInicial />
      <AppSocial />
      <div className={s.toque} data-layer="toque" />
      <div className={s.toqueOnda} data-layer="toque-onda" />
    </div>
  );
}

/** Figma layer “Celular” (314:835) */
function Celular() {
  return (
    <div className={s.celular} data-layer="celular">
      <Tela />
    </div>
  );
}
