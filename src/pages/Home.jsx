import { FooterFull } from '../components/Footer';
import '../styles/home.css';

import hero960 from '../ressources/web/photo14-960.webp';
import hero1440 from '../ressources/web/photo14-1440.webp';
import hero1920 from '../ressources/web/photo14-1920.webp';
import robeRayee640 from '../ressources/web/photo5-640.webp';
import robeRayee1080 from '../ressources/web/photo5-1080.webp';
import robeOrange640 from '../ressources/web/photo6-640.webp';
import robeOrange1080 from '../ressources/web/photo6-1080.webp';
import robeViolette640 from '../ressources/web/photo7-640.webp';
import robeViolette1080 from '../ressources/web/photo7-1080.webp';
import veste640 from '../ressources/web/photo8-640.webp';
import veste1080 from '../ressources/web/photo8-1080.webp';
import bob640 from '../ressources/web/photo11-640.webp';
import bob1080 from '../ressources/web/photo11-1080.webp';
import maille640 from '../ressources/web/photo10-640.webp';
import maille1080 from '../ressources/web/photo10-1080.webp';
import chouchou640 from '../ressources/web/photo13-640.webp';
import chouchou1080 from '../ressources/web/photo13-1080.webp';
import monogram from '../ressources/web/monogram-ink.png';

// Les familles de pièces, chacune portée par une de vos photos.
const categories = [
  { name: 'Robes', src: robeOrange1080, srcSet: `${robeOrange640} 640w, ${robeOrange1080} 1080w`, alt: 'Robe longue en crochet à rayures orange, rose et jaune, portée', position: '50% 40%' },
  { name: 'Ensembles', src: robeViolette1080, srcSet: `${robeViolette640} 640w, ${robeViolette1080} 1080w`, alt: 'Ensemble violet en crochet, haut dos nu et jupe à volants', position: '50% 35%' },
  { name: 'Hauts et vestes', src: veste1080, srcSet: `${veste640} 640w, ${veste1080} 1080w`, alt: 'Chemise en crochet à motifs rose et bordeaux, sur un cintre', position: '50% 40%' },
  { name: 'Accessoires', src: bob1080, srcSet: `${bob640} 640w, ${bob1080} 1080w`, alt: 'Bob en crochet orange et rose tenu à la main', position: '50% 45%' },
];

// Les pièces signature. Les noms et les prix sont ceux du site
// d'origine ; à aligner avec src/data.js (la page Collection porte
// d'autres noms pour les mêmes prix).
const creations = [
  {
    id: 'robe-crochet-ivoire',
    name: 'Robe Ivoire',
    subtitle: 'Pièce faite main',
    price: 15000,
    tag: 'Nouveauté',
    material: 'crochet',
  },
  {
    id: 'top-crochet-elegant',
    name: 'Top Crochet Élégant',
    subtitle: 'Pièce faite main',
    price: 8000,
    tag: 'Best-seller',
    material: 'crochet',
  },
  {
    id: 'ensemble-deux-pieces',
    name: 'Ensemble Deux Pièces',
    subtitle: 'Pièce faite main',
    price: 20000,
    tag: 'Édition limitée',
    material: 'crochet',
  },
  {
    id: 'sac-wax-tresse',
    name: 'Sac Wax Tressé',
    subtitle: 'Accessoire fait main',
    price: 12000,
    tag: 'Accessoire',
    material: 'wax',
  },
];

// Les photos de l'atelier : les vôtres, au format WebP.
const atelierPhotos = [
  {
    src: maille1080,
    srcSet: `${maille640} 640w, ${maille1080} 1080w`,
    alt: 'Gros plan sur une pièce en crochet vert, blanc et brun, en cours de réalisation',
    caption: 'Une pièce en cours, maille après maille.',
    position: '50% 50%',
  },
  {
    src: robeRayee1080,
    srcSet: `${robeRayee640} 640w, ${robeRayee1080} 1080w`,
    alt: 'Robe longue en crochet à rayures rouges, jaunes, vertes et noires, sur un mannequin',
    caption: 'Robe longue en crochet à rayures rouges, jaunes, vertes et noires.',
    position: '50% 40%',
  },
  {
    src: chouchou1080,
    srcSet: `${chouchou640} 640w, ${chouchou1080} 1080w`,
    alt: 'Chouchou en crochet violet porté dans des tresses',
    caption: 'Chouchou en crochet violet.',
    position: '50% 45%',
  },
];

const craftValues = [
  { title: 'Fait main, pièce par pièce', desc: 'Chaque maille est travaillée à la main, sans exception.' },
  { title: 'Matières choisies, durables', desc: 'Des fils sélectionnés pour leur qualité et leur tenue dans le temps.' },
  { title: 'Séries limitées, uniques', desc: "Peu d’exemplaires, jamais de production de masse." },
];

// Chiffres repris tels quels du site d'origine : à vérifier.
const figures = [
  { value: '100 %', label: 'Fait main' },
  { value: '4,9', label: 'Note moyenne' },
  { value: '+200', label: 'Clientes conquises' },
];

// Témoignages repris tels quels du site d'origine : à vérifier.
const testimonialsData = [
  { text: "Les créations de Nice Création sont incroyables ! Raffinées, élégantes, et faites avec amour.", author: 'Aïcha B.' },
  { text: "Commande reçue très rapidement. Service top et qualité parfaitement au rendez-vous. Je recommande !", author: 'Mariam T.' },
  { text: "Un cadeau pour ma compagne qui a fait sensation. Le souci du détail est impressionnant.", author: 'Kévin A.' },
  { text: "Ma robe sur mesure est exactement ce que j’avais imaginé, en encore mieux. Une vraie pépite béninoise.", author: 'Fatou D.' },
];

const processSteps = [
  { title: 'Choisir', sub: 'Collection ou sur-mesure' },
  { title: 'Personnaliser', sub: 'Taille, couleur, mesures' },
  { title: 'Livrer', sub: 'Création soigneusement emballée' },
];

const formatPrice = (n) => `${n.toLocaleString('fr-FR')} FCFA`;

export default function Home({ goTo, addToCart }) {
  const handleAddToCart = (product) => {
    if (!addToCart) {
      console.error("La fonction addToCart n'est pas disponible.");
      return;
    }
    addToCart({
      ...product,
      taille: '',
      couleur: '',
      couleurAutre: '',
      notes: '',
      quantity: 1,
    });
    goTo('commander');
  };

  // "Commencer mon projet" : renvoie vers Commander et ouvre directement
  // la zone de description de création spéciale.
  const startSpecialProject = () => {
    goTo('commander');
    window.setTimeout(() => {
      window.dispatchEvent(new Event('open-special-request'));
    }, 50);
  };

  return (
    <div className="page active home" id="page-accueil">

      {/* ================= HERO (Ledge) ================= */}
      <section className="h-hero" aria-labelledby="h-hero-title">
        <img
          className="h-hero-img"
          src={hero1440}
          srcSet={`${hero960} 960w, ${hero1440} 1440w, ${hero1920} 1920w`}
          sizes="100vw"
          width="1920"
          height="2560"
          alt="Une cliente assise au soleil, en ensemble et bob en crochet turquoise"
          fetchpriority="high"
        />
        <div className="h-hero-scrim" aria-hidden="true"></div>
        <div className="container h-hero-inner">
          <h1 id="h-hero-title">L’art du fait main, réinventé.</h1>
          <p className="lead h-hero-lead">
            Créations faites main au Bénin. Des pièces singulières, pensées pour durer.
          </p>
          <div className="h-hero-actions">
            <button type="button" className="nc-btn nc-btn--primary" onClick={() => goTo('collection')}>
              Découvrir la collection
            </button>
          </div>
        </div>
      </section>

      {/* ================= NOS CRÉATIONS (catégories) ================= */}
      <section className="h-section h-cats" aria-labelledby="h-cats-title">
        <div className="container">
          <div className="h-head h-head--rule">
            <h2 id="h-cats-title">Nos créations</h2>
          </div>
          <ul className="h-cats-grid">
            {categories.map((c) => (
              <li className="h-cat" key={c.name}>
                <button type="button" className="h-cat-link" onClick={() => goTo('collection')}>
                  <span className="photo h-cat-photo">
                    <img
                      src={c.src}
                      srcSet={c.srcSet}
                      sizes="(min-width: 60rem) 22vw, 50vw"
                      width="1080"
                      height="1440"
                      alt={c.alt}
                      loading="lazy"
                      style={{ objectPosition: c.position }}
                    />
                  </span>
                  <span className="h-cat-foot">
                    <span className="h-cat-name">{c.name}</span>
                    <span className="h-cat-more">Découvrir</span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ================= LES PIÈCES SIGNATURE (grille produits) ================= */}
      <section className="h-section h-pieces" aria-labelledby="h-pieces-title">
        <div className="container">
          <div className="h-head h-head--rule">
            <h2 id="h-pieces-title">Les pièces signature</h2>
            <button type="button" className="link-btn" onClick={() => goTo('collection')}>
              Voir toute la collection
            </button>
          </div>

          <ul className="h-products">
            {creations.map((c, i) => (
              <li className="h-product" key={c.id}>
                <div className={`h-product-media tone-${i % 3}`} data-slot={`produit-${c.id}`}>
                  {/* Emplacement photo : remplacer le monogramme par la photo de la pièce. */}
                  <img src={monogram} alt="" className="h-product-mark" width="96" height="96" />
                  <span className="h-product-tag">{c.tag}</span>
                </div>
                <h3 className="h-product-name">{c.name}</h3>
                <p className="h-product-price num">{formatPrice(c.price)}</p>
                <button
                  type="button"
                  className="link-btn"
                  aria-label={`Commander ${c.name}`}
                  onClick={() => handleAddToCart(c)}
                >
                  Commander
                </button>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ================= L'ATELIER (Feature Stack) ================= */}
      <section className="h-section h-atelier" aria-labelledby="h-atelier-title">
        <div className="container h-atelier-grid">
          <div className="h-atelier-pane">
            <h2 id="h-atelier-title">Un savoir-faire sans compromis</h2>
            <p className="lead h-atelier-quote">« Chaque pièce est unique. Comme vous. »</p>

            <dl className="h-values">
              {craftValues.map((v) => (
                <div className="h-value" key={v.title}>
                  <dt>{v.title}</dt>
                  <dd>{v.desc}</dd>
                </div>
              ))}
            </dl>

            <a
              className="link"
              href="https://www.instagram.com/nice.creation1?igsh=Z3AxdHhsaHE4Mjdv"
              target="_blank"
              rel="noreferrer"
            >
              @nice.creation1 sur Instagram
            </a>
          </div>

          <div className="h-atelier-photos">
            {atelierPhotos.map((p, i) => (
              <figure className="h-atelier-item" key={p.src}>
                <div className="photo h-atelier-photo" data-slot={`atelier-${i + 1}`} data-alt={p.alt}>
                  <img
                    src={p.src}
                    srcSet={p.srcSet}
                    sizes="(min-width: 60rem) 40vw, 100vw"
                    width="1080"
                    height="1440"
                    alt=""
                    loading="lazy"
                    style={{ objectPosition: p.position }}
                  />
                </div>
                <figcaption className="h-caption">{p.caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ================= SUR MESURE (bande indigo) ================= */}
      <section className="h-band band--indigo" id="suremesure-section" aria-labelledby="h-sur-mesure-title">
        <div className="container h-band-grid">
          <div>
            <h2 id="h-sur-mesure-title">Créez votre pièce</h2>
            <p className="lead">Imaginez-la. Nous la crochetons.</p>
          </div>
          <div className="h-band-body">
            <ul className="h-questions">
              <li>Une couleur particulière ?</li>
              <li>Une taille spécifique ?</li>
              <li>Une inspiration à transformer en création ?</li>
            </ul>
            <button type="button" className="nc-btn nc-btn--on-band" onClick={startSpecialProject}>
              Commencer mon projet
            </button>
          </div>
        </div>
      </section>

      {/* ================= QUI NOUS SOMMES ================= */}
      <section className="h-section h-about" id="apropos-section" aria-labelledby="h-about-title">
        <div className="container h-about-grid">
          <h2 id="h-about-title" className="h-about-label">Qui nous sommes</h2>
          <div className="h-about-body">
            <p className="h-statement">Née d’une ambition, devenue un savoir-faire.</p>
            <p className="lead">
              Nice Création est une marque béninoise qui transforme le crochet
              en pièces contemporaines, élégantes et singulières.
            </p>
            <button type="button" className="link-btn" onClick={() => goTo('histoire')}>
              Notre histoire
            </button>
          </div>
        </div>
      </section>

      {/* ================= FORMATIONS ================= */}
      <section className="h-section h-formations" aria-labelledby="h-formations-title">
        <div className="container h-rows-grid">
          <div className="h-rows-head">
            <h2 id="h-formations-title">Formations</h2>
            <p className="lead">Transmettre le savoir-faire.</p>
          </div>
          <div className="h-rows-body">
            <p className="h-rows-intro">
              Apprenez le crochet à votre rythme, de l’initiation au niveau avancé.
            </p>
            <ul className="h-rows">
              <li><span className="h-row-title">Formations à Cotonou</span></li>
              <li><span className="h-row-title">Formations en ligne</span></li>
            </ul>
            <button type="button" className="nc-btn nc-btn--quiet" onClick={() => goTo('formations')}>
              Découvrir les formations
            </button>
          </div>
        </div>
      </section>

      {/* ================= CE QU'ON EN DIT ================= */}
      <section className="h-section h-voices" aria-labelledby="h-voices-title">
        <div className="container">
          <h2 id="h-voices-title">Ce qu’on en dit</h2>

          <dl className="h-figures">
            {figures.map((f) => (
              <div className="h-figure" key={f.label}>
                <dt>{f.label}</dt>
                <dd className="num">{f.value}</dd>
              </div>
            ))}
          </dl>

          <ul className="h-quotes">
            {testimonialsData.map((t) => (
              <li key={t.author}>
                <figure className="h-quote">
                  <blockquote>
                    <p>« {t.text.replace(/ ([!?:;])/g, '\u00a0$1')} »</p>
                  </blockquote>
                  <figcaption>{t.author}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ================= PROCESSUS DE COMMANDE ================= */}
      <section className="h-section h-process" aria-labelledby="h-process-title">
        <div className="container">
          <h2 id="h-process-title">Le processus de commande</h2>
          <ol className="h-steps">
            {processSteps.map((s) => (
              <li key={s.title}>
                <h3>{s.title}</h3>
                <p>{s.sub}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <FooterFull goTo={goTo} />
    </div>
  );
}
