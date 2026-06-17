'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';

const links = [
  { href: '#about', label: 'About' },
  { href: '#domains', label: 'Work' },
  { href: '#stack', label: 'Stack' },
  { href: '#process', label: 'Process' },
];

export default function Nav() {
  const navLinksRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>('section[id]');
    const anchors = navLinksRef.current?.querySelectorAll<HTMLAnchorElement>('a');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && anchors) {
            anchors.forEach((a) => {
              a.classList.toggle(
                'active',
                a.getAttribute('href') === '#' + entry.target.id
              );
            });
          }
        });
      },
      { threshold: 0.4 }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <nav aria-label="Primary navigation">
      <a href="#hero" className="nav-logo">
        Shariar<span>.</span>
      </a>
      <ul className="nav-links" ref={navLinksRef}>
        {links.map(({ href, label }) => (
          <li key={href}>
            <a href={href}>{label}</a>
          </li>
        ))}
      </ul>
      <a href="#contact" className="nav-cta">
        Get in Touch
      </a>
    </nav>
  );
}
