const blogPosts = [
  {
    id: 1,
    title: "Our Street Collection In 2017",
    date: "April 29",
    likes: 12,
    comments: 25,
    excerpt: "This is Photoshop's version of Lorem Ipsum. Proin gravida nibh vel velit auctor aliquet. Aenean sollicitudin, lorem quis bibendum auctor,",
    image: "https://images.unsplash.com/photo-1523726491678-bf852e717f6a?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250"
  },
  {
    id: 2,
    title: "Our Street Collection In 2017",
    date: "April 29",
    likes: 12,
    comments: 25,
    excerpt: "This is Photoshop's version of Lorem Ipsum. Proin gravida nibh vel velit auctor aliquet. Aenean sollicitudin, lorem quis bibendum auctor,",
    image: "https://images.unsplash.com/photo-1493612276216-ee3925520721?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250"
  },
  {
    id: 3,
    title: "Our Street Collection In 2017",
    date: "April 29",
    likes: 12,
    comments: 25,
    excerpt: "This is Photoshop's version of Lorem Ipsum. Proin gravida nibh vel velit auctor aliquet. Aenean sollicitudin, lorem quis bibendum auctor,",
    image: "https://images.unsplash.com/photo-1558655146-d09347e92766?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250"
  }
];

export default function BlogSection() {
  return (
    <section id="blog" className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-sm font-medium text-gray-500 uppercase tracking-wider mb-4" data-testid="text-blog-label">
            Blog
          </p>
          <h2 className="text-4xl lg:text-5xl font-heading font-bold text-gray-800" data-testid="text-blog-title">
            From us, with love
          </h2>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post) => (
            <article 
              key={post.id}
              className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 group"
              data-testid={`blog-post-${post.id}`}
            >
              <div className="relative overflow-hidden">
                <img 
                  src={post.image}
                  alt={post.title}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                  data-testid={`img-blog-${post.id}`}
                />
                <div className="absolute inset-0 bg-blue-500 bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300"></div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-heading font-semibold text-gray-800 mb-4 group-hover:text-blue-600 transition-colors" data-testid={`text-blog-title-${post.id}`}>
                  {post.title}
                </h3>
                
                <div className="flex items-center text-sm text-gray-500 mb-4 space-x-4">
                  <span data-testid={`text-blog-date-${post.id}`}>{post.date} /</span>
                  <span data-testid={`text-blog-likes-${post.id}`}>Like {post.likes} /</span>
                  <span data-testid={`text-blog-comments-${post.id}`}>Comment {post.comments}</span>
                </div>
                
                <p className="text-gray-600 mb-4 leading-relaxed" data-testid={`text-blog-excerpt-${post.id}`}>
                  {post.excerpt}
                </p>
                
                <button className="text-blue-500 font-medium text-sm hover:text-blue-600 transition-colors" data-testid={`button-read-more-${post.id}`}>
                  Read More
                </button>
              </div>
            </article>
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