export default function ExperienceSection() {
  return (
    <section id="experience" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <div className="space-y-12">
            <div className="text-center lg:text-left">
              <h2 className="text-4xl lg:text-5xl font-heading font-bold text-foreground mb-4" data-testid="text-rad-work">
                <span className="text-primary">Rad</span><br />
                Work
              </h2>
              <h3 className="text-2xl font-heading font-semibold text-foreground" data-testid="text-experience">Experience</h3>
            </div>
            
            <div className="space-y-8">
              <div className="border-l-4 border-primary pl-6 space-y-2">
                <h4 className="text-lg font-heading font-semibold text-foreground" data-testid="text-freelance-title">
                  Freelance / 2008-2010
                </h4>
                <p className="text-muted-foreground" data-testid="text-freelance-desc">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam blandit hendrerit faucibus. Suspendisse hendrerit turpis dui, morbi blandit luctus lorem.
                </p>
              </div>
              
              <div className="border-l-4 border-secondary pl-6 space-y-2">
                <h4 className="text-lg font-heading font-semibold text-foreground" data-testid="text-webdesigner-title">
                  Web Designer / 2011-2016
                </h4>
                <p className="text-muted-foreground" data-testid="text-webdesigner-desc">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam blandit hendrerit faucibus. Suspendisse hendrerit turpis dui, morbi blandit luctus lorem.
                </p>
              </div>
            </div>
          </div>
          
          <div className="space-y-12">
            <div className="text-center lg:text-left">
              <h2 className="text-4xl lg:text-5xl font-heading font-bold text-foreground mb-4" data-testid="text-other-important">
                <span className="text-secondary">Other</span><br />
                Important<br />
                Stuff
              </h2>
            </div>
            
            <div className="space-y-8">
              <div className="border-l-4 border-accent pl-6 space-y-2">
                <h4 className="text-lg font-heading font-semibold text-foreground" data-testid="text-exhibition-title">
                  Design Exhibition / 2014
                </h4>
                <p className="text-muted-foreground" data-testid="text-exhibition-desc">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam blandit hendrerit faucibus. Suspendisse hendrerit turpis dui, morbi blandit luctus lorem.
                </p>
              </div>
              
              <div className="border-l-4 border-primary pl-6 space-y-2">
                <h4 className="text-lg font-heading font-semibold text-foreground" data-testid="text-awards-title">
                  Design Awards / 2016
                </h4>
                <p className="text-muted-foreground" data-testid="text-awards-desc">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam blandit hendrerit faucibus. Suspendisse hendrerit turpis dui, morbi blandit luctus lorem.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
