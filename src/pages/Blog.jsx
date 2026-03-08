import React from 'react';

const Blog = () => {
    const blogPosts = [
        {
            id: 1,
            title: "The Importance of Post-Operative Care for Rescued Cows",
            excerpt: "Learn about how our specialized facility ensures that injured cows make a full and healthy recovery.",
            date: "October 12, 2023",
            image: "https://images.unsplash.com/photo-1546445317-29f4545e9d53?q=80&w=600&auto=format&fit=crop",
            author: "Dr. Sharma"
        },
        {
            id: 2,
            title: "Community Outreach: Educating Farmers on Cattle Nutrition",
            excerpt: "Our recent seminar in the neighboring villages brought together over 100 farmers to discuss sustainable feeding practices.",
            date: "September 28, 2023",
            image: "https://images.unsplash.com/photo-1596733430284-f7437764b1a9?q=80&w=600&auto=format&fit=crop",
            author: "Trust Volunteer"
        },
        {
            id: 3,
            title: "A Winter Feast: Special Jaggery Diet for the Herd",
            excerpt: "As the cold sets in, we've introduced a special warming diet for our older and more vulnerable cows.",
            date: "September 15, 2023",
            image: "https://images.unsplash.com/photo-1592534571932-1598fbe8e4fc?q=80&w=600&auto=format&fit=crop",
            author: "Nutrition Team"
        }
    ];

    return (
        <div className="pt-32 pb-16 min-h-screen bg-bg-light">
            <div className="container">
                <h1 className="heading-lg">Latest Updates & Blog</h1>
                <p className="text-muted">Read stories about our rescues, events, and educational initiatives.</p>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {blogPosts.map((post) => (
                        <div key={post.id} className="bg-white rounded-2xl shadow-sm overflow-hidden hover:shadow-lg transition-shadow duration-300 flex flex-col">
                            <div className="h-48 overflow-hidden">
                                <img
                                    src={post.image}
                                    alt={post.title}
                                    className="w-full h-full object-cover transform hover:scale-110 transition-transform duration-500"
                                />
                            </div>
                            <div className="p-6 flex flex-col flex-grow">
                                <div className="text-sm text-primary font-medium mb-2">{post.date} • {post.author}</div>
                                <h3 className="text-xl font-bold text-text-dark mb-3 line-clamp-2 hover:text-primary transition-colors cursor-pointer">
                                    {post.title}
                                </h3>
                                <p className="text-text-light mb-4 flex-grow line-clamp-3">
                                    {post.excerpt}
                                </p>
                                <button className="text-primary font-bold mt-auto w-fit hover:underline">
                                    Read More &rarr;
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Blog;
