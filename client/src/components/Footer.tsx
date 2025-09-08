import { Twitter, Instagram, Dribbble } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-foreground text-white py-12">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <div className="font-heading text-2xl font-bold" data-testid="text-footer-brand">OBRN</div>
            <p className="text-gray-400" data-testid="text-footer-desc">
              Creative designer & illustrator crafting beautiful digital experiences.
            </p>
          </div>
          
          <div className="space-y-4">
            <h4 className="font-heading font-semibold" data-testid="text-services-title">Services</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors" data-testid="link-brand-design">Brand Design</a></li>
              <li><a href="#" className="hover:text-white transition-colors" data-testid="link-illustration">Illustration</a></li>
              <li><a href="#" className="hover:text-white transition-colors" data-testid="link-web-design">Web Design</a></li>
              <li><a href="#" className="hover:text-white transition-colors" data-testid="link-ui-ux">UI/UX Design</a></li>
            </ul>
          </div>
          
          <div className="space-y-4">
            <h4 className="font-heading font-semibold" data-testid="text-company-title">Company</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors" data-testid="link-about">About</a></li>
              <li><a href="#" className="hover:text-white transition-colors" data-testid="link-portfolio">Portfolio</a></li>
              <li><a href="#" className="hover:text-white transition-colors" data-testid="link-blog">Blog</a></li>
              <li><a href="#" className="hover:text-white transition-colors" data-testid="link-contact">Contact</a></li>
            </ul>
          </div>
          
          <div className="space-y-4">
            <h4 className="font-heading font-semibold" data-testid="text-connect-title">Connect</h4>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-white transition-colors" data-testid="link-twitter">
                <Twitter className="w-6 h-6" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors" data-testid="link-instagram">
                <Instagram className="w-6 h-6" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors" data-testid="link-dribbble">
                <Dribbble className="w-6 h-6" />
              </a>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-800 pt-8 mt-8 text-center text-gray-400">
          <p data-testid="text-copyright">&copy; 2024 OBRN. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
