import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Users, Target, Award, Shield, Heart, Zap } from "lucide-react";

const AboutUs = () => {
  const stats = [
    { label: "Active Citizens", value: "50,000+", icon: Users },
    { label: "Complaints Resolved", value: "25,000+", icon: Target },
    { label: "Government Partners", value: "150+", icon: Award },
    { label: "Cities Covered", value: "25+", icon: Shield }
  ];

  const values = [
    {
      icon: Heart,
      title: "Citizen-Centric",
      description: "We put citizens at the heart of everything we do, ensuring their voices are heard and concerns addressed."
    },
    {
      icon: Shield,
      title: "Transparency",
      description: "Complete transparency in complaint tracking, resolution process, and government accountability."
    },
    {
      icon: Zap,
      title: "Efficiency",
      description: "Streamlined processes and AI-powered routing ensure faster resolution of civic issues."
    }
  ];

  const team = [
    {
      name: "Dr. Rajesh Kumar",
      role: "Chief Technology Officer",
      experience: "15+ years in GovTech",
      education: "IIT Delhi, Stanford University"
    },
    {
      name: "Priya Sharma",
      role: "Head of Civic Relations",
      experience: "12+ years in Public Administration",
      education: "LBSNAA, JNU Delhi"
    },
    {
      name: "Amit Patel",
      role: "Data Science Lead",
      experience: "10+ years in AI/ML",
      education: "IISc Bangalore, MIT"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 dark:from-gray-900 dark:via-gray-800 dark:to-blue-900">
      <div className="container mx-auto px-4 py-12">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
            Transforming Civic Governance Since 2022
          </Badge>
          <h1 className="text-4xl lg:text-6xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-6">
            About CitySorter
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
            India's most trusted digital platform for civic engagement, connecting citizens directly with government 
            authorities to create transparent, accountable, and efficient urban governance.
          </p>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow duration-300">
                <CardHeader className="pb-2">
                  <div className="mx-auto w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                  </div>
                  <CardTitle className="text-3xl font-bold text-blue-600 dark:text-blue-400">
                    {stat.value}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 dark:text-gray-400 font-medium">{stat.label}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Mission & Vision */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          <Card className="hover:shadow-lg transition-shadow duration-300">
            <CardHeader>
              <CardTitle className="text-2xl text-blue-600 dark:text-blue-400">Our Mission</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                To revolutionize civic engagement in India by providing a transparent, efficient, and user-friendly 
                digital platform that empowers citizens to report issues, track resolutions, and actively participate 
                in improving their communities.
              </p>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                We believe every citizen deserves a voice in governance and every complaint deserves a swift, 
                transparent resolution backed by accountability at every level.
              </p>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow duration-300">
            <CardHeader>
              <CardTitle className="text-2xl text-blue-600 dark:text-blue-400">Our Vision</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                To create smart, responsive cities across India where technology bridges the gap between citizens 
                and government, fostering a culture of transparency, accountability, and collaborative problem-solving.
              </p>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                By 2030, we envision CitySorter as the primary platform for civic engagement in 100+ Indian cities, 
                setting the global standard for digital governance solutions.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Core Values */}
        <Card className="mb-16 hover:shadow-lg transition-shadow duration-300">
          <CardHeader className="text-center">
            <CardTitle className="text-3xl text-blue-600 dark:text-blue-400 mb-4">Our Core Values</CardTitle>
            <CardDescription className="text-lg">
              The principles that guide everything we do
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {values.map((value, index) => {
                const Icon = value.icon;
                return (
                  <div key={index} className="text-center">
                    <div className="mx-auto w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center mb-4">
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-3">
                      {value.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                      {value.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Leadership Team */}
        <Card className="mb-16 hover:shadow-lg transition-shadow duration-300">
          <CardHeader className="text-center">
            <CardTitle className="text-3xl text-blue-600 dark:text-blue-400 mb-4">Leadership Team</CardTitle>
            <CardDescription className="text-lg">
              Experienced professionals dedicated to transforming civic governance
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {team.map((member, index) => (
                <div key={index} className="text-center">
                  <div className="mx-auto w-24 h-24 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center mb-4">
                    <span className="text-2xl font-bold text-white">
                      {member.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-2">
                    {member.name}
                  </h3>
                  <p className="text-blue-600 dark:text-blue-400 font-medium mb-2">
                    {member.role}
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                    {member.experience}
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-500">
                    {member.education}
                  </p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Government Partnerships */}
        <Card className="mb-16 hover:shadow-lg transition-shadow duration-300">
          <CardHeader className="text-center">
            <CardTitle className="text-3xl text-blue-600 dark:text-blue-400 mb-4">Government Partnerships</CardTitle>
            <CardDescription className="text-lg">
              Trusted by government authorities across India
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
              <div className="p-4">
                <div className="text-2xl font-bold text-gray-700 dark:text-gray-300">Maharashtra</div>
                <div className="text-sm text-gray-500">15+ Cities</div>
              </div>
              <div className="p-4">
                <div className="text-2xl font-bold text-gray-700 dark:text-gray-300">Gujarat</div>
                <div className="text-sm text-gray-500">8+ Cities</div>
              </div>
              <div className="p-4">
                <div className="text-2xl font-bold text-gray-700 dark:text-gray-300">Karnataka</div>
                <div className="text-sm text-gray-500">6+ Cities</div>
              </div>
              <div className="p-4">
                <div className="text-2xl font-bold text-gray-700 dark:text-gray-300">Tamil Nadu</div>
                <div className="text-sm text-gray-500">5+ Cities</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Certifications & Awards */}
        <Card className="hover:shadow-lg transition-shadow duration-300">
          <CardHeader className="text-center">
            <CardTitle className="text-3xl text-blue-600 dark:text-blue-400 mb-4">Recognition & Certifications</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 text-center">
              <div className="p-4">
                <Badge className="mb-2 bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">
                  🏆 Award
                </Badge>
                <div className="font-semibold">Digital India Excellence Award 2024</div>
                <div className="text-sm text-gray-500">Ministry of Electronics & IT</div>
              </div>
              <div className="p-4">
                <Badge className="mb-2 bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                  🔒 Security
                </Badge>
                <div className="font-semibold">ISO 27001:2013 Certified</div>
                <div className="text-sm text-gray-500">Information Security Management</div>
              </div>
              <div className="p-4">
                <Badge className="mb-2 bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
                  🌐 Compliance
                </Badge>
                <div className="font-semibold">GDPR Compliant</div>
                <div className="text-sm text-gray-500">Data Protection Standards</div>
              </div>
              <div className="p-4">
                <Badge className="mb-2 bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200">
                  🚀 Innovation
                </Badge>
                <div className="font-semibold">Startup India Recognized</div>
                <div className="text-sm text-gray-500">DPIIT Certification</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AboutUs;