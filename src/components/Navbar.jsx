import { useEffect, useState } from 'react';
import logo from "../ressources/web/monogram-nuit.png";
import { WHATSAPP_NUMBER } from '../data';

// Nav desktop : "À propos" pointe vers la page dédiée ("histoire"),
// comme "Notre histoire" dans le menu mobile. "Commander" est sorti de
// la liste : il devient l'action de la barre, à droite.
const LINKS = [
  { id: 'accueil', label: 'Accueil' },
  { id: 'histoire', label: 'À propos' },
  { id: 'formations', label: 'Formations' },
  { id: 'collection', label: 'Collection' },
];

// Menu plein écran (mobile).
const FULL_MENU = [
  { id: 'accueil', label: 'Accueil' },
  { id: 'histoire', label: 'Notre histoire' },
  { id: 'collection', label: 'Collection' },
  { id: 'formations', label: 'Formations' },
  { id: 'commander', label: 'Commander' },
];

const IconInstagram = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
    <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
  </svg>
);
const IconWhatsapp = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 2.9a9.1 9.1 0 0 0-7.85 13.7L3 21.1l4.6-1.2A9.1 9.1 0 1 0 12 2.9Zm0 1.8a7.3 7.3 0 0 1 6.32 10.98l-.2.34.9 3.28-3.36-.88-.33.2A7.3 7.3 0 1 1 12 4.7Zm-2.7 3.5c-.18 0-.47.07-.72.34-.24.27-.94.9-.94 2.2 0 1.3.96 2.55 1.1 2.72.13.18 1.87 2.98 4.6 4.06 2.28.9 2.74.72 3.24.68.5-.05 1.6-.65 1.83-1.28.22-.63.22-1.17.15-1.28-.06-.1-.24-.17-.5-.3-.26-.13-1.6-.79-1.85-.88-.24-.1-.42-.13-.6.13-.17.27-.68.88-.83 1.06-.15.18-.3.2-.57.07-.26-.13-1.1-.4-2.1-1.3-.78-.68-1.3-1.53-1.46-1.8-.15-.26-.02-.4.11-.54.12-.12.27-.3.4-.46.13-.15.18-.26.27-.44.09-.17.05-.33-.02-.46-.07-.13-.6-1.46-.83-2-.22-.53-.44-.46-.6-.47h-.5Z" />
  </svg>
);
const IconTiktok = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M16.8 3h-2.6v12.2a2.7 2.7 0 1 1-2.2-2.66v-2.62a5.3 5.3 0 1 0 4.8 5.28V9.1c1 .7 2.2 1.1 3.4 1.1V7.6c-1.86 0-3.4-1.28-3.4-2.9V3Z" />
  </svg>
);

export default function Navbar({ page, goTo, cartCount = 0, onCartClick }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const activeSection = page;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Empêche le scroll du body pendant que le menu plein écran est ouvert.
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  // Échap ferme le menu mobile.
  useEffect(() => {
    if (!mobileOpen) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') setMobileOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileOpen]);

  const scrollToSection = (sectionId) => {
    if (page === 'accueil') {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }

    goTo('accueil');

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
  };

  const handleNav = (id) => {
    setMobileOpen(false);

    if (id === 'suremesure') {
      scrollToSection('suremesure-section');
      return;
    }

    goTo(id);
  };

  const handleCartClick = () => {
    setMobileOpen(false);
    if (onCartClick) {
      onCartClick();
    } else {
      goTo('commander');
    }
  };

  const isActive = (id) => activeSection === id;

  return (
    <>
      <nav className={`site-nav${scrolled ? ' scrolled' : ''}`} aria-label="Navigation principale">
        <div className="sn-inner">
          <a
            href="#"
            className="sn-brand"
            aria-label="Nice Création, accueil"
            onClick={(e) => { e.preventDefault(); handleNav('accueil'); }}
          >
            <img src={logo} alt="" width="150" height="81" />
          </a>

          <ul className="sn-links">
            {LINKS.map((l) => (
              <li key={l.id}>
                <a
                  href="#"
                  className={isActive(l.id) ? 'active' : ''}
                  aria-current={isActive(l.id) ? 'page' : undefined}
                  onClick={(e) => { e.preventDefault(); handleNav(l.id); }}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="sn-actions">
            <a
              href="#"
              className={`sn-order${isActive('commander') ? ' active' : ''}`}
              aria-current={isActive('commander') ? 'page' : undefined}
              onClick={(e) => { e.preventDefault(); handleNav('commander'); }}
            >
              Commander
            </a>

            <button
              type="button"
              className="sn-cart"
              aria-label={cartCount > 0 ? `Voir mon panier, ${cartCount} pièce${cartCount > 1 ? 's' : ''}` : 'Voir mon panier'}
              onClick={handleCartClick}
            >
              <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.6" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M3 4h2l2.4 12.4a2 2 0 0 0 2 1.6h7.2a2 2 0 0 0 2-1.6L21 8H6" strokeLinecap="round" strokeLinejoin="round" />
                <circle cx="9.5" cy="20.5" r="1.4" />
                <circle cx="17.5" cy="20.5" r="1.4" />
              </svg>
              {cartCount > 0 && <span className="sn-cart-count" aria-hidden="true">{cartCount}</span>}
            </button>

            <button
              type="button"
              className={`sn-menu${mobileOpen ? ' open' : ''}`}
              aria-label={mobileOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
              aria-expanded={mobileOpen}
              aria-controls="sn-fullmenu"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              <span aria-hidden="true"></span><span aria-hidden="true"></span>
            </button>
          </div>
        </div>
      </nav>

      {/* Menu plein écran (mobile) */}
      {mobileOpen && (
        <div className="sn-fullmenu" id="sn-fullmenu">
          <ul className="sn-fullmenu-links">
            {FULL_MENU.map((l) => (
              <li key={l.id}>
                <a
                  href="#"
                  aria-current={isActive(l.id) ? 'page' : undefined}
                  onClick={(e) => { e.preventDefault(); handleNav(l.id); }}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="sn-fullmenu-socials">
            <a href="https://www.instagram.com/nice.creation1?igsh=Z3AxdHhsaHE4Mjdv" aria-label="Instagram" target="_blank" rel="noreferrer"><IconInstagram /></a>
            <a href={`https://wa.me/${WHATSAPP_NUMBER}`} aria-label="WhatsApp" target="_blank" rel="noreferrer"><IconWhatsapp /></a>
            <a href="https://www.tiktok.com/@nicecrochet0?_r=1&_t=ZS-97t2LsEUaTF" aria-label="TikTok" target="_blank" rel="noreferrer"><IconTiktok /></a>
          </div>
        </div>
      )}
    </>
  );
}
