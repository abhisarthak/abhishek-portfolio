import Link from "next/link";

export default function Navbar() {
  const links = [
    { label: "About", href: "/#about" },
    { label: "Expertise", href: "/#expertise" },
    { label: "Experience", href: "/#experience" },
    { label: "Projects", href: "/#projects" },
    { label: "Education", href: "/#education" },
  ];

  return (
    <header className="site-header">
      <nav
        className="container navigation"
        aria-label="Main navigation"
      >
        <Link href="/" className="brand">
          AK<span>.</span>
        </Link>

        <div className="nav-links">
          {links.map((link) => (
            <Link key={link.href} href={link.href}>
              {link.label}
            </Link>
          ))}
        </div>

        <Link
          href="/#contact"
          className="button button-primary"
        >
          Get in touch
        </Link>
      </nav>
    </header>
  );
}
