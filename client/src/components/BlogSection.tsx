const blogPosts = [
  {
    id: 1,
    title: "Our Street Collection In 2017",
    excerpt: "This is Photoshop's version of Lorem Ipsum. Proin gravida nibh vel velit auctor aliquet. Aenean sollicitudin, lorem quis bibendum auctor,",
    date: "April 29",
    likes: 12,
    comments: 25,
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250"
  },
  {
    id: 2,
    title: "Our Street Collection In 2017", 
    excerpt: "This is Photoshop's version of Lorem Ipsum. Proin gravida nibh vel velit auctor aliquet. Aenean sollicitudin, lorem quis bibendum auctor,",
    date: "April 29",
    likes: 12,
    comments: 25,
    image: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250"
  },
  {
    id: 3,
    title: "Our Street Collection In 2017",
    excerpt: "This is Photoshop's version of Lorem Ipsum. Proin gravida nibh vel velit auctor aliquet. Aenean sollicitudin, lorem quis bibendum auctor,",
    date: "April 29", 
    likes: 12,
    comments: 25,
    image: "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250"
  }
];

export default function BlogSection() {
  return (
    <section id="blog" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        {/* Blog Header */}
        <div className="text-center mb-16">
          <p className="text-sm font-medium text-gray-500 uppercase tracking-wider mb-4" data-testid="text-blog-label">
            Blog
          </p>
          <h2 className="text-4xl lg:text-5xl font-heading font-bold text-gray-800" data-testid="text-blog-title">
            From us, with love
          </h2>
        </div>

        {/* Blog Posts Grid */}
        <div className="grid lg:grid-cols-3 gap-8">
          {blogPosts.map((post) => (
            <div 
              key={post.id}
              className="bg-white rounded-lg shadow-sm hover:shadow-lg transition-shadow duration-300 group"
              data-testid={`blog-post-${post.id}`}
            >
              <div className="relative overflow-hidden rounded-t-lg">
                <img 
                  src={post.image}
                  alt={post.title}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                  data-testid={`img-blog-${post.id}`}
                />
                <div className="absolute inset-0 bg-blue-500 bg-opacity-0 group-hover:bg-opacity-10 transition-all duration-300"></div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-heading font-semibold text-gray-800 mb-4 group-hover:text-blue-500 transition-colors" data-testid={`text-blog-title-${post.id}`}>
                  {post.title}
                </h3>
                
                {/* Blog Meta */}
                <div className="flex items-center space-x-4 text-sm text-gray-500 mb-4">
                  <span data-testid={`text-blog-date-${post.id}`}>{post.date} /</span>
                  <span data-testid={`text-blog-likes-${post.id}`}>Like {post.likes} /</span>
                  <span data-testid={`text-blog-comments-${post.id}`}>Comment {post.comments}</span>
                </div>
                
                <p className="text-gray-600 text-sm leading-relaxed mb-6" data-testid={`text-blog-excerpt-${post.id}`}>
                  {post.excerpt}
                </p>
                
                <button className="text-blue-500 font-medium text-sm hover:text-blue-600 transition-colors" data-testid={`button-read-more-${post.id}`}>
                  Read More
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="bg-blue-500 text-white px-8 py-3 rounded-md font-medium hover:bg-blue-600 transition-colors" data-testid="button-more-post">
            More Post
          </button>
        </div>
      </div>
    </section>
  );
}