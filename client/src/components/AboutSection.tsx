export default function AboutSection() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left side - Text Content */}
          <div className="space-y-8">
            <div>
              <h2 className="text-5xl lg:text-6xl font-heading font-bold text-gray-800 mb-6" data-testid="text-about-title">
                About me.
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed mb-8" data-testid="text-about-description">
                I'm a Graphic Designer and I make things work. without cross-media value. Quickly maximize timely deliverables for real-time schemas. Dramatically maintain clicks-and-mortar solutions without functional solutions. Completely synergize resource taxing relationships via premier niche markets. Professionally cultivate one-to-one customer service with robust ideas. Proactively envisioned multimedia based expertise
              </p>
            </div>

            {/* Service Items */}
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center group" data-testid="service-define">
                <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-blue-600 transition-colors">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <h3 className="text-xl font-heading font-semibold text-gray-800 mb-2" data-testid="text-define-title">
                  Define
                </h3>
                <p className="text-sm text-gray-600" data-testid="text-define-desc">
                  Podcasting operational change management inside of workflows to establish the main a framework.
                </p>
              </div>

              <div className="text-center group" data-testid="service-design">
                <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-green-600 transition-colors">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zM21 5a2 2 0 00-2-2h-4a2 2 0 00-2 2v12a4 4 0 004 4h4a2 2 0 002-2V5z" />
                  </svg>
                </div>
                <h3 className="text-xl font-heading font-semibold text-gray-800 mb-2" data-testid="text-design-title">
                  Design
                </h3>
                <p className="text-sm text-gray-600" data-testid="text-design-desc">
                  Podcasting operational change management inside of workflows to establish the main a framework.
                </p>
              </div>

              <div className="text-center group" data-testid="service-develop">
                <div className="w-16 h-16 bg-purple-500 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-purple-600 transition-colors">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                  </svg>
                </div>
                <h3 className="text-xl font-heading font-semibold text-gray-800 mb-2" data-testid="text-develop-title">
                  Develop
                </h3>
                <p className="text-sm text-gray-600" data-testid="text-develop-desc">
                  Podcasting operational change management inside of workflows to establish the main a framework.
                </p>
              </div>
            </div>
          </div>

          {/* Right side - Illustration/Image */}
          <div className="relative">
            <div className="bg-gradient-to-br from-pink-100 to-blue-100 rounded-3xl p-8 relative overflow-hidden">
              {/* Decorative shapes */}
              <div className="absolute top-4 right-4 w-8 h-8 bg-yellow-400 rounded-full opacity-50"></div>
              <div className="absolute bottom-8 left-8 w-6 h-6 bg-pink-400 rounded-full opacity-50"></div>
              <div className="absolute top-1/3 left-4 w-4 h-4 bg-blue-400 opacity-50" style={{transform: 'rotate(45deg)'}}></div>
              
              <div className="text-center py-12">
                <div className="w-32 h-32 bg-white rounded-full mx-auto mb-6 flex items-center justify-center shadow-lg">
                  <svg className="w-16 h-16 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                </div>
                <h3 className="text-2xl font-heading font-bold text-gray-800" data-testid="text-creative-mind">
                  Creative Mind
                </h3>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}