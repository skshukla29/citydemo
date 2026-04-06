import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  MessageSquare, 
  Send, 
  Building, 
  Users, 
  Globe,
  Facebook,
  Twitter,
  Linkedin,
  Instagram
} from "lucide-react";

const Contact = () => {
  const contactInfo = [
    {
      icon: MapPin,
      title: "Head Office",
      details: [
        "CitySorter Technologies Pvt. Ltd.",
        "Tech Park, Bandra-Kurla Complex",
        "Mumbai, Maharashtra 400051",
        "India"
      ],
      color: "blue"
    },
    {
      icon: Phone,
      title: "Phone Support",
      details: [
        "Citizen Helpline: 1800-123-4567",
        "Government Support: +91-22-1234-5678",
        "Technical Support: +91-22-1234-5679",
        "Business Inquiries: +91-22-1234-5680"
      ],
      color: "green"
    },
    {
      icon: Mail,
      title: "Email Support", 
      details: [
        "General: info@citysorter.in",
        "Support: support@citysorter.in",
        "Business: business@citysorter.in",
        "Press: press@citysorter.in"
      ],
      color: "purple"
    },
    {
      icon: Clock,
      title: "Business Hours",
      details: [
        "Monday - Friday: 9:00 AM - 8:00 PM",
        "Saturday: 10:00 AM - 6:00 PM", 
        "Sunday: Emergency Support Only",
        "24/7 Online Portal Available"
      ],
      color: "orange"
    }
  ];

  const regionalOffices = [
    {
      city: "Mumbai",
      address: "BKC, Mumbai - 400051",
      phone: "+91-22-1234-5678",
      type: "Head Office"
    },
    {
      city: "Delhi",
      address: "CP, New Delhi - 110001", 
      phone: "+91-11-1234-5678",
      type: "Regional Office"
    },
    {
      city: "Bangalore",
      address: "Electronic City, Bangalore - 560100",
      phone: "+91-80-1234-5678", 
      type: "Tech Center"
    },
    {
      city: "Pune",
      address: "Hinjewadi, Pune - 411057",
      phone: "+91-20-1234-5678",
      type: "Operations Center"
    }
  ];

  const socialLinks = [
    { icon: Facebook, name: "Facebook", url: "#", color: "blue" },
    { icon: Twitter, name: "Twitter", url: "#", color: "sky" },
    { icon: Linkedin, name: "LinkedIn", url: "#", color: "blue" },
    { icon: Instagram, name: "Instagram", url: "#", color: "pink" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 dark:from-gray-900 dark:via-gray-800 dark:to-blue-900">
      <div className="container mx-auto px-4 py-12">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
            Get In Touch
          </Badge>
          <h1 className="text-4xl lg:text-6xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-6">
            Contact Us
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Have questions about CitySorter? Need support with your civic complaints? 
            Want to partner with us? We're here to help and would love to hear from you.
          </p>
        </div>

        {/* Contact Information Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {contactInfo.map((info, index) => {
            const Icon = info.icon;
            const colorClasses = {
              blue: "from-blue-500 to-blue-600",
              green: "from-green-500 to-green-600",
              purple: "from-purple-500 to-purple-600", 
              orange: "from-orange-500 to-orange-600"
            };
            
            return (
              <Card key={index} className="hover:shadow-lg transition-shadow duration-300">
                <CardHeader className="text-center pb-4">
                  <div className={`mx-auto w-12 h-12 bg-gradient-to-r ${colorClasses[info.color]} rounded-lg flex items-center justify-center mb-4`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <CardTitle className="text-lg text-gray-800 dark:text-gray-200">
                    {info.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  {info.details.map((detail, idx) => (
                    <p key={idx} className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                      {detail}
                    </p>
                  ))}
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Contact Form */}
          <Card className="hover:shadow-lg transition-shadow duration-300">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-2xl text-blue-600 dark:text-blue-400">
                <MessageSquare className="w-6 h-6" />
                Send us a Message
              </CardTitle>
              <CardDescription>
                Fill out the form below and we'll get back to you within 24 hours.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">
                    First Name *
                  </label>
                  <Input placeholder="Enter your first name" />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">
                    Last Name *
                  </label>
                  <Input placeholder="Enter your last name" />
                </div>
              </div>
              
              <div>
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">
                  Email Address *
                </label>
                <Input type="email" placeholder="Enter your email address" />
              </div>
              
              <div>
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">
                  Phone Number
                </label>
                <Input type="tel" placeholder="Enter your phone number" />
              </div>
              
              <div>
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">
                  Subject *
                </label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select inquiry type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="general">General Inquiry</SelectItem>
                    <SelectItem value="support">Technical Support</SelectItem>
                    <SelectItem value="partnership">Partnership Opportunity</SelectItem>
                    <SelectItem value="complaint">Complaint Issue</SelectItem>
                    <SelectItem value="business">Business Inquiry</SelectItem>
                    <SelectItem value="press">Press & Media</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div>
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">
                  Message *
                </label>
                <Textarea 
                  placeholder="Please describe your inquiry in detail..." 
                  rows={5}
                />
              </div>
              
              <div className="flex items-center gap-2">
                <input type="checkbox" id="privacy" className="rounded" />
                <label htmlFor="privacy" className="text-sm text-gray-600 dark:text-gray-400">
                  I agree to the <span className="text-blue-600 dark:text-blue-400 underline cursor-pointer">Privacy Policy</span> and <span className="text-blue-600 dark:text-blue-400 underline cursor-pointer">Terms of Service</span>
                </label>
              </div>
              
              <Button className="w-full" size="lg">
                <Send className="w-4 h-4 mr-2" />
                Send Message
              </Button>
            </CardContent>
          </Card>

          {/* Map and Additional Info */}
          <div className="space-y-6">
            {/* Interactive Map Placeholder */}
            <Card className="hover:shadow-lg transition-shadow duration-300">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-2xl text-blue-600 dark:text-blue-400">
                  <MapPin className="w-6 h-6" />
                  Find Us
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64 bg-gradient-to-br from-blue-100 to-purple-100 dark:from-blue-900 dark:to-purple-900 rounded-lg flex items-center justify-center mb-4">
                  <div className="text-center">
                    <MapPin className="w-12 h-12 text-blue-600 dark:text-blue-400 mx-auto mb-4" />
                    <p className="text-gray-600 dark:text-gray-400">
                      Interactive Map
                    </p>
                    <p className="text-sm text-gray-500 dark:text-gray-500">
                      BKC, Mumbai, Maharashtra
                    </p>
                  </div>
                </div>
                <Button variant="outline" className="w-full">
                  Get Directions
                </Button>
              </CardContent>
            </Card>

            {/* Regional Offices */}
            <Card className="hover:shadow-lg transition-shadow duration-300">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-xl text-blue-600 dark:text-blue-400">
                  <Building className="w-5 h-5" />
                  Our Offices
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {regionalOffices.map((office, index) => (
                  <div key={index} className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-semibold text-gray-800 dark:text-gray-200">
                        {office.city}
                      </h3>
                      <Badge variant="outline" className="text-xs">
                        {office.type}
                      </Badge>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                      {office.address}
                    </p>
                    <p className="text-sm text-blue-600 dark:text-blue-400">
                      {office.phone}
                    </p>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>

        {/* FAQ Section */}
        <Card className="mb-16 hover:shadow-lg transition-shadow duration-300">
          <CardHeader className="text-center">
            <CardTitle className="text-3xl text-blue-600 dark:text-blue-400 mb-4">
              Frequently Asked Questions
            </CardTitle>
            <CardDescription className="text-lg">
              Quick answers to common questions about CitySorter
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div>
                  <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">
                    How do I submit a complaint?
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    You can submit complaints through our web portal, mobile app, or by calling our helpline. 
                    Simply provide the issue details, location, and photo evidence if available.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">
                    How long does resolution take?
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Resolution times vary by complaint type and city. Most issues are acknowledged within 24 hours 
                    and resolved within 7-15 days depending on complexity.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">
                    Is CitySorter free to use?
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Yes! Basic complaint submission and tracking is completely free for all citizens. 
                    We also offer premium features for enhanced experience.
                  </p>
                </div>
              </div>
              <div className="space-y-6">
                <div>
                  <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">
                    Which cities are supported?
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    We currently support 25+ cities across India including Mumbai, Delhi, Bangalore, 
                    Pune, and more. Check our services page for the complete list.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">
                    How can my city join CitySorter?
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Government entities can contact our business team to discuss partnership opportunities. 
                    We provide comprehensive onboarding and training support.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">
                    Is my data secure?
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Absolutely. We follow international security standards including ISO 27001 certification 
                    and are GDPR compliant for complete data protection.
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Social Media & Call-to-Action */}
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-800 dark:text-gray-200 mb-4">
            Stay Connected
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-8">
            Follow us on social media for the latest updates and civic governance insights
          </p>
          
          <div className="flex justify-center gap-4 mb-8">
            {socialLinks.map((social, index) => {
              const Icon = social.icon;
              const colorClasses = {
                blue: "hover:bg-blue-600",
                sky: "hover:bg-sky-600", 
                pink: "hover:bg-pink-600"
              };
              
              return (
                <Button
                  key={index}
                  variant="outline"
                  size="lg"
                  className={`${colorClasses[social.color]} hover:text-white transition-colors duration-300`}
                >
                  <Icon className="w-5 h-5 mr-2" />
                  {social.name}
                </Button>
              );
            })}
          </div>

          <Card className="bg-gradient-to-r from-blue-600 to-purple-600 text-white border-0">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold mb-4">Ready to Make a Difference?</h3>
              <p className="text-lg mb-6 opacity-90">
                Join thousands of citizens already using CitySorter to improve their communities
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" variant="secondary" className="bg-white text-blue-600 hover:bg-gray-100">
                  Start Using CitySorter
                </Button>
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600">
                  Schedule a Demo
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Contact;