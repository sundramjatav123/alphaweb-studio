"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import Logo from "./Logo";

export default function Footer() {
  const footerLinks = {
    Company: [
      { label: "About Us", href: "#about" },
      { label: "Services", href: "#services" },
      { label: "Projects", href: "#projects" },
      { label: "Blog", href: "#blog" },
    ],
    Services: [
      { label: "Web Development", href: "#services" },
      { label: "Full-Stack Development", href: "#services" },
      { label: "UI/UX Design", href: "#services" },
      { label: "API Development", href: "#services" },
    ],
    Resources: [
      { label: "Pricing", href: "#pricing" },
      { label: "Contact", href: "#contact" },
      { label: "Privacy Policy", href: "#" },
      { label: "Terms of Service", href: "#" },
    ],
  };

  const socialLinks = [
    { name: "Twitter", icon: "𝕏", href: "#" },
    { name: "LinkedIn", icon: "in", href: "#" },
    { name: "GitHub", icon: "GH", href: "#" },
    { name: "Dribbble", icon: "Dr", href: "#" },
  ];

  return (
    <footer className="bg-gray-100 dark:bg-black border-t border-gray-200 dark:border-gray-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8 mb-8">
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <Logo />
              <span className="text-xl font-bold gradient-text">AlphaWeb Studio</span>
            </div>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              Building the future of web with modern technologies and innovative solutions.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={social.name}
                  href={social.href}
                  whileHover={{ scale: 1.1, y: -3 }}
                  className="w-10 h-10 glass-effect dark:glass-effect glass-light rounded-lg flex items-center justify-center hover:bg-white/80 dark:hover:bg-white/20 transition-all"
                  aria-label={social.name}
                >
                  <span className="text-gray-900 dark:text-white text-sm font-bold">{social.icon}</span>
                </motion.a>
              ))}
            </div>
          </div>

          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="text-gray-900 dark:text-white font-semibold mb-4">{category}</h3>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-gray-600 dark:text-gray-400 hover:text-purple-600 dark:hover:text-white transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-gray-200 dark:border-gray-800 pt-8 text-center">
          <p className="text-gray-600 dark:text-gray-400">
            © {new Date().getFullYear()} AlphaWeb Studio. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
