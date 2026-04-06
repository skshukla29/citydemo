import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  FileText, 
  MapPin, 
  Clock, 
  Shield, 
  Users, 
  TrendingUp, 
  Smartphone, 
  Bell,
  Award,
  BarChart3,
  MessageSquare,
  CheckCircle
} from "lucide-react";

const Services = () => {
  const primaryServices = [
    {
      icon: FileText,
      title: "Complaint Management",
      description: "Submit, track, and resolve civic complaints with complete transparency and accountability.",
      features: ["Multi-category complaints", "Photo/video evidence", "Real-time tracking", "Auto-routing to departments"],
      color: "blue"
    },
    {
      icon: MapPin,
      title: "Location-Based Services",
      description: "GPS-enabled reporting ensures complaints reach the right local authorities instantly.",
      features: ["GPS auto-detection", "Ward-wise routing", "Nearby issues map", "Area-specific dashboards"],
      color: "green"
    },
    {
      icon: Clock,
      title: "Real-Time Tracking",
      description: "Monitor complaint status from submission to resolution with live updates and notifications.",
      features: ["Live status updates", "Timeline tracking", "SMS notifications", "Email alerts"],
      color: "purple"
    },
    {
      icon: Shield,
      title: "Government Integration",
      description: "Seamless integration with government systems for efficient complaint processing and resolution.",
      features: ["Direct department access", "Official workflows", "Compliance tracking", "Audit trails"],
      color: "red"
    }
  ];

  const additionalServices = [
    {
      icon: Users,
      title: "Citizen Portal",
      description: "Comprehensive dashboard for citizens to manage all their civic interactions."
    },
    {
      icon: TrendingUp,
      title: "Analytics & Insights", 
      description: "Data-driven insights for better civic planning and decision making."
    },
    {
      icon: Smartphone,
      title: "Mobile App",
      description: "Full-featured mobile application for complaints on-the-go."
    },
    {
      icon: Bell,
      title: "Smart Notifications",
      description: "Intelligent alert system keeping citizens informed at every step."
    },
    {
      icon: Award,
      title: "Rewards Program",
      description: "Gamification system encouraging active civic participation."
    },
    {
      icon: BarChart3,
      title: "Performance Metrics",
      description: "Transparent performance tracking for government departments."
    }
  ];

  const processSteps = [
    {
      step: 1,
      title: "Submit Complaint",
      description: "Use our web portal or mobile app to report civic issues with photos and location details.",
      icon: FileText
    },
    {
      step: 2,  
      title: "Automatic Routing",
      description: "AI-powered system routes your complaint to the appropriate government department instantly.",
      icon: MapPin
    },
    {
      step: 3,
      title: "Department Action",
      description: "Assigned officials review and take action on your complaint with regular status updates.",
      icon: Users
    },
    {
      step: 4,
      title: "Resolution & Feedback",
      description: "Get notified when resolved and provide feedback to ensure quality service delivery.",
      icon: CheckCircle
    }
  ];

  const packages = [
    {
      name: "Citizen Basic",
      price: "Free",
      description: "Essential civic reporting features for individual citizens",
      features: [
        "Submit up to 5 complaints/month",
        "Basic tracking & notifications", 
        "Photo upload (max 2MB)",
        "Community support access"
      ],
      popular: false
    },
    {
      name: "Citizen Premium", 
      price: "₹99/month",
      description: "Enhanced features for active civic participants",
      features: [
        "Unlimited complaint submissions",
        "Priority processing & support",
        "Video upload (max 50MB)",
        "Advanced analytics dashboard",
        "Rewards program access"
      ],
      popular: true
    },
    {
      name: "Government Entity",
      price: "Custom Pricing", 
      description: "Complete solution for government departments and municipalities",
      features: [
        "Multi-department integration",
        "Custom workflows & approval processes",
        "Bulk complaint management",
        "Advanced reporting & analytics",
        "24/7 dedicated support",
        "API integration & customization"
      ],
      popular: false
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 dark:from-gray-900 dark:via-gray-800 dark:to-blue-900">
      <div className="container mx-auto px-4 py-12">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
            Comprehensive Civic Solutions
          </Badge>
          <h1 className="text-4xl lg:text-6xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-6">
            Our Services
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Comprehensive digital solutions for efficient civic governance, transparent complaint management, 
            and enhanced citizen-government collaboration across India.
          </p>
        </div>

        {/* Primary Services */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {primaryServices.map((service, index) => {
            const Icon = service.icon;
            const colorClasses = {
              blue: "from-blue-500 to-blue-600",
              green: "from-green-500 to-green-600", 
              purple: "from-purple-500 to-purple-600",
              red: "from-red-500 to-red-600"
            };
            
            return (
              <Card key={index} className="hover:shadow-xl transition-shadow duration-300 border-0 shadow-lg">
                <CardHeader>
                  <div className={`w-12 h-12 bg-gradient-to-r ${colorClasses[service.color]} rounded-lg flex items-center justify-center mb-4`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <CardTitle className="text-2xl text-gray-800 dark:text-gray-200">
                    {service.title}
                  </CardTitle>
                  <CardDescription className="text-base text-gray-600 dark:text-gray-400">
                    {service.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-gray-700 dark:text-gray-300">
                        <CheckCircle className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* How It Works */}
        <Card className="mb-16 hover:shadow-lg transition-shadow duration-300">
          <CardHeader className="text-center">
            <CardTitle className="text-3xl text-blue-600 dark:text-blue-400 mb-4">How It Works</CardTitle>
            <CardDescription className="text-lg">
              Simple 4-step process to get your civic issues resolved
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {processSteps.map((step, index) => {
                const Icon = step.icon;
                return (
                  <div key={index} className="text-center">
                    <div className="relative mx-auto w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center mb-4">
                      <Icon className="w-8 h-8 text-white" />
                      <div className="absolute -top-2 -right-2 w-6 h-6 bg-yellow-400 rounded-full flex items-center justify-center text-xs font-bold text-gray-800">
                        {step.step}
                      </div>
                    </div>
                    <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-2">
                      {step.title}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Additional Services */}
        <Card className="mb-16 hover:shadow-lg transition-shadow duration-300">
          <CardHeader className="text-center">
            <CardTitle className="text-3xl text-blue-600 dark:text-blue-400 mb-4">Additional Services</CardTitle>
            <CardDescription className="text-lg">
              Comprehensive features to enhance your civic engagement experience
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {additionalServices.map((service, index) => {
                const Icon = service.icon;
                return (
                  <div key={index} className="p-6 rounded-lg border border-gray-200 dark:border-gray-700 hover:shadow-md transition-shadow duration-300">
                    <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center mb-4">
                      <Icon className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-2">
                      {service.title}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {service.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Pricing Plans */}
        <Card className="mb-16 hover:shadow-lg transition-shadow duration-300">
          <CardHeader className="text-center">
            <CardTitle className="text-3xl text-blue-600 dark:text-blue-400 mb-4">Service Plans</CardTitle>
            <CardDescription className="text-lg">
              Choose the right plan for your civic engagement needs
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {packages.map((pkg, index) => (
                <div key={index} className={`relative p-6 rounded-lg border-2 transition-colors duration-300 ${
                  pkg.popular 
                    ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20' 
                    : 'border-gray-200 dark:border-gray-700 hover:border-blue-300'
                }`}>
                  {pkg.popular && (
                    <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-blue-500 text-white">
                      Most Popular
                    </Badge>
                  )}
                  
                  <div className="text-center mb-6">
                    <h3 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-2">
                      {pkg.name}
                    </h3>
                    <div className="text-3xl font-bold text-blue-600 dark:text-blue-400 mb-2">
                      {pkg.price}
                    </div>
                    <p className="text-gray-600 dark:text-gray-400 text-sm">
                      {pkg.description}
                    </p>
                  </div>
                  
                  <ul className="space-y-3 mb-6">
                    {pkg.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start text-sm text-gray-700 dark:text-gray-300">
                        <CheckCircle className="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  
                  <Button 
                    className={`w-full ${
                      pkg.popular 
                        ? 'bg-blue-600 hover:bg-blue-700' 
                        : 'bg-gray-600 hover:bg-gray-700'
                    }`}
                  >
                    {pkg.name === 'Government Entity' ? 'Contact Sales' : 'Get Started'}
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* CTA Section */}
        <Card className="text-center bg-gradient-to-r from-blue-600 to-purple-600 text-white border-0">
          <CardContent className="p-12">
            <h2 className="text-3xl font-bold mb-4">Ready to Transform Your City?</h2>
            <p className="text-xl mb-8 opacity-90">
              Join thousands of citizens and government entities already using CitySorter 
              to create more responsive and accountable communities.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" className="bg-white text-blue-600 hover:bg-gray-100">
                Start Free Trial
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600">
                Schedule Demo
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Services;