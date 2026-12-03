import { Link } from "react-router-dom";
import { home_page } from "../data/home_page_Data";
import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt } from "react-icons/fa";
import { navItems } from "../data/navbar_Data";

function Footer() {
  const { footer, contact, email, address } = home_page || {};

  return (
    <footer className="relative overflow-hidden bg-[#102A43] text-white">
      {/* Brand accent */}
      <div className="h-1 w-full bg-gradient-to-r from-[#3DCED4] via-[#81D959] to-[#3DCED4]" />

      <div className="mx-auto max-w-7xl px-5 py-8 sm:px-8 lg:px-10">
        <div className="flex flex-col items-start justify-between gap-8 text-left md:flex-row md:items-start">
          {/* Left: Brand description + Quick links (desktop only) */}
          <div className="flex w-full flex-col items-start gap-6 md:flex-row md:items-start md:gap-12">
            <div className="md:max-w-md">
              <Link
                to="/"
                className="inline-flex items-start text-xl font-extrabold tracking-wide"
              >
                <img
                  src="/Smark_logos/Smark_logo.png"
                  className="h-12 w-auto"
                  alt="S Mark Logo"
                />
              </Link>

              {footer && (
                <p className="mt-3 text-sm leading-6 text-slate-300">
                  {footer}
                </p>
              )}
            </div>

            <nav aria-label="Quick links" className="hidden shrink-0 lg:block">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-[#3DCED4]">
                Quick Links
              </h2>
              <ul className="mt-3 space-y-2 text-sm text-slate-300">
                {navItems.map((item) => {
                  if (["/products", ""].includes(item.href)) return null;
                  return (
                    <li key={item.href}>
                      <Link
                        to={item.href}
                        className="transition hover:text-white hover:underline"
                      >
                        {item.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </div>

          {/* Right: Contact cards + Map side-by-side on md+, address below */}
          {(contact || email || address) && (
            <div className="flex w-full flex-col items-start gap-4 md:w-auto md:shrink-0 md:items-end">
              <div className="flex w-full flex-col gap-4 md:flex-row md:items-start md:justify-end">
                {/* Call & Email Cards */}
                <address className="flex flex-col gap-3 not-italic sm:flex-row md:flex-col">
                  {contact && (
                    <a
                      href={`tel:${String(contact).replace(/[^\d+]/g, "")}`}
                      className="group flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-left transition hover:border-[#3DCED4]/60 hover:bg-white/10"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#3DCED4]/15 text-[#3DCED4] transition group-hover:bg-[#3DCED4] group-hover:text-[#102A43]">
                        <FaPhoneAlt size={15} />
                      </span>
                      <span>
                        <span className="block text-xs text-slate-400">Call us</span>
                        <span className="text-sm font-semibold text-white">
                          {contact}
                        </span>
                      </span>
                    </a>
                  )}

                  {email && (
                    <a
                      href={`mailto:${email}`}
                      className="group flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-left transition hover:border-[#81D959]/60 hover:bg-white/10"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#81D959]/15 text-[#81D959] transition group-hover:bg-[#81D959] group-hover:text-[#102A43]">
                        <FaEnvelope size={15} />
                      </span>
                      <span>
                        <span className="block text-xs text-slate-400">Email us</span>
                        <span className="break-all text-sm font-semibold text-white">
                          {email}
                        </span>
                      </span>
                    </a>
                  )}
                </address>

                {/* Embedded Map */}
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4713.14533438529!2d72.83331667606953!3d19.08499448212162!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c9a6ee836dc5%3A0x9844c541191aade!2sb2%2C%2021%2C%20Tagore%20Rd%2C%20Hasmukh%20Nagar%2C%20Santacruz%20(West)%2C%20Mumbai%2C%20Maharashtra%20400054!5e1!3m2!1sen!2sin!4v1796277506238!5m2!1sen!2sin"
                  title="S Mark Office Location Map"
                  className="h-32 w-full rounded-xl border border-white/10 md:h-40 md:w-56"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="strict-origin-when-cross-origin"
                />
              </div>

              {/* Physical Address Below */}
              {address && (
                <div className="flex items-start gap-2 text-left text-sm text-slate-300 md:items-center md:justify-end">
                  <FaMapMarkerAlt
                    className="mt-0.5 shrink-0 text-[#3DCED4] md:mt-0"
                    size={14}
                  />
                  <span>{address}</span>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Bottom copyright bar */}
        <div className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-white/10 pt-5 text-xs text-slate-400 sm:flex-row">
          <p>
            © {new Date().getFullYear()}{" "}
            <span className="font-semibold text-[#3DCED4]">S Mark</span>. All
            rights reserved.
          </p>
          <Link
            to="/termsandconditions"
            className="transition hover:text-[#3DCED4] hover:underline"
          >
            Terms &amp; Conditions
          </Link>
        </div>
      </div>
    </footer>
  );
}

export default Footer;