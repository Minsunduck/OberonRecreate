export default function ContactSection() {
  return (
    <section id="contact" className="py-20 bg-white">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-4xl lg:text-5xl font-heading font-bold text-foreground mb-8" data-testid="text-contact-title">
          Let's Work Together
        </h2>
        <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto" data-testid="text-contact-subtitle">
          Ready to bring your creative vision to life? Let's discuss your next project and create something amazing together.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button 
            className="bg-primary text-primary-foreground px-8 py-4 rounded-full font-medium hover:bg-primary/90 transition-colors"
            data-testid="button-get-in-touch"
          >
            Get In Touch
          </button>
          <button 
            className="border border-border text-foreground px-8 py-4 rounded-full font-medium hover:bg-muted transition-colors"
            data-testid="button-view-portfolio"
          >
            View Portfolio
          </button>
        </div>
      </div>
    </section>
  );
}
