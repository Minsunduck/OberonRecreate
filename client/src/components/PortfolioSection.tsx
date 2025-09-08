import { useState } from "react";

const portfolioItems = [
  {
    id: 1,
    title: "Image Title Here",
    category: "brand",
    image: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
    alt: "Creative portfolio item 1"
  },
  {
    id: 2,
    title: "Image Title Here", 
    category: "mansory",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
    alt: "Creative portfolio item 2"
  },
  {
    id: 3,
    title: "Image Title Here",
    category: "planding",
    image: "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
    alt: "Creative portfolio item 3"
  },
  {
    id: 4,
    title: "Image Title Here",
    category: "ui-ux",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
    alt: "Creative portfolio item 4"
  },
  {
    id: 5,
    title: "Image Title Here",
    category: "video",
    image: "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
    alt: "Creative portfolio item 5"
  },
  {
    id: 6,
    title: "Image Title Here",
    category: "brand",
    image: "https://images.unsplash.com/photo-1533158628620-7e35717d36e8?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
    alt: "Creative portfolio item 6"
  },
  {
    id: 7,
    title: "Image Title Here",
    category: "mansory", 
    image: "https://images.unsplash.com/photo-1572021335469-31706a17aaef?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
    alt: "Creative portfolio item 7"
  },
  {
    id: 8,
    title: "Image Title Here",
    category: "ui-ux",
    image: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
    alt: "Creative portfolio item 8"
  }
];

const filters = [
  { id: "all", label: "All" },
  { id: "brand", label: "Brand" },
  { id: "mansory", label: "Mansory" },
  { id: "planding", label: "Planding" },
  { id: "ui-ux", label: "UI/UX" },
  { id: "video", label: "Video" }
];

export default function PortfolioSection() {
  const [activeFilter, setActiveFilter] = useState("all");

  const filteredItems = activeFilter === "all" 
    ? portfolioItems 
    : portfolioItems.filter(item => item.category === activeFilter);

  const handleFilterChange = (filterId: string) => {
    setActiveFilter(filterId);
    
    // GSAP animation for filter transition
    if (typeof window !== "undefined" && window.gsap) {
      window.gsap.fromTo('.portfolio-item', 
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.5, stagger: 0.1 }
      );
    }
  };

  return (
    <section id="portfolio" className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-sm font-medium text-gray-500 uppercase tracking-wider mb-4" data-testid="text-portfolio-label">
            Portfolio
          </p>
          <h2 className="text-4xl lg:text-5xl font-heading font-bold text-gray-800 mb-4" data-testid="text-portfolio-title">
            All works, all play
          </h2>
        </div>
        
        {/* Portfolio Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {filters.map((filter) => (
            <button
              key={filter.id}
              onClick={() => handleFilterChange(filter.id)}
              className={`px-6 py-2 text-sm font-medium transition-all hover:text-blue-500 ${
                activeFilter === filter.id
                  ? "text-blue-500 border-b-2 border-blue-500"
                  : "text-gray-600"
              }`}
              data-testid={`filter-${filter.id}`}
            >
              {filter.label}
            </button>
          ))}
        </div>
        
        {/* Portfolio Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 portfolio-grid">
          {filteredItems.map((item) => (
            <div 
              key={item.id}
              className="portfolio-item bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 group"
              data-testid={`portfolio-item-${item.id}`}
            >
              <div className="relative overflow-hidden">
                <img 
                  src={item.image}
                  alt={item.alt}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                  data-testid={`img-portfolio-${item.id}`}
                />
                <div className="absolute inset-0 bg-blue-500 bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300"></div>
              </div>
              <div className="p-4">
                <h4 className="font-heading font-semibold text-gray-800 text-center" data-testid={`text-portfolio-title-${item.id}`}>
                  {item.title}
                </h4>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="bg-blue-500 text-white px-8 py-3 rounded-md font-medium hover:bg-blue-600 transition-colors" data-testid="button-more-project">
            More Project
          </button>
        </div>
      </div>
    </section>
  );
}