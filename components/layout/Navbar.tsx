import Link from "next/link";

const links = [
  { label: "Work", href: "/#projects" },
  { label: "Capabilities", href: "/#expertise" },
  { label: "Experience", href: "/#experience" },
  { label: "Résumés", href: "/#resumes" },
  { label: "Contact", href: "/#contact" },
];

export default function Navbar() {
  return (
    <header className="site-header portfolio-header">
      <nav
        className="portfolio-navigation"
        aria-label="Main navigation"
      >
        <Link
          href="/"
          className="portfolio-brand"
          aria-label="Abhishek Kumar - Homepage"
        >
          AK<span>.</span>
        </Link>

        <div className="portfolio-nav-links">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
            >
              {link.label}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}
