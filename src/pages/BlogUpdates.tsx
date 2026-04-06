import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Calendar, Clock, User, Tag, Search, ArrowRight, TrendingUp, Eye } from "lucide-react";

const BlogUpdates = () => {
  const featuredPost = {
    id: 1,
    title: "CitySorter Achieves 50,000+ Active Citizens Milestone",
    excerpt: "We're thrilled to announce that CitySorter has reached a major milestone of 50,000+ active citizens across 25+ cities in India. This achievement reflects our commitment to transparent civic governance.",
    content: "This milestone represents more than just numbers—it represents 50,000 voices being heard, 25,000+ complaints resolved, and countless improvements to urban infrastructure across India...",
    author: "CitySorter Team",
    date: "2025-09-20",
    category: "Company News",
    readTime: "5 min read",
    views: "2,431",
    image: "/api/placeholder/800/400",
    featured: true
  };

  const blogPosts = [
    {
      id: 2,
      title: "How AI is Revolutionizing Civic Complaint Resolution",
      excerpt: "Discover how our AI-powered routing system has improved complaint resolution times by 60% across all partner cities.",
      author: "Dr. Rajesh Kumar",
      date: "2025-09-18",
      category: "Technology",
      readTime: "4 min read",
      views: "1,892",
      image: "/api/placeholder/400/250"
    },
    {
      id: 3,
      title: "Success Story: How Mumbai Reduced Road Repair Time by 70%",
      excerpt: "A detailed case study of Mumbai Municipal Corporation's success with CitySorter in streamlining road maintenance operations.",
      author: "Priya Sharma",
      date: "2025-09-15",
      category: "Case Study",
      readTime: "6 min read", 
      views: "3,156",
      image: "/api/placeholder/400/250"
    },
    {
      id: 4,
      title: "Digital India Initiative: CitySorter's Role in Smart Cities",
      excerpt: "How CitySorter aligns with the Digital India mission to create technology-enabled urban governance solutions.",
      author: "Amit Patel",
      date: "2025-09-12",
      category: "Government",
      readTime: "5 min read",
      views: "2,744",
      image: "/api/placeholder/400/250"
    },
    {
      id: 5,
      title: "Citizen Rewards Program: Gamifying Civic Engagement",
      excerpt: "Learn about our new rewards system that encourages active civic participation through points, badges, and community recognition.",
      author: "Sarah Johnson",
      date: "2025-09-10",
      category: "Product Update",
      readTime: "3 min read",
      views: "1,567",
      image: "/api/placeholder/400/250"
    },
    {
      id: 6,
      title: "Security First: How We Protect Your Civic Data",
      excerpt: "An in-depth look at CitySorter's security measures, compliance standards, and privacy protection protocols.",
      author: "Security Team",
      date: "2025-09-08",
      category: "Security",
      readTime: "7 min read",
      views: "987",
      image: "/api/placeholder/400/250"
    },
    {
      id: 7,
      title: "Mobile App Update: New Features for Better User Experience",
      excerpt: "Discover the latest features in our mobile app including voice complaints, dark mode, and enhanced navigation.",
      author: "Product Team",
      date: "2025-09-05",
      category: "Product Update",
      readTime: "4 min read",
      views: "2,103",
      image: "/api/placeholder/400/250"
    }
  ];

  const categories = [
    { name: "All", count: 25 },
    { name: "Company News", count: 8 },
    { name: "Technology", count: 6 },
    { name: "Case Study", count: 5 },
    { name: "Government", count: 4 },
    { name: "Product Update", count: 7 },
    { name: "Security", count: 3 }
  ];

  const popularPosts = [
    { title: "Complete Guide to Filing Civic Complaints", views: "12,456" },
    { title: "Understanding Your Rights as a Citizen", views: "8,923" },
    { title: "How to Track Your Complaint Status", views: "7,234" },
    { title: "CitySorter Mobile App Tutorial", views: "6,789" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 dark:from-gray-900 dark:via-gray-800 dark:to-blue-900">
      <div className="container mx-auto px-4 py-12">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
            Latest News & Updates
          </Badge>
          <h1 className="text-4xl lg:text-6xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-6">
            Blog & Updates
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Stay informed about the latest developments in civic governance, technology updates, 
            success stories, and insights from the CitySorter community.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Featured Post */}
            <Card className="mb-12 overflow-hidden hover:shadow-xl transition-shadow duration-300">
              <div className="relative">
                <div className="h-64 bg-gradient-to-r from-blue-500 to-purple-600"></div>
                <Badge className="absolute top-4 left-4 bg-yellow-500 text-yellow-900">
                  Featured
                </Badge>
              </div>
              <CardContent className="p-8">
                <div className="flex items-center gap-4 mb-4 text-sm text-gray-600 dark:text-gray-400">
                  <div className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    {new Date(featuredPost.date).toLocaleDateString()}
                  </div>
                  <div className="flex items-center gap-1">
                    <User className="w-4 h-4" />
                    {featuredPost.author}
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    {featuredPost.readTime}
                  </div>
                  <div className="flex items-center gap-1">
                    <Eye className="w-4 h-4" />
                    {featuredPost.views}
                  </div>
                </div>
                
                <Badge className="mb-4" variant="secondary">
                  {featuredPost.category}
                </Badge>
                
                <h2 className="text-3xl font-bold text-gray-800 dark:text-gray-200 mb-4">
                  {featuredPost.title}
                </h2>
                
                <p className="text-gray-600 dark:text-gray-400 text-lg mb-6 leading-relaxed">
                  {featuredPost.excerpt}
                </p>
                
                <Button className="group">
                  Read Full Article
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </CardContent>
            </Card>

            {/* Search Bar */}
            <div className="mb-8">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <Input 
                  placeholder="Search articles, case studies, updates..." 
                  className="pl-10 py-3 text-base"
                />
              </div>
            </div>

            {/* Blog Posts Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
              {blogPosts.map((post) => (
                <Card key={post.id} className="overflow-hidden hover:shadow-lg transition-shadow duration-300 group cursor-pointer">
                  <div className="h-48 bg-gradient-to-br from-gray-200 to-gray-300 dark:from-gray-700 dark:to-gray-800"></div>
                  <CardContent className="p-6">
                    <div className="flex items-center gap-3 mb-3 text-xs text-gray-500 dark:text-gray-400">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {new Date(post.date).toLocaleDateString()}
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {post.readTime}
                      </div>
                      <div className="flex items-center gap-1">
                        <Eye className="w-3 h-3" />
                        {post.views}
                      </div>
                    </div>
                    
                    <Badge className="mb-3" variant="outline">
                      {post.category}
                    </Badge>
                    
                    <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-3 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                      {post.title}
                    </h3>
                    
                    <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-3">
                      {post.excerpt}
                    </p>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400">
                        <User className="w-3 h-3" />
                        {post.author}
                      </div>
                      <Button variant="ghost" size="sm" className="group">
                        Read More
                        <ArrowRight className="w-3 h-3 ml-1 group-hover:translate-x-1 transition-transform" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Load More */}
            <div className="text-center">
              <Button variant="outline" size="lg">
                Load More Articles
              </Button>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Categories */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Tag className="w-5 h-5" />
                  Categories
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {categories.map((category) => (
                  <div 
                    key={category.name}
                    className="flex items-center justify-between p-2 rounded hover:bg-gray-100 dark:hover:bg-gray-800 cursor-pointer transition-colors"
                  >
                    <span className="text-sm text-gray-700 dark:text-gray-300">
                      {category.name}
                    </span>
                    <Badge variant="secondary" className="text-xs">
                      {category.count}
                    </Badge>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Popular Posts */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5" />
                  Popular Posts
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {popularPosts.map((post, index) => (
                  <div key={index} className="group cursor-pointer">
                    <h4 className="text-sm font-medium text-gray-800 dark:text-gray-200 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors mb-1">
                      {post.title}
                    </h4>
                    <div className="flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400">
                      <Eye className="w-3 h-3" />
                      {post.views} views
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Newsletter Signup */}
            <Card className="bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
              <CardHeader>
                <CardTitle className="text-blue-600 dark:text-blue-400">
                  Stay Updated
                </CardTitle>
                <CardDescription>
                  Get the latest civic governance insights delivered to your inbox.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Input placeholder="Enter your email" type="email" />
                <Button className="w-full" size="sm">
                  Subscribe
                </Button>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  No spam. Unsubscribe anytime.
                </p>
              </CardContent>
            </Card>

            {/* Recent Updates */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Updates</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="text-sm">
                  <div className="font-medium text-gray-800 dark:text-gray-200">Mobile App v2.1 Released</div>
                  <div className="text-gray-500 dark:text-gray-400 text-xs">2 days ago</div>
                </div>
                <div className="text-sm">
                  <div className="font-medium text-gray-800 dark:text-gray-200">New Partnership with Pune MC</div>
                  <div className="text-gray-500 dark:text-gray-400 text-xs">1 week ago</div>
                </div>
                <div className="text-sm">
                  <div className="font-medium text-gray-800 dark:text-gray-200">Dark Mode Feature Added</div>
                  <div className="text-gray-500 dark:text-gray-400 text-xs">2 weeks ago</div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogUpdates;