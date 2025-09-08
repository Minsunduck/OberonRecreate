import { useState } from "react";
import { Menu } from "lucide-react";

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
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm">
      <div className="container mx-auto px-6 py-6 flex items-center justify-between">
        <div className="font-heading text-2xl font-bold text-gray-800 tracking-wider">
          bari
        </div>
        
        <div className="hidden md:flex items-center space-x-8">
          <a 
            href="#home" 
            className="text-sm font-medium text-gray-600 hover:text-gray-800 transition-colors"
            onClick={(e) => handleSmoothScroll(e, '#home')}
            data-testid="link-home"
          >
            HOME
          </a>
          <a 
            href="#about" 
            className="text-sm font-medium text-gray-600 hover:text-gray-800 transition-colors"
            onClick={(e) => handleSmoothScroll(e, '#about')}
            data-testid="link-about"
          >
            PAGES
          </a>
          <a 
            href="#portfolio" 
            className="text-sm font-medium text-gray-600 hover:text-gray-800 transition-colors"
            onClick={(e) => handleSmoothScroll(e, '#portfolio')}
            data-testid="link-portfolio"
          >
            PORTFOLIO
          </a>
          <a 
            href="#services" 
            className="text-sm font-medium text-gray-600 hover:text-gray-800 transition-colors"
            onClick={(e) => handleSmoothScroll(e, '#services')}
            data-testid="link-services"
          >
            SHOP
          </a>
          <a 
            href="#blog" 
            className="text-sm font-medium text-gray-600 hover:text-gray-800 transition-colors"
            onClick={(e) => handleSmoothScroll(e, '#blog')}
            data-testid="link-blog"
          >
            BLOG
          </a>
          <a 
            href="#team" 
            className="text-sm font-medium text-gray-600 hover:text-gray-800 transition-colors"
            onClick={(e) => handleSmoothScroll(e, '#team')}
            data-testid="link-team"
          >
            ELEMENTS
          </a>
        </div>
        
        <div className="flex items-center space-x-4">
          <button 
            className="md:hidden p-2 text-gray-600 hover:text-gray-800 transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            data-testid="button-menu"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="absolute top-full left-0 right-0 bg-white shadow-lg md:hidden">
            <div className="container mx-auto px-6 py-4 space-y-4">
              <a 
                href="#home" 
                className="block text-sm font-medium text-gray-600 hover:text-gray-800 transition-colors"
                onClick={(e) => handleSmoothScroll(e, '#home')}
                data-testid="mobile-link-home"
              >
                HOME
              </a>
              <a 
                href="#about" 
                className="block text-sm font-medium text-gray-600 hover:text-gray-800 transition-colors"
                onClick={(e) => handleSmoothScroll(e, '#about')}
                data-testid="mobile-link-about"
              >
                PAGES
              </a>
              <a 
                href="#portfolio" 
                className="block text-sm font-medium text-gray-600 hover:text-gray-800 transition-colors"
                onClick={(e) => handleSmoothScroll(e, '#portfolio')}
                data-testid="mobile-link-portfolio"
              >
                PORTFOLIO
              </a>
              <a 
                href="#services" 
                className="block text-sm font-medium text-gray-600 hover:text-gray-800 transition-colors"
                onClick={(e) => handleSmoothScroll(e, '#services')}
                data-testid="mobile-link-services"
              >
                SHOP
              </a>
              <a 
                href="#blog" 
                className="block text-sm font-medium text-gray-600 hover:text-gray-800 transition-colors"
                onClick={(e) => handleSmoothScroll(e, '#blog')}
                data-testid="mobile-link-blog"
              >
                BLOG
              </a>
              <a 
                href="#team" 
                className="block text-sm font-medium text-gray-600 hover:text-gray-800 transition-colors"
                onClick={(e) => handleSmoothScroll(e, '#team')}
                data-testid="mobile-link-team"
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
