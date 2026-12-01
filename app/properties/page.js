import Link from "next/link";

const properties = [
  { name: "Maja Hotel", href: "/", detail: "Hotel, spa and studio in Canggu" },
  {
    name: "Belajar Bali",
    href: "https://belajarbali.com/",
    detail: "Visit the original Belajar Bali website",
  },
  {
    name: "Seseh Homes",
    href: "https://www.instagram.com/sesehhomes/",
    detail: "Visit Seseh Homes on Instagram",
  },
  {
    name: "House of Creations Bali",
    href: "https://www.instagram.com/houseofcbali/",
    detail: "Visit House of Creations Bali on Instagram",
  },
];

export const metadata = {
  title: "Properties — Maja",
  alternates: { canonical: "/properties" },
};

export default function PropertiesPage() {
  return (
    <main className="utility-page" id="main-content">
      <Link className="utility-back" href="/" prefetch={false}>
        Back to Maja
      </Link>
      <h1>Properties</h1>
      <div className="property-list">
        {properties.map((property) =>
          property.href.startsWith("/") ? (
            <Link key={property.name} href={property.href} prefetch={false}>
              <span>{property.name}</span>
              <span>{property.detail}</span>
            </Link>
          ) : (
            <a key={property.name} href={property.href} aria-label={`${property.name}, external site`}>
              <span>{property.name}</span>
              <span>{property.detail}</span>
            </a>
          ),
        )}
      </div>
    </main>
  );
}
