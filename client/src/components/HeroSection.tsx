export default function HeroSection() {
  return (
    <section id="home" className="min-h-screen bg-gradient-to-br from-pink-100 via-blue-50 to-green-50 relative overflow-hidden pt-20">
      {/* Geometric Shapes - Matching Bari design exactly */}
      <div className="geometric-shape absolute w-80 h-80 top-10 -right-32 rounded-full bg-gradient-to-br from-blue-400 to-purple-600 opacity-20"></div>
      <div className="geometric-shape absolute w-32 h-32 top-20 left-10 bg-green-400 rounded-full opacity-30"></div>
      <div className="geometric-shape absolute w-48 h-48 top-1/3 right-20 bg-yellow-400 opacity-20" style={{clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)'}}></div>
      <div className="geometric-shape absolute w-24 h-24 top-1/2 left-1/4 bg-pink-400 opacity-30" style={{transform: 'rotate(45deg)'}}></div>
      <div className="geometric-shape absolute w-96 h-48 bottom-32 -left-24 bg-gradient-to-r from-cyan-200 to-blue-200 opacity-40" style={{borderRadius: '50% 50% 50% 50% / 60% 60% 40% 40%'}}></div>
      
      {/* Additional geometric shapes to match original */}
      <div className="geometric-shape absolute w-16 h-16 top-40 left-1/3 bg-yellow-300 rounded-full opacity-25"></div>
      <div className="geometric-shape absolute w-12 h-12 top-3/4 right-1/3 bg-blue-300 opacity-30" style={{transform: 'rotate(45deg)'}}></div>
      <div className="geometric-shape absolute w-8 h-8 top-60 right-1/4 bg-green-300 rounded-full opacity-35"></div>
      
      <div className="container mx-auto px-6 py-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-6">
              <h1 className="text-6xl lg:text-8xl font-heading font-bold text-gray-800 leading-tight" data-testid="text-hero-title">
                Creative <span className="text-blue-600">People</span>
              </h1>
              <p className="text-lg text-gray-600 max-w-md leading-relaxed" data-testid="text-hero-subtitle">
                Continually productize excellent technology<br />
                vis-a-vis holistic solutions.
              </p>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="text-sm text-gray-500" data-testid="text-scroll">
                Scroll
              </div>
              <div className="flex space-x-2">
                <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
              </div>
            </div>
          </div>
          
          {/* Right Illustration */}
          <div className="relative flex justify-center">
            <img 
              src="https://t.commonsupport.com/bari/images/resource/banner-image.png" 
              alt="Creative person illustration watering plants" 
              className="w-full max-w-lg h-auto"
              data-testid="img-hero-illustration"
            />
          </div>
        </div>
        
        {/* Social Icons */}
        <div className="fixed right-6 top-1/2 transform -translate-y-1/2 flex flex-col space-y-4 z-50">
          <a href="#" className="text-gray-400 hover:text-blue-500 transition-colors" data-testid="link-facebook">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
            </svg>
          </a>
          <a href="#" className="text-gray-400 hover:text-blue-500 transition-colors" data-testid="link-twitter">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
            </svg>
          </a>
          <a href="#" className="text-gray-400 hover:text-blue-500 transition-colors" data-testid="link-google">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            </svg>
          </a>
          <a href="#" className="text-gray-400 hover:text-blue-500 transition-colors" data-testid="link-instagram">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 6.62 5.367 11.987 11.988 11.987c6.62 0 11.987-5.367 11.987-11.987C24.014 5.367 18.637.001 12.017.001zM8.449 16.988c-1.297 0-2.448-.73-3.016-1.789L3.938 8.055c.568-1.059 1.719-1.789 3.016-1.789s2.448.73 3.016 1.789l1.495 7.144c-.568 1.059-1.719 1.789-3.016 1.789z"/>
            </svg>
          </a>
          <a href="#" className="text-gray-400 hover:text-blue-500 transition-colors" data-testid="link-dribbble">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 24C5.385 24 0 18.615 0 12S5.385 0 12 0s12 5.385 12 12-5.385 12-12 12zm10.12-10.358c-.35-.11-3.17-.953-6.384-.438 1.34 3.684 1.887 6.684 1.992 7.308 2.3-1.555 3.936-4.02 4.395-6.87zm-6.115 7.808c-.153-.9-.75-4.032-2.19-7.77l-.066.02c-5.79 2.015-7.86 6.025-8.04 6.4 1.73 1.358 3.92 2.166 6.29 2.166 1.42 0 2.77-.29 4-.816zm-11.62-2.58c.232-.4 3.045-5.055 8.332-6.765.135-.045.27-.084.405-.12-.26-.585-.54-1.167-.832-1.74C7.17 11.775 2.206 11.71 1.756 11.7l-.004.312c0 2.633.998 5.037 2.634 6.855zm-2.42-8.955c.46.008 4.683.026 9.477-1.248-1.698-3.018-3.53-5.558-3.8-5.928-2.868 1.35-5.01 3.99-5.676 7.17zM9.6 2.052c.282.38 2.145 2.914 3.822 6 3.645-1.365 5.19-3.44 5.373-3.702-1.81-1.61-4.19-2.586-6.795-2.586-.825 0-1.63.1-2.4.285zm10.335 3.483c-.218.29-1.935 2.493-5.724 4.04.24.49.47.985.68 1.486.08.18.15.36.22.53 3.41-.43 6.8.26 7.14.33-.02-2.42-.88-4.64-2.31-6.38z"/>
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}