"use client";

import { useEffect, useState } from "react";

const links = [
  ["About", "about"],
  ["Hotel", "hotel"],
  ["Spa", "spa"],
  ["Studio", "studio"],
];

export default function SiteHeader() {
  const [active, setActive] = useState("");

  useEffect(() => {
    const sections = document.querySelectorAll("[data-nav-section]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-12% 0px -72% 0px", threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="site-header">
      <div className="header-main">
        <a className="brand-link" href="#top" aria-label="Maja, back to top">
          <img
            src="/images/maja-logo.svg"
            alt="Maja"
            width="1374"
            height="670"
            loading="eager"
            fetchPriority="high"
            className="header-logo"
          />
        </a>
        <nav className="primary-nav" aria-label="Main navigation">
          {links.map(([label, id]) => (
            <a
              key={id}
              href={`#${id}`}
              aria-current={active === id ? "location" : undefined}
              onClick={() => setActive(id)}
            >
              {label}
            </a>
          ))}
        </nav>
        <a className="button header-book" href="#book">
          Book
        </a>
      </div>
    </header>
  );
}
