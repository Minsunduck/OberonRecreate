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
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300"
  },
  {
    id: 4,
    name: "Rash Adhik",
    role: "Director",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300"
  }
];

const testimonials = [
  {
    id: 1,
    content: "Efficiently unleash cross-media information without cross-media value. Quickly maximize timely deliverables for real-time schemas. Dramatically maintain clicks-and-mortar solutions without functional solutions.",
    author: "Nattasha",
    role: "UI Designer"
  },
  {
    id: 2,
    content: "Efficiently unleash cross-media information without cross-media value. Quickly maximize timely deliverables for real-time schemas. Dramatically maintain clicks-and-mortar solutions without functional solutions.",
    author: "Nattasha",
    role: "UI Designer"
  },
  {
    id: 3,
    content: "Efficiently unleash cross-media information without cross-media value. Quickly maximize timely deliverables for real-time schemas. Dramatically maintain clicks-and-mortar solutions without functional solutions.",
    author: "Nattasha",
    role: "UI Designer"
  }
];

export default function TeamSection() {
  return (
    <section id="team" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-sm font-medium text-gray-500 uppercase tracking-wider mb-4" data-testid="text-team-label">
            Team
          </p>
          <h2 className="text-4xl lg:text-5xl font-heading font-bold text-gray-800" data-testid="text-team-title">
            Qualified professionals
          </h2>
        </div>
        
        {/* Team Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {teamMembers.map((member) => (
            <div 
              key={member.id}
              className="text-center group"
              data-testid={`team-member-${member.id}`}
            >
              <div className="relative mb-6 overflow-hidden rounded-lg">
                <img 
                  src={member.image}
                  alt={`${member.name} - ${member.role}`}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                  data-testid={`img-team-${member.id}`}
                />
                <div className="absolute inset-0 bg-blue-500 bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300"></div>
              </div>
              <h3 className="text-xl font-heading font-semibold text-gray-800 mb-2" data-testid={`text-team-name-${member.id}`}>
                {member.name}
              </h3>
              <p className="text-gray-600" data-testid={`text-team-role-${member.id}`}>
                {member.role}
              </p>
            </div>
          ))}
        </div>

        {/* Testimonials Slider */}
        <div className="bg-gray-50 rounded-2xl p-8 lg:p-12">
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-3 gap-8">
              {testimonials.map((testimonial) => (
                <div 
                  key={testimonial.id}
                  className="text-center"
                  data-testid={`testimonial-${testimonial.id}`}
                >
                  <p className="text-gray-600 mb-6 leading-relaxed" data-testid={`text-testimonial-content-${testimonial.id}`}>
                    "{testimonial.content}"
                  </p>
                  <div>
                    <p className="font-semibold text-gray-800" data-testid={`text-testimonial-author-${testimonial.id}`}>
                      {testimonial.author}
                    </p>
                    <p className="text-sm text-gray-500" data-testid={`text-testimonial-role-${testimonial.id}`}>
                      {testimonial.role}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}