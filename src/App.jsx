import {
  Column,
  Content,
  Grid,
  Header,
  HeaderMenuButton,
  HeaderMenuItem,
  HeaderGlobalBar,
  HeaderName,
  HeaderNavigation,
  Link,
  SideNav,
  SideNavItems,
  SideNavLink,
  SkipToContent,
} from '@carbon/react';
import { Suspense, lazy, useEffect, useState } from 'react';
import { Carbon, Email } from '@carbon/icons-react';
import { contact, profile } from './content.js';
import folla600 from './assets/folla-600.webp';
import folla1200 from './assets/folla-1200.webp';
import { linkTo, sostituisci, usePath } from './router.js';
import { analizza, percorso } from './i18n/pagine.js';
import { impostaLingua, linguaPreferita } from './i18n/lingua.js';
import { SITO } from './i18n/sito.js';

// The game is a separate chunk: it loads only when the game page is opened.
const Posta = lazy(() => import('./posta/Posta.jsx'));
const Guida = lazy(() => import('./posta/Guida.jsx'));

function Home({ lingua }) {
  return (
    <header className="hero">
      <Grid className="hero__art">
        <Column sm={4} md={8} lg={16}>
          <h1 className="visually-hidden">{profile.site}</h1>
          <img
            className="hero__foto"
            src={folla1200}
            srcSet={`${folla600} 600w, ${folla1200} 1200w`}
            sizes="100vw"
            alt={SITO[lingua].fotoAlt}
            width="1200"
            height="1056"
            fetchPriority="high"
          />
        </Column>
      </Grid>
      <Grid>
        <Column sm={4} md={8} lg={16}>
          <p className="hero__tagline">{SITO[lingua].sottotitolo}</p>
        </Column>
      </Grid>
    </header>
  );
}

function Page({ title, children }) {
  return (
    <section className="page" aria-labelledby="page-title">
      <Grid>
        <Column sm={4} md={8} lg={16}>
          <h1 id="page-title" className="page__title">
            {title}
          </h1>
        </Column>
        <Column sm={4} md={8} lg={12}>
          {children}
        </Column>
      </Grid>
    </section>
  );
}

function ContactPage({ lingua }) {
  const t = SITO[lingua].contatti;
  return (
    <Page title={t.titolo}>
      <p className="prose contact__message">{t.messaggio}</p>
      <Link className="contact__link" href={`mailto:${contact.email}`} renderIcon={Email}>
        {contact.email}
      </Link>
    </Page>
  );
}

function PostaPage({ lingua }) {
  return (
    <Suspense fallback={<Page title={SITO[lingua].pagine.gioco}>{SITO[lingua].caricamento}</Page>}>
      <Posta />
    </Suspense>
  );
}

function GuidaPage({ lingua }) {
  return (
    <Suspense fallback={<Page title={SITO[lingua].pagine.guida}>{SITO[lingua].caricamento}</Page>}>
      <Guida />
    </Suspense>
  );
}

// The pages and their addresses are in src/i18n/pagine.js. Each address also
// needs an HTML file in dist/: scripts/pages.js writes them from the same list.
const COMPONENTI = { home: Home, gioco: PostaPage, guida: GuidaPage, contatti: ContactPage };
const NEL_MENU = ['gioco', 'guida', 'contatti'];

export default function App() {
  const path = usePath();
  const [menuOpen, setMenuOpen] = useState(false);
  const { lingua: dalPercorso, pagina } = analizza(path);

  // An address without a language (the root, /posta, an unknown one) leads to the
  // same page in the language the person prefers.
  const preferita = linguaPreferita();
  useEffect(() => {
    if (!dalPercorso) sostituisci(percorso(pagina ?? 'home', preferita));
  }, [dalPercorso, pagina, preferita]);

  const lingua = dalPercorso ?? preferita;
  impostaLingua(lingua); // before drawing: the texts of the game read it
  const t = SITO[lingua];
  const Current = COMPONENTI[pagina] ?? Home;

  useEffect(() => {
    document.title = NEL_MENU.includes(pagina) ? `${t.pagine[pagina]} \u00b7 ${profile.site}` : profile.site;
  }, [pagina, t]);

  const altra = t.cambiaLingua;
  const indirizzoAltra = percorso(pagina ?? 'home', altra.lingua);
  const scegliAltra = linkTo(indirizzoAltra, () => {
    impostaLingua(altra.lingua, { ricorda: true });
    setMenuOpen(false);
  });

  return (
    <>
      <Header aria-label={profile.site}>
        <SkipToContent>{t.saltaAlContenuto}</SkipToContent>
        {/* Carbon hides HeaderNavigation below the lg breakpoint (1056px):
            on smaller screens the pages live in the hamburger side nav. */}
        <HeaderMenuButton
          aria-label={menuOpen ? t.menu.chiudi : t.menu.apri}
          onClick={() => setMenuOpen(!menuOpen)}
          isActive={menuOpen}
          aria-expanded={menuOpen}
        />
        <HeaderName
          href={percorso('home', lingua)}
          prefix=""
          className="site-logo"
          aria-label={profile.site}
          onClick={linkTo(percorso('home', lingua), () => setMenuOpen(false))}
        >
          {/* Same Carbon icon as the favicon, followed by the word mark. */}
          <Carbon size={20} aria-hidden="true" />
          <span>TONIO</span>
        </HeaderName>
        <HeaderNavigation aria-label={t.menu.pagine}>
          {NEL_MENU.map((id) => (
            <HeaderMenuItem
              key={id}
              href={percorso(id, lingua)}
              isCurrentPage={id === pagina}
              onClick={linkTo(percorso(id, lingua))}
            >
              {t.pagine[id]}
            </HeaderMenuItem>
          ))}
        </HeaderNavigation>
        <HeaderGlobalBar>
          <a
            className="lingua-link"
            href={indirizzoAltra}
            hrefLang={altra.lingua}
            lang={altra.lingua}
            aria-label={altra.descrizione}
            title={altra.etichetta}
            onClick={scegliAltra}
          >
            {altra.sigla}
          </a>
        </HeaderGlobalBar>
        <SideNav
          aria-label={t.menu.laterale}
          expanded={menuOpen}
          isPersistent={false}
          onOverlayClick={() => setMenuOpen(false)}
        >
          <SideNavItems>
            {NEL_MENU.map((id) => (
              <SideNavLink
                key={id}
                href={percorso(id, lingua)}
                isActive={id === pagina}
                aria-current={id === pagina ? 'page' : undefined}
                onClick={linkTo(percorso(id, lingua), () => setMenuOpen(false))}
              >
                {t.pagine[id]}
              </SideNavLink>
            ))}
          </SideNavItems>
        </SideNav>
      </Header>

      <Content id="main-content" className="site-content">
        <div className="site-main" key={lingua}>
          <Current lingua={lingua} />
        </div>

        <footer className="footer">
          <Grid>
            <Column sm={4} md={8} lg={16}>
              <div className="footer__riga">
                <span>
                  © {new Date().getFullYear()} {profile.site}
                </span>
                {Current === Home && (
                  <span className="footer__credito">
                    {SITO[lingua].fotoCredito}{' '}
                    <a
                      href="https://commons.wikimedia.org/wiki/File:Az_Erzs%C3%A9bet_h%C3%ADd_avat%C3%A1s%C3%A1ra_v%C3%A1rakoz%C3%B3k._Fortepan_58550.jpg"
                      target="_blank"
                      rel="noreferrer"
                    >
                      {SITO[lingua].fotoAutore}
                    </a>
                    {' · '}
                    <a href="https://creativecommons.org/licenses/by-sa/3.0/" target="_blank" rel="noreferrer">
                      CC BY-SA 3.0
                    </a>
                  </span>
                )}
              </div>
            </Column>
          </Grid>
        </footer>
      </Content>
    </>
  );
}
