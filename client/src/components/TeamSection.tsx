const teamMembers = [
  {
    id: 1,
    name: "Morgan Stown",
    role: "Art Director",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300"
  },
  {
    id: 2,
    name: "John Doe", 
    role: "Designer",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300"
  },
  {
    id: 3,
    name: "Alex Wilshere",
    role: "Art Director", 
    image: "https://images.unsplash.com/photo-1494790108755-2616b612b1a4?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300"
  },
  {
    id: 4,
    name: "Rash Adhik",
    role: "Director",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300"
  }
];

const testimonials = [
  {
    id: 1,
    text: "Efficiently unleash cross-media information without cross-media value. Quickly maximize timely deliverables for real-time schemas. Dramatically maintain clicks-and-mortar solutions without functional solutions.",
    author: "Nattasha - UI designer"
  },
  {
    id: 2, 
    text: "Efficiently unleash cross-media information without cross-media value. Quickly maximize timely deliverables for real-time schemas. Dramatically maintain clicks-and-mortar solutions without functional solutions.",
    author: "Nattasha - UI designer"
  },
  {
    id: 3,
    text: "Efficiently unleash cross-media information without cross-media value. Quickly maximize timely deliverables for real-time schemas. Dramatically maintain clicks-and-mortar solutions without functional solutions.", 
    author: "Nattasha - UI designer"
  }
];

export default function TeamSection() {
  return (
    <section id="team" className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        {/* Team Header */}
        <div className="text-center mb-16">
          <p className="text-sm font-medium text-gray-500 uppercase tracking-wider mb-4" data-testid="text-team-label">
            Team
          </p>
          <h2 className="text-4xl lg:text-5xl font-heading font-bold text-gray-800" data-testid="text-team-title">
            Qualified professionals
          </h2>
        </div>

        {/* Team Members Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {teamMembers.map((member) => (
            <div 
              key={member.id}
              className="text-center group"
              data-testid={`team-member-${member.id}`}
            >
              <div className="relative mb-6 mx-auto w-48 h-48">
                <img 
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover rounded-lg shadow-lg group-hover:shadow-xl transition-shadow duration-300"
                  data-testid={`img-team-${member.id}`}
                />
                <div className="absolute inset-0 bg-blue-500 bg-opacity-0 group-hover:bg-opacity-10 transition-all duration-300 rounded-lg"></div>
              </div>
              <h3 className="text-xl font-heading font-semibold text-gray-800 mb-2" data-testid={`text-member-name-${member.id}`}>
                {member.name}
              </h3>
              <p className="text-gray-600" data-testid={`text-member-role-${member.id}`}>
                {member.role}
              </p>
            </div>
          ))}
        </div>

        {/* Testimonials Carousel */}
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <div 
                key={testimonial.id}
                className="bg-white p-6 rounded-lg shadow-sm"
                data-testid={`testimonial-${testimonial.id}`}
              >
                <p className="text-gray-600 text-sm leading-relaxed mb-4" data-testid={`text-testimonial-${testimonial.id}`}>
                  {testimonial.text}
                </p>
                <div className="flex items-center">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mr-3">
                    <svg className="w-4 h-4 text-blue-500" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                    </svg>
                  </div>
                  <p className="text-sm font-medium text-gray-800" data-testid={`text-author-${testimonial.id}`}>
                    {testimonial.author}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}