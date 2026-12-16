
function Footer() {
  const quickLinks = [
    { name: "Home", href: "#home" },
    { name: "About Us", href: "#about" },
    { name: "Services", href: "#services" },
    { name: "Technologies", href: "#technologies" },
    { name: "Contact Us", href: "#contact" },
  ];

  const helpLinks = [
    { name: "FAQs", href: "#faq" },
    { name: "Our Process", href: "#process" },
    { name: "Privacy Policy", href: "#privacy" },
    { name: "Terms & Conditions", href: "#terms" },
  ];

  const socialLinks = [
    {
      name: "Instagram",
      href: "https://www.instagram.com/",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="h-5 w-5">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r=".8" fill="currentColor" />
        </svg>
      ),
    },
    {
      name: "Facebook",
      href: "https://www.facebook.com/",
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
          <path d="M13.5 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.5 1.6-1.5h1.7V4c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3V10H7.3v3h2.8v8h3.4Z" />
        </svg>
      ),
    },
    {
      name: "LinkedIn",
      href: "https://www.linkedin.com/",
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
          <path d="M5.2 8.5H2V22h3.2V8.5ZM3.6 2a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0-3.8ZM22 13.8c0-4-2.1-5.8-4.9-5.8-2.3 0-3.3 1.3-3.8 2.2V8.5h-3.2V22h3.2v-6.7c0-1.8.4-3.5 2.5-3.5s2.2 2 2.2 3.6V22h3.2l.8-8.2Z" />
        </svg>
      ),
    },
  ];

  return (
    <footer className="relative overflow-hidden bg-[#211B2B] px-4 pt-14 text-white sm:px-6 sm:pt-20 lg:px-8">

      {/* Decorative Glow */}
      <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#8176AF]/15 blur-[100px]" />

      <div className="relative mx-auto max-w-7xl">

        {/* Main Footer */}
        <div className="grid grid-cols-1 gap-10 pb-12 sm:grid-cols-2 lg:grid-cols-[1.3fr_0.8fr_0.8fr_1.1fr] lg:gap-12">

          {/* Brand Section */}
          <div>
            <a href="#home" className="inline-flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#8176AF] to-[#C0B7E8] shadow-lg shadow-[#8176AF]/20">
                <svg viewBox="0 0 24 24" fill="none" stroke="#211B2B" strokeWidth="1.7" className="h-7 w-7">
                  <path d="M3 9.5C3 7.6 4.6 6 6.5 6h11C19.4 6 21 7.6 21 9.5v5c0 1.9-1.6 3.5-3.5 3.5h-11C4.6 18 3 16.4 3 14.5v-5Z" />
                  <path d="M8 10v4m-2-2h4m6-2h.01M18 13h.01" />
                </svg>
              </div>

              <div>
                <span className="block text-2xl font-extrabold tracking-[0.16em]">
                  HYDRA
                </span>
                <span className="block text-[10px] tracking-[0.28em] text-[#C0B7E8]">
                  VIRTUAL REALITY
                </span>
              </div>
            </a>

            <p className="mt-6 max-w-sm text-sm leading-7 text-gray-400">
              Explore new dimensions with immersive virtual reality
              experiences. We turn creative ideas into extraordinary
              digital worlds.
            </p>

            <div className="mt-6 flex items-center gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.name}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-gray-300 transition duration-300 hover:-translate-y-1 hover:border-[#C0B7E8]/50 hover:bg-[#8176AF]/20 hover:text-[#C0B7E8]"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-base font-bold text-white">
              Quick Links
            </h3>

            <div className="mt-5 h-0.5 w-10 rounded-full bg-gradient-to-r from-[#8176AF] to-[#C0B7E8]" />

            <ul className="mt-5 space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="inline-flex items-center gap-2 text-sm text-gray-400 transition-colors duration-300 hover:translate-x-1 hover:text-[#C0B7E8]"
                  >
                    <span className="text-[#8176AF]">›</span>
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Links */}
          <div>
            <h3 className="text-base font-bold text-white">
              Support
            </h3>

            <div className="mt-5 h-0.5 w-10 rounded-full bg-gradient-to-r from-[#8176AF] to-[#C0B7E8]" />

            <ul className="mt-5 space-y-3">
              {helpLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="inline-flex items-center gap-2 text-sm text-gray-400 transition-colors duration-300 hover:translate-x-1 hover:text-[#C0B7E8]"
                  >
                    <span className="text-[#8176AF]">›</span>
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-base font-bold text-white">
              Stay Connected
            </h3>

            <div className="mt-5 h-0.5 w-10 rounded-full bg-gradient-to-r from-[#8176AF] to-[#C0B7E8]" />

            <p className="mt-5 text-sm leading-6 text-gray-400">
              Get updates about our latest VR experiences and projects.
            </p>

            <form
              className="mt-5 flex flex-col gap-3"
              onSubmit={(e) => {
                e.preventDefault();
                alert("Thank you for your interest!");
                e.target.reset();
              }}
            >
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>

              <input
                id="newsletter-email"
                type="email"
                placeholder="Enter your email"
                required
                className="min-w-0 w-full rounded-xl border border-white/10 bg-white/[0.05] px-4 py-3 text-sm text-white outline-none transition placeholder:text-gray-500 focus:border-[#C0B7E8] focus:ring-2 focus:ring-[#8176AF]/20"
              />

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#8176AF] to-[#C0B7E8] px-4 py-3 text-sm font-bold text-[#211B2B] transition duration-300 hover:brightness-110 active:scale-[0.98]"
              >
                Subscribe
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4">
                  <path d="M5 12h14m-6-6 6 6-6 6" />
                </svg>
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col gap-4 border-t border-white/10 py-6 text-center sm:flex-row sm:items-center sm:justify-between sm:text-left">
          <p className="text-xs leading-6 text-gray-500">
            © {new Date().getFullYear()} Hydra VR. All rights reserved.
          </p>

          <p className="text-xs text-gray-500">
            Designed with{" "}
            <span className="text-[#C0B7E8]">creativity</span> for
            immersive experiences.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
