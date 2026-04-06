import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Users,
  FileCheck,
  Clock,
  Award,
  Camera,
  MapPin,
  Smartphone,
  Shield,
  ArrowRight,
  CheckCircle,
  TrendingUp,
  Star
} from 'lucide-react';

const statsData = [
  { icon: Users, label: 'Active Citizens', value: '2.4M+', change: '+12%' },
  { icon: FileCheck, label: 'Issues Resolved', value: '45K+', change: '+23%' },
  { icon: Clock, label: 'Avg Resolution Time', value: '4.2 days', change: '-18%' },
  { icon: Award, label: 'Rewards Distributed', value: '₹12L+', change: '+45%' }
];

const features = [
  {
    icon: Camera,
    title: 'Photo & Voice Reports',
    description: 'Capture issues with photos and voice recordings in multiple languages'
  },
  {
    icon: MapPin,
    title: 'GPS Location Tracking',
    description: 'Automatic location detection for precise issue mapping and tracking'
  },
  {
    icon: Smartphone,
    title: 'Real-time Updates',
    description: 'Get instant notifications on complaint status and resolution progress'
  },
  {
    icon: Shield,
    title: 'Government Verified',
    description: 'Official platform backed by Smart Cities Mission and Digital India'
  }
];

const testimonials = [
  {
    name: 'Rajesh Kumar',
    location: 'Mumbai, Maharashtra',
    content: 'Reported a pothole and it was fixed within 3 days. The tracking feature kept me informed throughout.',
    rating: 5
  },
  {
    name: 'Priya Sharma',
    location: 'Bangalore, Karnataka',
    content: 'Excellent platform! Earned reward points for reporting streetlight issues in my neighborhood.',
    rating: 5
  },
  {
    name: 'Mohammad Ali',
    location: 'Hyderabad, Telangana',
    content: 'Voice reporting in Hindi made it so easy to report garbage collection issues.',
    rating: 5
  }
];

export default function HomePage() {
  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="relative bg-gradient-hero text-primary-foreground py-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <Badge className="mb-6 bg-primary-foreground/20 text-primary-foreground border-primary-foreground/30">
            Government of India • Smart Cities Mission
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Report • Track • Earn • Impact
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-primary-foreground/90 max-w-3xl mx-auto">
            Empowering citizens to build better cities through digital governance. 
            Report civic issues, track their resolution, and earn rewards for community participation.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 shadow-government-lg">
              Submit Your First Complaint
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button size="lg" variant="outline" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10">
              Explore Live Map
            </Button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {statsData.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <Card key={index} className="text-center shadow-government-md hover:shadow-government-lg transition-shadow">
                  <CardContent className="pt-6">
                    <div className="flex items-center justify-center mb-4">
                      <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                        <Icon className="h-6 w-6 text-primary" />
                      </div>
                    </div>
                    <div className="text-3xl font-bold text-foreground mb-1">{stat.value}</div>
                    <div className="text-sm text-muted-foreground mb-2">{stat.label}</div>
                    <Badge variant="secondary" className="text-success">
                      <TrendingUp className="h-3 w-3 mr-1" />
                      {stat.change}
                    </Badge>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="px-4 bg-muted/30">
        <div className="max-w-7xl mx-auto py-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              How CitySorter Works
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Simple 3-step process to report issues and create positive change in your community
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                step: '01',
                title: 'Report Issue',
                description: 'Take a photo, record voice message, or fill out a form to report civic issues in your area',
                icon: Camera
              },
              {
                step: '02',
                title: 'Track Progress',
                description: 'Monitor real-time updates as government departments work to resolve your complaint',
                icon: MapPin
              },
              {
                step: '03',
                title: 'Earn Rewards',
                description: 'Get coins and certificates for active participation in improving your community',
                icon: Award
              }
            ].map((item, index) => {
              const Icon = item.icon;
              return (
                <Card key={index} className="text-center shadow-government-md">
                  <CardHeader>
                    <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-4">
                      <Icon className="h-8 w-8 text-primary-foreground" />
                    </div>
                    <div className="text-4xl font-bold text-primary mb-2">{item.step}</div>
                    <CardTitle className="text-xl">{item.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base">{item.description}</CardDescription>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Powerful Features for Digital Governance
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Advanced technology meets civic responsibility
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card key={index} className="shadow-government-md hover:shadow-government-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Icon className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold text-foreground mb-2">{feature.title}</h3>
                        <p className="text-muted-foreground">{feature.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="px-4 bg-muted/30">
        <div className="max-w-7xl mx-auto py-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Citizens Making a Difference
            </h2>
            <p className="text-xl text-muted-foreground">
              Real stories from active community members
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="shadow-government-md">
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current text-yellow-500" />
                    ))}
                  </div>
                  <p className="text-muted-foreground mb-4 italic">"{testimonial.content}"</p>
                  <div>
                    <div className="font-semibold text-foreground">{testimonial.name}</div>
                    <div className="text-sm text-muted-foreground">{testimonial.location}</div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-4">
        <div className="max-w-4xl mx-auto text-center bg-gradient-primary rounded-2xl p-12 text-primary-foreground">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Make Your City Better?
          </h2>
          <p className="text-xl mb-8 text-primary-foreground/90">
            Join millions of citizens using CitySorter to create positive change in their communities
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-primary-foreground text-primary hover:bg-primary-foreground/90">
              Start Reporting Issues
            </Button>
            <Button size="lg" variant="outline" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10">
              Join as Government Staff
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}