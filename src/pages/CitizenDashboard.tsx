import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import {
  Camera,
  Mic,
  MapPin,
  Upload,
  CheckCircle,
  Clock,
  AlertCircle,
  Star,
  Trophy,
  Coins,
  FileText,
  Phone,
  Mail
} from 'lucide-react';

const recentComplaints = [
  {
    id: 'CS2024001',
    title: 'Pothole on MG Road',
    category: 'Road Maintenance',
    status: 'In Progress',
    date: '2024-01-15',
    priority: 'High'
  },
  {
    id: 'CS2024002',
    title: 'Streetlight not working',
    category: 'Electrical',
    status: 'Resolved',
    date: '2024-01-10',
    priority: 'Medium'
  },
  {
    id: 'CS2024003',
    title: 'Garbage not collected',
    category: 'Sanitation',
    status: 'Pending',
    date: '2024-01-12',
    priority: 'Low'
  }
];

const userStats = {
  totalComplaints: 15,
  resolved: 12,
  inProgress: 2,
  pending: 1,
  coinsEarned: 240,
  badgesEarned: 5,
  communityRank: 156
};

export default function CitizenDashboard() {
  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center space-y-4 lg:space-y-0">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Citizen Dashboard</h1>
          <p className="text-muted-foreground">Report issues, track progress, and earn rewards</p>
        </div>
        <Button className="bg-gradient-primary text-primary-foreground">
          <FileText className="mr-2 h-4 w-4" />
          Submit New Complaint
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="shadow-government-md">
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                <FileText className="h-4 w-4 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{userStats.totalComplaints}</p>
                <p className="text-sm text-muted-foreground">Total Complaints</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-government-md">
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-success/10 rounded-full flex items-center justify-center">
                <CheckCircle className="h-4 w-4 text-success" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{userStats.resolved}</p>
                <p className="text-sm text-muted-foreground">Resolved</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-government-md">
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-government-orange/10 rounded-full flex items-center justify-center">
                <Coins className="h-4 w-4 text-government-orange" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{userStats.coinsEarned}</p>
                <p className="text-sm text-muted-foreground">Coins Earned</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-government-md">
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-warning/10 rounded-full flex items-center justify-center">
                <Trophy className="h-4 w-4 text-warning" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">#{userStats.communityRank}</p>
                <p className="text-sm text-muted-foreground">Community Rank</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Complaint Form */}
        <div className="lg:col-span-2">
          <Card className="shadow-government-lg">
            <CardHeader>
              <CardTitle>Submit New Complaint</CardTitle>
              <CardDescription>
                Report civic issues in your area with photos, voice recordings, or detailed descriptions
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="form" className="w-full">
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="form">📝 Form</TabsTrigger>
                  <TabsTrigger value="photo">📷 Photo</TabsTrigger>
                  <TabsTrigger value="voice">🎤 Voice</TabsTrigger>
                </TabsList>
                
                <TabsContent value="form" className="space-y-4 mt-6">
                  <div className="space-y-4">
                    <div>
                      <label className="text-sm font-medium">Complaint Title</label>
                      <Input placeholder="Brief description of the issue" />
                    </div>
                    
                    <div>
                      <label className="text-sm font-medium">Category</label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Select issue category" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="pothole">🕳️ Pothole</SelectItem>
                          <SelectItem value="streetlight">💡 Streetlight</SelectItem>
                          <SelectItem value="garbage">🗑️ Garbage Collection</SelectItem>
                          <SelectItem value="water">💧 Water Problems</SelectItem>
                          <SelectItem value="other">📋 Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    
                    <div>
                      <label className="text-sm font-medium">Location</label>
                      <div className="flex space-x-2">
                        <Input placeholder="Enter address or landmark" className="flex-1" />
                        <Button variant="outline">
                          <MapPin className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                    
                    <div>
                      <label className="text-sm font-medium">Description</label>
                      <Textarea 
                        placeholder="Provide detailed description of the issue"
                        rows={4}
                      />
                    </div>
                    
                    <Button className="w-full bg-gradient-primary text-primary-foreground">
                      Submit Complaint
                    </Button>
                  </div>
                </TabsContent>
                
                <TabsContent value="photo" className="space-y-4 mt-6">
                  <div className="border-2 border-dashed border-border rounded-lg p-8 text-center">
                    <Camera className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-lg font-medium mb-2">Take or Upload Photo</h3>
                    <p className="text-muted-foreground mb-4">
                      Capture the issue with your camera or upload existing photos
                    </p>
                    <div className="flex justify-center space-x-4">
                      <Button variant="outline">
                        <Camera className="mr-2 h-4 w-4" />
                        Take Photo
                      </Button>
                      <Button variant="outline">
                        <Upload className="mr-2 h-4 w-4" />
                        Upload Files
                      </Button>
                    </div>
                  </div>
                </TabsContent>
                
                <TabsContent value="voice" className="space-y-4 mt-6">
                  <div className="border-2 border-dashed border-border rounded-lg p-8 text-center">
                    <Mic className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-lg font-medium mb-2">Voice Recording</h3>
                    <p className="text-muted-foreground mb-4">
                      Record your complaint in Hindi, English, or your local language
                    </p>
                    <Button className="bg-destructive hover:bg-destructive/90 text-destructive-foreground">
                      <Mic className="mr-2 h-4 w-4" />
                      Start Recording
                    </Button>
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Quick Actions */}
          <Card className="shadow-government-md">
            <CardHeader>
              <CardTitle className="text-lg">Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button variant="outline" className="w-full justify-start">
                <MapPin className="mr-2 h-4 w-4" />
                View Issues Map
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Star className="mr-2 h-4 w-4" />
                Check Rewards
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Phone className="mr-2 h-4 w-4" />
                Emergency Helpline
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Mail className="mr-2 h-4 w-4" />
                Contact Support
              </Button>
            </CardContent>
          </Card>

          {/* Achievement Progress */}
          <Card className="shadow-government-md">
            <CardHeader>
              <CardTitle className="text-lg">Your Progress</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm">Active Citizen</span>
                <Badge className="bg-success text-success-foreground">Earned</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Community Helper</span>
                <Badge variant="outline">2 more reports</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">City Champion</span>
                <Badge variant="outline">5 more reports</Badge>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Recent Complaints */}
      <Card className="shadow-government-lg">
        <CardHeader>
          <CardTitle>My Recent Complaints</CardTitle>
          <CardDescription>Track the status of your submitted issues</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentComplaints.map((complaint) => (
              <div key={complaint.id} className="flex items-center justify-between p-4 border border-border rounded-lg">
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-1">
                    <h3 className="font-medium">{complaint.title}</h3>
                    <Badge variant="outline" className="text-xs">{complaint.id}</Badge>
                  </div>
                  <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                    <span>{complaint.category}</span>
                    <span>•</span>
                    <span>{complaint.date}</span>
                    <span>•</span>
                    <Badge 
                      variant={complaint.priority === 'High' ? 'destructive' : complaint.priority === 'Medium' ? 'default' : 'secondary'}
                      className="text-xs"
                    >
                      {complaint.priority}
                    </Badge>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Badge 
                    variant={complaint.status === 'Resolved' ? 'default' : complaint.status === 'In Progress' ? 'secondary' : 'outline'}
                    className={
                      complaint.status === 'Resolved' ? 'bg-success text-success-foreground' :
                      complaint.status === 'In Progress' ? 'bg-warning text-warning-foreground' :
                      'bg-muted text-muted-foreground'
                    }
                  >
                    {complaint.status === 'Resolved' && <CheckCircle className="mr-1 h-3 w-3" />}
                    {complaint.status === 'In Progress' && <Clock className="mr-1 h-3 w-3" />}
                    {complaint.status === 'Pending' && <AlertCircle className="mr-1 h-3 w-3" />}
                    {complaint.status}
                  </Badge>
                  <Button variant="ghost" size="sm">View Details</Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}