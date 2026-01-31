import { FaFacebook, FaTiktok, FaPhone } from 'react-icons/fa';
import { siteConfig, footerQuickLinks } from '../data/siteData';
import FooterMap from './FooterMap';

function ShopeeIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path stroke="none" d="M0 0h24v24H0z" fill="none" />
      <path d="M4 7l.867 12.143a2 2 0 0 0 2 1.857h10.276a2 2 0 0 0 2 -1.857l.867 -12.143h-16l-.01 0" />
      <path d="M8.5 7c0 -1.653 1.5 -4 3.5 -4s3.5 2.347 3.5 4" />
      <path d="M9.5 17c.413 .462 1 1 2.5 1s2.5 -.897 2.5 -2s-1 -1.5 -2.5 -2s-2 -1.47 -2 -2c0 -1.104 1 -2 2 -2s1.5 0 2.5 1" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="bg-[#02350D] text-white py-8 sm:py-10 lg:py-12">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 lg:gap-12 mb-6 sm:mb-8">
          <div className="text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-2 sm:gap-3 mb-4">
              <img src={siteConfig.logo} alt="Amalgated Holdings Logo" className="h-10 sm:h-12 lg:h-14 w-auto object-contain flex-shrink-0" />
              <span className="text-base md:text-lg lg:text-xl font-medium">{siteConfig.siteName}</span>
            </div>
            <div className="flex justify-center md:justify-start gap-3 sm:gap-4 mt-4 sm:mt-6">
              <a href={siteConfig.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="text-lg sm:text-xl hover:text-[#F9A71A] transition">
                <FaFacebook />
              </a>
              <a href="#" target="_blank" rel="noopener noreferrer" aria-label="TikTok" className="text-lg sm:text-xl hover:text-[#F9A71A] transition">
                <FaTiktok />
              </a>
              <span aria-label="Shopee" title="Shopee" className="inline-flex items-center text-white/90 hover:text-[#F9A71A] transition cursor-default">
                <ShopeeIcon />
              </span>
            </div>
          </div>
          <div className="text-center md:text-left">
            <h3 className="text-lg md:text-xl lg:text-2xl font-semibold mb-3 sm:mb-4">Quick Links</h3>
            <ul className="space-y-1.5 sm:space-y-2">
              {footerQuickLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="hover:text-[#F9A71A] transition text-base md:text-lg">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="md:col-span-1">
            <h3 className="text-lg md:text-xl lg:text-2xl font-semibold mb-3 sm:mb-4 text-center md:text-left">Get In Touch</h3>
            <div className="space-y-2 sm:space-y-3 mb-4 sm:mb-6 text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start gap-2">
                <FaPhone />
                <span className="text-base md:text-lg">{siteConfig.phone}</span>
              </div>
            </div>
          </div>
          <div className="md:col-span-2 lg:col-span-1">
            <h3 className="text-lg md:text-xl lg:text-2xl font-semibold mb-3 sm:mb-4 text-center md:text-left">Location</h3>
            <FooterMap />
          </div>
        </div>
      </div>
      <div className="border-t border-[#045014]">
        <div className="w-full flex justify-center">
          <p className="text-base md:text-lg leading-tight my-0 text-center py-4">
            © {siteConfig.siteName} — All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
