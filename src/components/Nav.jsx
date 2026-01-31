import { useState, useEffect, useRef } from 'react';
import { FaChevronDown, FaBars, FaTimes } from 'react-icons/fa';
import { siteConfig, navDropdowns } from '../data/siteData';

const LEAVE_DELAY_MS = 150;

export default function Nav() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const leaveTimeoutRef = useRef(null);

  useEffect(() => {
    if (window.innerWidth >= 1024) setMobileOpen(false);
  }, []);

  const handleResize = () => {
    if (window.innerWidth >= 1024) {
      setMobileOpen(false);
      setOpenDropdown(null);
    }
  };

  useEffect(() => {
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const clearLeaveTimeout = () => {
    if (leaveTimeoutRef.current) {
      clearTimeout(leaveTimeoutRef.current);
      leaveTimeoutRef.current = null;
    }
  };

  const scheduleClose = () => {
    clearLeaveTimeout();
    leaveTimeoutRef.current = setTimeout(() => setOpenDropdown(null), LEAVE_DELAY_MS);
  };

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-2 sm:px-4">
        <div className="flex justify-between items-center py-3 sm:py-4">
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="flex-shrink-0">
              <img
                src={siteConfig.logo}
                alt="Amalgated Holdings Logo"
                className="h-10 sm:h-14 lg:h-16 w-auto object-contain"
              />
            </div>
            <div className="hidden sm:block">
              <div className="text-xl sm:text-2xl font-bold text-[#02350D] tracking-wide">AMALGATED</div>
              <div className="text-xs text-gray-600 uppercase tracking-wide">HOLDINGS</div>
            </div>
            <div className="sm:hidden">
              <div className="text-lg font-bold text-[#02350D]">{siteConfig.shortName}</div>
            </div>
          </div>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-6 xl:gap-8">
            {navDropdowns.map((dd) => (
              <div
                key={dd.label}
                className="relative pb-2"
                onMouseEnter={() => {
                  clearLeaveTimeout();
                  setOpenDropdown(dd.label);
                }}
                onMouseLeave={scheduleClose}
              >
                <button
                  type="button"
                  className="nav-link js-dropdown-trigger text-[#02350D] font-medium hover:text-[#F9A71A] transition flex items-center gap-1 text-base md:text-lg lg:text-xl"
                  aria-expanded={openDropdown === dd.label}
                  onClick={() => setOpenDropdown(openDropdown === dd.label ? null : dd.label)}
                >
                  {dd.label} <FaChevronDown className="text-xs" />
                </button>
                <div
                  className={`absolute left-0 top-full pt-2 w-56 z-50 ${
                    openDropdown === dd.label ? 'block' : 'hidden'
                  }`}
                >
                  <div className="bg-white border border-gray-200 rounded-md shadow-lg py-2">
                    {dd.links.map((link) => (
                      <a
                        key={link.label}
                        href={link.href}
                        className="block px-4 py-2 text-base md:text-lg text-gray-700 hover:bg-gray-50 hover:text-[#F9A71A]"
                      >
                        {link.label}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <button
            type="button"
            className="lg:hidden text-[#02350D] text-2xl focus:outline-none p-2"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>

        {/* Mobile menu */}
        <div className={`lg:hidden pb-4 border-t border-gray-200 mt-2 ${mobileOpen ? 'block' : 'hidden'}`}>
          <div className="flex flex-col gap-4 pt-4">
            {navDropdowns.map((dd) => (
              <MobileNavItem key={dd.label} label={dd.label} links={dd.links} />
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}

function MobileNavItem({ label, links }) {
  const [open, setOpen] = useState(false);
  return (
    <div>
      <button
        type="button"
        className="nav-link text-[#02350D] font-medium hover:text-[#045014] transition flex items-center justify-between py-2 w-full text-left"
        onClick={() => setOpen((o) => !o)}
      >
        <span>{label}</span>
        <FaChevronDown className={`text-xs transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <div className="pl-4 pb-2">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="block py-2 text-sm text-gray-700 hover:text-[#045014]"
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
