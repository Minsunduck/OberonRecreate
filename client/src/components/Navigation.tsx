import { useState } from "react";
import { Search, Menu } from "lucide-react";

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    const target = document.querySelector(targetId);
    if (target && typeof window !== "undefined" && window.gsap) {
      window.gsap.to(window, {
        duration: 1.2,
        scrollTo: { y: target, offsetY: 80 },
        ease: "power2.inOut"
      });
    }
    setIsMenuOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-sm border-b border-border">
      <div className="container mx-auto px-6 py-4 flex items-center justify-between">
        <div className="font-heading text-2xl font-bold text-foreground tracking-wider">
          OBRN
        </div>
        
        <div className="hidden md:flex items-center space-x-8">
          <a 
            href="#home" 
            className="text-sm font-medium text-primary hover:text-primary/80 transition-colors"
            onClick={(e) => handleSmoothScroll(e, '#home')}
            data-testid="link-home"
          >
            HOME
          </a>
          <a 
            href="#experience" 
            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            onClick={(e) => handleSmoothScroll(e, '#experience')}
            data-testid="link-experience"
          >
            PAGES
          </a>
          <a 
            href="#portfolio" 
            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            onClick={(e) => handleSmoothScroll(e, '#portfolio')}
            data-testid="link-portfolio"
          >
            PORTFOLIO
          </a>
          <a 
            href="#skills" 
            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            onClick={(e) => handleSmoothScroll(e, '#skills')}
            data-testid="link-shop"
          >
            SHOP
          </a>
          <a 
            href="#contact" 
            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            onClick={(e) => handleSmoothScroll(e, '#contact')}
            data-testid="link-blog"
          >
            BLOG
          </a>
          <a 
            href="#clients" 
            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            onClick={(e) => handleSmoothScroll(e, '#clients')}
            data-testid="link-elements"
          >
            ELEMENTS
          </a>
        </div>
        
        <div className="flex items-center space-x-4">
          <button 
            className="p-2 text-muted-foreground hover:text-foreground transition-colors"
            data-testid="button-search"
          >
            <Search className="w-5 h-5" />
          </button>
          <button 
            className="md:hidden p-2 text-muted-foreground hover:text-foreground transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            data-testid="button-menu"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="absolute top-full left-0 right-0 bg-white border-b border-border md:hidden">
            <div className="container mx-auto px-6 py-4 space-y-4">
              <a 
                href="#home" 
                className="block text-sm font-medium text-primary hover:text-primary/80 transition-colors"
                onClick={(e) => handleSmoothScroll(e, '#home')}
                data-testid="mobile-link-home"
              >
                HOME
              </a>
              <a 
                href="#experience" 
                className="block text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                onClick={(e) => handleSmoothScroll(e, '#experience')}
                data-testid="mobile-link-experience"
              >
                PAGES
              </a>
              <a 
                href="#portfolio" 
                className="block text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                onClick={(e) => handleSmoothScroll(e, '#portfolio')}
                data-testid="mobile-link-portfolio"
              >
                PORTFOLIO
              </a>
              <a 
                href="#skills" 
                className="block text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                onClick={(e) => handleSmoothScroll(e, '#skills')}
                data-testid="mobile-link-shop"
              >
                SHOP
              </a>
              <a 
                href="#contact" 
                className="block text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                onClick={(e) => handleSmoothScroll(e, '#contact')}
                data-testid="mobile-link-blog"
              >
                BLOG
              </a>
              <a 
                href="#clients" 
                className="block text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                onClick={(e) => handleSmoothScroll(e, '#clients')}
                data-testid="mobile-link-elements"
              >
                ELEMENTS
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
