"use client";
import Link from "next/link";

export default function Footer1() {
  const footerLinks = [
    { text: "Tesla © 2025", href: "#Tesla" },
    { text: "Privacy & Legal", href: "#Tesla" },
    { text: "Vehicle Recalls", href: "#Tesla" },
    { text: "Contact", href: "#Tesla" },
    { text: "News", href: "#Tesla" },
    { text: "Get Updates", href: "#Tesla" },
    { text: "Locations", href: "#Tesla" },
    { text: "Learn", href: "#Tesla" },
  ];

  return (
    <footer className="w-full bg-white border-t border-gray-200 py-4">
      <div className="flex items-center justify-center px-6 gap-12 font-bold text-gray-500">
        {footerLinks.map((link, index) => (
          <Link href={link.href} key={index}>
            {link.text}
          </Link>
        ))}
      </div>
    </footer>
  );
}
