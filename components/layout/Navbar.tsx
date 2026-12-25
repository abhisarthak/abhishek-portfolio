import Link from "next/link";
import styles from "./Navbar.module.css";

export default function Navbar() {
  const links = [
    { label: "Experience", href: "/#experience" },
    { label: "Work", href: "/#projects" },
    { label: "Résumés", href: "/#resumes" },
    { label: "Contact", href: "/#contact" },
  ];

  return (
    <header className={styles.header}>
      <nav
        className={styles.navigation}
        aria-label="Main navigation"
      >
        <Link
          href="/"
          className={styles.brand}
          aria-label="Abhishek Kumar — Home"
        >
          AK<span>.</span>
        </Link>

        <div className={styles.links}>
          {links.map((link) => (
            <Link key={link.href} href={link.href}>
              {link.label}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}
