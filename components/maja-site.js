import Link from "next/link";
import ResponsiveImage from "@/components/responsive-image";
import SiteHeader from "@/components/site-header";
import StayPlanner from "@/components/stay-planner";

export default function MajaSite() {
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main-content" tabIndex="-1">
        <section id="top" className="hero" aria-labelledby="hero-title">
          <div className="hero-visual">
            <div className="hero-media" data-hero-media>
              <ResponsiveImage
                name="hero"
                alt="A quiet pool ritual at Maja Canggu"
                sizes="100vw"
                priority
              />
            </div>
          </div>
          <div className="hero-band">
            <h1 id="hero-title" data-hero-rise>
              Hotel, spa & studio
            </h1>
            <p className="lead" data-hero-rise>
              A Mediterranean hideaway in Canggu for stays, rest and movement.
            </p>
            <a className="button" href="#book" data-hero-rise>
              Plan your stay
            </a>
          </div>
        </section>

        <section id="about" data-nav-section className="about screen-section section-anchor">
          <div className="section-head" data-reveal-group>
            <h2 data-reveal>Romanticize your life</h2>
            <p className="lead" data-reveal>
              An oasis for beautiful stays, restorative rituals and mindful movement in busy Canggu.
            </p>
          </div>
          <div className="about-board">
            <div className="about-wide image-frame" data-image-frame>
              <ResponsiveImage
                name="hero"
                alt="A quiet pool ritual at Maja Canggu"
                sizes="(max-width: 760px) 100vw, 66vw"
              />
            </div>
            <div className="about-tall image-frame" data-image-frame>
              <ResponsiveImage
                name="ritual"
                alt="Maja’s restorative spa ritual"
                sizes="(max-width: 760px) 50vw, 33vw"
              />
            </div>
            <div className="about-note" data-reveal-group>
              <p className="lead" data-reveal>Stay well. Feel restored. Move freely.</p>
              <p data-reveal>Three experiences share one quiet Canggu hideaway.</p>
            </div>
          </div>
        </section>

        <section id="hotel" data-nav-section className="hotel screen-section section-anchor">
          <div className="section-head" data-reveal-group>
            <h2 data-reveal>Hotel</h2>
            <p className="lead" data-reveal>
              An unforgettable Bali stay, born from sketches in a notebook and tucked quietly into
              Canggu.
            </p>
          </div>
          <div className="hotel-board">
            <div className="hotel-photo image-frame" data-image-frame>
              <ResponsiveImage
                name="hotel"
                alt="The tropical pool and Mediterranean arches at Maja Hotel"
                sizes="(max-width: 760px) 100vw, 66vw"
              />
            </div>
            <div className="hotel-details" data-reveal-group>
              <ul className="experience-list" aria-label="Hotel highlights" data-reveal>
                <li>Mediterranean architecture</li>
                <li>Tropical surroundings</li>
                <li>Quiet suites and a tropical pool</li>
              </ul>
              <a className="button" href="#book" data-reveal>
                Plan your stay
              </a>
            </div>
          </div>
        </section>

        <section id="spa" data-nav-section className="spa section-anchor">
          <div className="spa-board">
            <div className="spa-copy" data-reveal-group>
              <h2 data-reveal>Spa</h2>
              <p className="lead" data-reveal>
                A beautiful sanctuary for thoughtful treatments, deep rest and feeling incredible.
              </p>
              <nav className="spa-links" aria-label="Spa enquiries" data-reveal>
                <a id="spa-massages" href="#book">Massages</a>
                <a id="spa-facials" href="#book">Facials</a>
                <a id="spa-body" href="#book">Body rituals</a>
                <a id="spa-membership" href="#book">Memberships</a>
              </nav>
              <a className="button" href="#book" data-reveal>
                Request a spa visit
              </a>
            </div>
            <figure className="spa-ritual spa-figure" data-image-frame>
              <ResponsiveImage
                name="ritual"
                alt="A restorative hands-on Maja spa treatment"
                sizes="(max-width: 760px) 50vw, 33vw"
              />
            </figure>
            <figure className="spa-detail spa-figure" data-image-frame>
              <ResponsiveImage
                name="spa"
                alt="A refreshing rain shower ritual at Maja Spa"
                sizes="(max-width: 760px) 50vw, 33vw"
              />
            </figure>
          </div>
        </section>

        <section id="studio" data-nav-section className="studio section-anchor">
          <div className="studio-stage">
            <div className="studio-copy" data-reveal-group>
              <h2 data-reveal>Studio</h2>
              <p className="lead" data-reveal>
                Pilates, yoga flows and creative gatherings at your own pace.
              </p>
              <div className="studio-modes" data-reveal>
                <p>Pilates & yoga flows</p>
                <p>Movie nights, painting workshops & weekly events</p>
                <p>Memberships & studio rental</p>
              </div>
              <a className="button" href="#book" data-reveal>
                Plan a studio visit
              </a>
            </div>
            <div className="studio-frame" data-studio-frame>
              <div className="studio-image" data-studio-image>
                <ResponsiveImage
                  name="movement"
                  alt="A guided movement class at Maja Studio"
                  sizes="(max-width: 760px) 50vw, 66vw"
                />
              </div>
              <div className="studio-image" data-studio-image>
                <ResponsiveImage
                  name="studio"
                  alt="A Pilates session inside Maja Studio"
                  sizes="(max-width: 760px) 50vw, 66vw"
                />
              </div>
            </div>
          </div>
        </section>

        <section id="book" data-nav-section className="book section-anchor">
          <div className="book-board">
            <div className="book-copy" data-reveal-group>
              <h2 data-reveal>Plan your Maja stay</h2>
              <p className="lead" data-reveal>
                Stay a little longer. Leave feeling incredible.
              </p>
              <div className="book-image image-frame" data-image-frame>
                <ResponsiveImage
                  name="hotel"
                  alt="The pool and Mediterranean arches at Maja Hotel"
                  sizes="(max-width: 760px) 100vw, 33vw"
                />
              </div>
              <p className="book-location" data-reveal>Hotel, spa & studio in Canggu, Bali.</p>
            </div>
            <StayPlanner />
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-main">
          <a className="footer-brand" href="#top" aria-label="Maja, back to top">
            <img src="/images/maja-logo.svg" alt="Maja" width="1374" height="670" loading="lazy" />
          </a>
          <nav className="footer-nav" aria-label="Footer navigation">
            <a href="#about">About Maja</a>
            <a href="#hotel">Hotel</a>
            <a href="#spa">Spa</a>
            <a href="#studio">Studio</a>
            <Link href="/properties" prefetch={false}>Properties</Link>
            <a href="https://www.thisismaja.com/hotel/terms-and-conditions">Terms, original site</a>
          </nav>
        </div>
        <div className="footer-base">
          <span>© Maja {new Date().getFullYear()}</span>
          <span>Canggu, Bali</span>
        </div>
      </footer>
    </>
  );
}
