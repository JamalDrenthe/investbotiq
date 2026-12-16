import React, { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import PublicHeaderMobileMenu from "./PublicHeaderMobileMenu";
import BrandLogo from "./BrandLogo";
import { usePreferences } from "@/lib/preferences";

const PublicHeader: React.FC = () => {
  const { t } = usePreferences();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const Logo = <BrandLogo variant="auto" size="md" showSubtitle={false} to="/" />;

  return (
    <>
      <header
        className={`fixed left-0 top-0 z-40 w-full transition-[background,border-color,backdrop-filter,box-shadow] duration-300 ${
          scrolled
            ? "border-b border-canvas-hairline bg-canvas/80 backdrop-blur-2xl shadow-level-2"
            : "border-b border-transparent bg-canvas/20 backdrop-blur-md"
        }`}
      >
        <div className="mx-auto flex h-[72px] w-full max-w-content items-center justify-between px-4 sm:px-6 lg:px-10">
          {Logo}
          <div className="flex items-center gap-2">
            <button
              ref={trigger}
              type="button"
              aria-expanded={menuOpen}
              aria-haspopup="dialog"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-canvas-hairline bg-canvas-elevated/80 text-ink transition-colors hover:bg-canvas-panel"
              aria-label={menuOpen ? t("Sluit menu") : t("Open menu")}
              onClick={() => setMenuOpen((v) => !v)}
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>
      <PublicHeaderMobileMenu menuOpen={menuOpen} setMenuOpen={setMenuOpen} Logo={Logo} restoreFocus={() => trigger.current?.focus()} />
    </>
  );
};

export default PublicHeader;
