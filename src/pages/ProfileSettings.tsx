import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Progress } from '@/components/ui/progress';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Camera, 
  Shield, 
  Bell, 
  Globe, 
  Palette, 
  MapPinned, 
  Award, 
  Coins, 
  Trophy, 
  LinkedinIcon,
  Lock,
  Eye,
  EyeOff,
  Database,
  FileText,
  CheckCircle,
  AlertCircle,
  Star,
  TrendingUp,
  Target,
  Wallet
} from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';

export default function ProfileSettings() {
  const { toast } = useToast();
  const [showPassword, setShowPassword] = useState(false);
  const [profileData, setProfileData] = useState({
    // Basic Information
    fullName: 'Rajesh Kumar',
    email: 'rajesh.kumar@example.com',
    mobile: '+91 9876543210',
    address: 'Sector 15, Noida, Uttar Pradesh - 201301',
    profilePhoto: '',
    
    // Government Verification
    aadhaarNumber: '****-****-2345',
    voterID: 'ABC1234567',
    accountType: 'citizen',
    
    // Notifications
    pushNotifications: true,
    emailAlerts: true,
    whatsappUpdates: true,
    smsUpdates: false,
    
    // Preferences
    language: 'english',
    theme: 'light',
    locationServices: true,
    
    // Rewards & Community
    coinBalance: 2450,
    upiId: 'rajesh@paytm',
    leaderboardParticipation: 'public',
    achievementSharing: true,
    
    // Security & Privacy
    twoFactorAuth: false,
    profileVisibility: 'public',
    dataSharing: true,
    
    // Civic Dashboard
    totalComplaints: 23,
    coinsEarned: 4890,
    successRate: 87,
    verificationStatus: {
      mobile: true,
      email: true,
      digilocker: false
    }
  });

  const handleInputChange = (field: string, value: any) => {
    setProfileData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSave = () => {
    toast({
      title: "Settings Saved",
      description: "Your profile settings have been updated successfully.",
    });
  };

  const handlePasswordChange = () => {
    toast({
      title: "Password Updated",
      description: "Your password has been changed successfully.",
    });
  };

  const handleVerifyDigiLocker = () => {
    toast({
      title: "DigiLocker Verification",
      description: "Redirecting to DigiLocker for document verification...",
    });
  };

  const getVerificationProgress = () => {
    const { mobile, email, digilocker } = profileData.verificationStatus;
    const completed = [mobile, email, digilocker].filter(Boolean).length;
    return (completed / 3) * 100;
  };

  return (
    <div className="container mx-auto p-6 space-y-8">
      {/* Header */}
      <div className="flex items-center space-x-4">
        <Avatar className="h-20 w-20">
          <AvatarImage src={profileData.profilePhoto} />
          <AvatarFallback className="text-lg bg-primary text-primary-foreground">
            {profileData.fullName.split(' ').map(n => n[0]).join('')}
          </AvatarFallback>
        </Avatar>
        <div>
          <h1 className="text-3xl font-bold text-foreground">{profileData.fullName}</h1>
          <p className="text-muted-foreground">Verified Citizen</p>
          <div className="flex items-center space-x-2 mt-2">
            <Badge variant="secondary" className="bg-green-100 text-green-800">
              <CheckCircle className="h-3 w-3 mr-1" />
              Active
            </Badge>
            <Badge variant="outline">
              <Coins className="h-3 w-3 mr-1" />
              {profileData.coinBalance} Coins
            </Badge>
          </div>
        </div>
      </div>

      <Tabs defaultValue="basic" className="w-full">
        <TabsList className="grid w-full grid-cols-6 mb-8">
          <TabsTrigger value="basic">Basic Info</TabsTrigger>
          <TabsTrigger value="verification">Verification</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
          <TabsTrigger value="preferences">Preferences</TabsTrigger>
          <TabsTrigger value="rewards">Rewards</TabsTrigger>
          <TabsTrigger value="security">Security</TabsTrigger>
        </TabsList>

        {/* Basic Information */}
        <TabsContent value="basic" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <User className="h-5 w-5 mr-2" />
                Basic Information
              </CardTitle>
              <CardDescription>
                Update your basic profile information. This information helps us serve you better.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="fullName">Full Name *</Label>
                  <Input
                    id="fullName"
                    value={profileData.fullName}
                    onChange={(e) => handleInputChange('fullName', e.target.value)}
                    placeholder="As per government ID"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address *</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="email"
                      type="email"
                      value={profileData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      className="pl-10"
                      placeholder="your.email@example.com"
                    />
                    {profileData.verificationStatus.email && (
                      <CheckCircle className="absolute right-3 top-3 h-4 w-4 text-green-500" />
                    )}
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="mobile">Mobile Number *</Label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="mobile"
                      value={profileData.mobile}
                      onChange={(e) => handleInputChange('mobile', e.target.value)}
                      className="pl-10"
                      placeholder="+91 9876543210"
                    />
                    {profileData.verificationStatus.mobile && (
                      <CheckCircle className="absolute right-3 top-3 h-4 w-4 text-green-500" />
                    )}
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Profile Photo</Label>
                  <div className="flex items-center space-x-4">
                    <Avatar className="h-16 w-16">
                      <AvatarImage src={profileData.profilePhoto} />
                      <AvatarFallback>
                        {profileData.fullName.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <Button variant="outline" size="sm">
                      <Camera className="h-4 w-4 mr-2" />
                      Upload Photo
                    </Button>
                  </div>
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="address">Current Address *</Label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="address"
                    value={profileData.address}
                    onChange={(e) => handleInputChange('address', e.target.value)}
                    className="pl-10"
                    placeholder="City, area, pincode for complaint routing"
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Government Verification */}
        <TabsContent value="verification" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Shield className="h-5 w-5 mr-2" />
                Government Verification
              </CardTitle>
              <CardDescription>
                Secure verification through official government documents and DigiLocker integration.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Verification Progress */}
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <Label>Verification Progress</Label>
                  <span className="text-sm font-medium">{Math.round(getVerificationProgress())}% Complete</span>
                </div>
                <Progress value={getVerificationProgress()} className="h-2" />
              </div>

              <Separator />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="aadhaar">Aadhaar Number</Label>
                  <div className="relative">
                    <Shield className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="aadhaar"
                      value={profileData.aadhaarNumber}
                      onChange={(e) => handleInputChange('aadhaarNumber', e.target.value)}
                      className="pl-10"
                      placeholder="****-****-****"
                      maxLength={14}
                    />
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Encrypted and used for DigiLocker integration only
                  </p>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="voterID">Voter ID</Label>
                  <Input
                    id="voterID"
                    value={profileData.voterID}
                    onChange={(e) => handleInputChange('voterID', e.target.value)}
                    placeholder="ABC1234567"
                    maxLength={10}
                  />
                  <p className="text-xs text-muted-foreground">
                    For civic engagement verification
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                <Label>Account Type</Label>
                <RadioGroup 
                  value={profileData.accountType} 
                  onValueChange={(value) => handleInputChange('accountType', value)}
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="citizen" id="citizen" />
                    <Label htmlFor="citizen">Citizen</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="government" id="government" />
                    <Label htmlFor="government">Government Staff</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="admin" id="admin" />
                    <Label htmlFor="admin">Admin</Label>
                  </div>
                </RadioGroup>
              </div>

              <Separator />

              {/* DigiLocker Integration */}
              <div className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    profileData.verificationStatus.digilocker ? 'bg-green-100' : 'bg-yellow-100'
                  }`}>
                    {profileData.verificationStatus.digilocker ? (
                      <CheckCircle className="h-5 w-5 text-green-600" />
                    ) : (
                      <AlertCircle className="h-5 w-5 text-yellow-600" />
                    )}
                  </div>
                  <div>
                    <h3 className="font-medium">DigiLocker Verification</h3>
                    <p className="text-sm text-muted-foreground">
                      {profileData.verificationStatus.digilocker 
                        ? 'Your documents are verified through DigiLocker' 
                        : 'Connect with DigiLocker to verify your documents'
                      }
                    </p>
                  </div>
                </div>
                <Button 
                  onClick={handleVerifyDigiLocker}
                  variant={profileData.verificationStatus.digilocker ? "outline" : "default"}
                >
                  {profileData.verificationStatus.digilocker ? "Re-verify" : "Verify Now"}
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Notifications */}
        <TabsContent value="notifications" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Bell className="h-5 w-5 mr-2" />
                Notification Preferences
              </CardTitle>
              <CardDescription>
                Choose how you want to receive updates about your complaints and city announcements.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <Label>Push Notifications</Label>
                    <p className="text-sm text-muted-foreground">
                      Get instant updates about complaint status changes
                    </p>
                  </div>
                  <Switch
                    checked={profileData.pushNotifications}
                    onCheckedChange={(checked) => handleInputChange('pushNotifications', checked)}
                  />
                </div>

                <Separator />

                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <Label>Email Alerts</Label>
                    <p className="text-sm text-muted-foreground">
                      Receive detailed updates via email for status changes and announcements
                    </p>
                  </div>
                  <Switch
                    checked={profileData.emailAlerts}
                    onCheckedChange={(checked) => handleInputChange('emailAlerts', checked)}
                  />
                </div>

                <Separator />

                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <Label>WhatsApp Updates</Label>
                    <p className="text-sm text-muted-foreground">
                      Real-time complaint tracking via WhatsApp messages
                    </p>
                  </div>
                  <Switch
                    checked={profileData.whatsappUpdates}
                    onCheckedChange={(checked) => handleInputChange('whatsappUpdates', checked)}
                  />
                </div>

                <Separator />

                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <Label>SMS Notifications</Label>
                    <p className="text-sm text-muted-foreground">
                      Emergency and critical updates only via SMS
                    </p>
                  </div>
                  <Switch
                    checked={profileData.smsUpdates}
                    onCheckedChange={(checked) => handleInputChange('smsUpdates', checked)}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Preferences */}
        <TabsContent value="preferences" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Globe className="h-5 w-5 mr-2" />
                App Preferences
              </CardTitle>
              <CardDescription>
                Customize your app experience with language, theme, and location settings.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label>Language</Label>
                  <Select value={profileData.language} onValueChange={(value) => handleInputChange('language', value)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="english">English</SelectItem>
                      <SelectItem value="hindi">हिन्दी (Hindi)</SelectItem>
                      <SelectItem value="marathi">मराठी (Marathi)</SelectItem>
                      <SelectItem value="gujarati">ગુજરાતી (Gujarati)</SelectItem>
                      <SelectItem value="bengali">বাংলা (Bengali)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Theme</Label>
                  <Select value={profileData.theme} onValueChange={(value) => handleInputChange('theme', value)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="light">Light Mode</SelectItem>
                      <SelectItem value="dark">Dark Mode</SelectItem>
                      <SelectItem value="system">System Default</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <Separator />

              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <Label className="flex items-center">
                    <MapPinned className="h-4 w-4 mr-2" />
                    Location Services
                  </Label>
                  <p className="text-sm text-muted-foreground">
                    Auto-detect GPS location when submitting complaints for accurate routing
                  </p>
                </div>
                <Switch
                  checked={profileData.locationServices}
                  onCheckedChange={(checked) => handleInputChange('locationServices', checked)}
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Rewards & Community */}
        <TabsContent value="rewards" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Award className="h-5 w-5 mr-2" />
                Rewards & Community
              </CardTitle>
              <CardDescription>
                Manage your rewards, community participation, and achievement sharing preferences.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Coin Balance */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card className="p-4">
                  <div className="flex items-center space-x-2">
                    <Coins className="h-8 w-8 text-yellow-500" />
                    <div>
                      <p className="text-2xl font-bold">{profileData.coinBalance}</p>
                      <p className="text-sm text-muted-foreground">Current Balance</p>
                    </div>
                  </div>
                </Card>
                <Card className="p-4">
                  <div className="flex items-center space-x-2">
                    <TrendingUp className="h-8 w-8 text-green-500" />
                    <div>
                      <p className="text-2xl font-bold">{profileData.coinsEarned}</p>
                      <p className="text-sm text-muted-foreground">Total Earned</p>
                    </div>
                  </div>
                </Card>
                <Card className="p-4">
                  <div className="flex items-center space-x-2">
                    <Trophy className="h-8 w-8 text-purple-500" />
                    <div>
                      <p className="text-2xl font-bold">15</p>
                      <p className="text-sm text-muted-foreground">Achievements</p>
                    </div>
                  </div>
                </Card>
              </div>

              <Separator />

              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="upiId">UPI ID for Rewards</Label>
                  <div className="relative">
                    <Wallet className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="upiId"
                      value={profileData.upiId}
                      onChange={(e) => handleInputChange('upiId', e.target.value)}
                      className="pl-10"
                      placeholder="yourname@paytm"
                    />
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Used for reward redemption and cashback transfers
                  </p>
                </div>

                <Separator />

                <div className="space-y-2">
                  <Label>Leaderboard Participation</Label>
                  <RadioGroup 
                    value={profileData.leaderboardParticipation} 
                    onValueChange={(value) => handleInputChange('leaderboardParticipation', value)}
                  >
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="public" id="public" />
                      <Label htmlFor="public">Public - Show my name and achievements</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="anonymous" id="anonymous" />
                      <Label htmlFor="anonymous">Anonymous - Hide my identity</Label>
                    </div>
                  </RadioGroup>
                </div>

                <Separator />

                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <Label className="flex items-center">
                      <LinkedinIcon className="h-4 w-4 mr-2" />
                      Achievement Sharing
                    </Label>
                    <p className="text-sm text-muted-foreground">
                      Share civic badges and achievements on LinkedIn profile
                    </p>
                  </div>
                  <Switch
                    checked={profileData.achievementSharing}
                    onCheckedChange={(checked) => handleInputChange('achievementSharing', checked)}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Security & Privacy */}
        <TabsContent value="security" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Lock className="h-5 w-5 mr-2" />
                Security & Privacy
              </CardTitle>
              <CardDescription>
                Manage your account security settings and privacy preferences.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Password Section */}
              <div className="space-y-4">
                <h3 className="text-lg font-medium">Change Password</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Current Password</Label>
                    <div className="relative">
                      <Input
                        type={showPassword ? "text" : "password"}
                        placeholder="Enter current password"
                      />
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                        onClick={() => setShowPassword(!showPassword)}
                      >
                        {showPassword ? (
                          <EyeOff className="h-4 w-4" />
                        ) : (
                          <Eye className="h-4 w-4" />
                        )}
                      </Button>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label>New Password</Label>
                    <Input
                      type="password"
                      placeholder="Enter new password"
                    />
                  </div>
                </div>
                <Button onClick={handlePasswordChange}>
                  Update Password
                </Button>
              </div>

              <Separator />

              {/* Two-Factor Authentication */}
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <Label>Two-Factor Authentication</Label>
                  <p className="text-sm text-muted-foreground">
                    Add an extra layer of security to your account
                  </p>
                </div>
                <Switch
                  checked={profileData.twoFactorAuth}
                  onCheckedChange={(checked) => handleInputChange('twoFactorAuth', checked)}
                />
              </div>

              <Separator />

              {/* Profile Visibility */}
              <div className="space-y-2">
                <Label>Profile Visibility</Label>
                <RadioGroup 
                  value={profileData.profileVisibility} 
                  onValueChange={(value) => handleInputChange('profileVisibility', value)}
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="public" id="profile-public" />
                    <Label htmlFor="profile-public">Public - Visible to all citizens</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="private" id="profile-private" />
                    <Label htmlFor="profile-private">Private - Only visible to government officials</Label>
                  </div>
                </RadioGroup>
              </div>

              <Separator />

              {/* Data Sharing */}
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <Label className="flex items-center">
                    <Database className="h-4 w-4 mr-2" />
                    Data Sharing for City Planning
                  </Label>
                  <p className="text-sm text-muted-foreground">
                    Allow anonymous data usage for improving city services and planning
                  </p>
                </div>
                <Switch
                  checked={profileData.dataSharing}
                  onCheckedChange={(checked) => handleInputChange('dataSharing', checked)}
                />
              </div>
            </CardContent>
          </Card>

          {/* Civic Dashboard Stats */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <FileText className="h-5 w-5 mr-2" />
                Your Civic Dashboard
              </CardTitle>
              <CardDescription>
                Overview of your civic participation and impact on the community.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="text-center p-4 border rounded-lg">
                  <FileText className="h-8 w-8 mx-auto mb-2 text-blue-500" />
                  <p className="text-2xl font-bold">{profileData.totalComplaints}</p>
                  <p className="text-sm text-muted-foreground">Total Complaints</p>
                </div>
                <div className="text-center p-4 border rounded-lg">
                  <Coins className="h-8 w-8 mx-auto mb-2 text-yellow-500" />
                  <p className="text-2xl font-bold">{profileData.coinsEarned}</p>
                  <p className="text-sm text-muted-foreground">Coins Earned</p>
                </div>
                <div className="text-center p-4 border rounded-lg">
                  <Target className="h-8 w-8 mx-auto mb-2 text-green-500" />
                  <p className="text-2xl font-bold">{profileData.successRate}%</p>
                  <p className="text-sm text-muted-foreground">Success Rate</p>
                </div>
                <div className="text-center p-4 border rounded-lg">
                  <CheckCircle className="h-8 w-8 mx-auto mb-2 text-purple-500" />
                  <div className="flex justify-center space-x-1 mb-2">
                    {profileData.verificationStatus.mobile && (
                      <Badge variant="secondary" className="text-xs">Mobile</Badge>
                    )}
                    {profileData.verificationStatus.email && (
                      <Badge variant="secondary" className="text-xs">Email</Badge>
                    )}
                    {profileData.verificationStatus.digilocker && (
                      <Badge variant="secondary" className="text-xs">DigiLocker</Badge>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground">Verified Status</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Save Button */}
      <div className="flex justify-end space-x-4">
        <Button variant="outline">Cancel</Button>
        <Button onClick={handleSave} className="bg-primary text-primary-foreground">
          Save Changes
        </Button>
      </div>
    </div>
  );
}