import {
  Column,
  Content,
  Grid,
  Header,
  HeaderMenuButton,
  HeaderMenuItem,
  HeaderName,
  HeaderNavigation,
  Link,
  SideNav,
  SideNavItems,
  SideNavLink,
  SkipToContent,
} from '@carbon/react';
import { Suspense, lazy, useEffect, useState } from 'react';
import { Carbon, Download, Email } from '@carbon/icons-react';
import { contact, download, profile } from './content.js';
import { linkTo, usePath } from './router.js';

// The game is a separate chunk: it loads only when /posta is opened.
const Posta = lazy(() => import('./posta/Posta.jsx'));

function Home() {
  return (
    <header className="hero">
      <Grid>
        <Column sm={4} md={8} lg={16}>
          <h1 className="hero__name">
            <span className="visually-hidden">{profile.site}</span>
            <pre className="hero__ascii-art" aria-hidden="true">
              {profile.asciiArt}
            </pre>
          </h1>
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

function ToolsPage() {
  return (
    <Page title="Tools">
      <p className="prose download__name">PostgresFx {download.version}</p>
      <p className="prose download__description">{download.description}</p>
      {download.files.map((file) => (
        <p key={file.href} className="download__file">
          <Link className="download__link" href={file.href} renderIcon={Download}>
            {file.label}
          </Link>
        </p>
      ))}
    </Page>
  );
}

function ContactPage() {
  return (
    <Page title="Contact">
      <p className="prose contact__message">{contact.message}</p>
      <Link
        className="contact__link"
        href={`mailto:${contact.email}`}
        renderIcon={Email}
      >
        {contact.email}
      </Link>
    </Page>
  );
}

function PostaPage() {
  return (
    <Suspense fallback={<Page title="Posta">Loading…</Page>}>
      <Posta />
    </Suspense>
  );
}

// Every path here also needs an HTML file in dist/: see scripts/pages.js.
const PAGES = [
  { path: '/tools', label: 'Tools', component: ToolsPage },
  { path: '/posta', label: 'Posta', component: PostaPage },
  { path: '/contact', label: 'Contact', component: ContactPage },
];

export default function App() {
  const path = usePath();
  const [menuOpen, setMenuOpen] = useState(false);
  const page = PAGES.find((p) => p.path === path);
  const Current = page ? page.component : Home;

  useEffect(() => {
    document.title = page ? `${page.label} · ${profile.site}` : profile.site;
  }, [page]);

  return (
    <>
      <Header aria-label={profile.site}>
        <SkipToContent />
        {/* Carbon hides HeaderNavigation below the lg breakpoint (1056px):
            on smaller screens the pages live in the hamburger side nav. */}
        <HeaderMenuButton
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMenuOpen(!menuOpen)}
          isActive={menuOpen}
          aria-expanded={menuOpen}
        />
        <HeaderName
          href="/"
          prefix=""
          className="site-logo"
          aria-label={profile.site}
          onClick={linkTo('/', () => setMenuOpen(false))}
        >
          {/* Same Carbon icon as the favicon, followed by the word mark. */}
          <Carbon size={20} aria-hidden="true" />
          <span>TONIO</span>
        </HeaderName>
        <HeaderNavigation aria-label="Pages">
          {PAGES.map((p) => (
            <HeaderMenuItem
              key={p.path}
              href={p.path}
              isCurrentPage={p.path === path}
              onClick={linkTo(p.path)}
            >
              {p.label}
            </HeaderMenuItem>
          ))}
        </HeaderNavigation>
        <SideNav
          aria-label="Pages"
          expanded={menuOpen}
          isPersistent={false}
          onOverlayClick={() => setMenuOpen(false)}
        >
          <SideNavItems>
            {PAGES.map((p) => (
              <SideNavLink
                key={p.path}
                href={p.path}
                isActive={p.path === path}
                aria-current={p.path === path ? 'page' : undefined}
                onClick={linkTo(p.path, () => setMenuOpen(false))}
              >
                {p.label}
              </SideNavLink>
            ))}
          </SideNavItems>
        </SideNav>
      </Header>

      <Content id="main-content" className="site-content">
        <div className="site-main">
          <Current />
        </div>

        <footer className="footer">
          <Grid>
            <Column sm={4} md={8} lg={16}>
              © {new Date().getFullYear()} {profile.site}
            </Column>
          </Grid>
        </footer>
      </Content>
    </>
  );
}
