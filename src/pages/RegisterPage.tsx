import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Link, useNavigate } from 'react-router-dom';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Separator } from '@/components/ui/separator';
import { 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Shield, 
  Building2, 
  Users, 
  Building, 
  Chrome,
  Facebook,
  Eye,
  EyeOff,
  CheckCircle,
  AlertCircle,
  Globe,
  Lock
} from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';

export default function RegisterPage() {
  const { toast } = useToast();
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    // Personal Details
    fullName: '',
    email: '',
    mobile: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
    
    // Account Details
    accountType: 'citizen',
    department: '', // for government staff
    organizationName: '', // for NGO
    
    // Authentication
    password: '',
    confirmPassword: '',
    
    // Preferences
    language: 'english',
    allowLocation: false,
    
    // Agreements
    acceptTerms: false,
    acceptPrivacy: false,
    allowMarketing: false
  });

  const [verification, setVerification] = useState({
    mobile: false,
    email: false,
    aadhaar: false
  });

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleVerifyMobile = () => {
    if (formData.mobile) {
      toast({
        title: "OTP Sent",
        description: "Verification code sent to your mobile number.",
      });
      setVerification(prev => ({ ...prev, mobile: true }));
    }
  };

  const handleVerifyEmail = () => {
    if (formData.email) {
      toast({
        title: "Verification Email Sent",
        description: "Please check your inbox for verification link.",
      });
      setVerification(prev => ({ ...prev, email: true }));
    }
  };

  const handleNextStep = () => {
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePreviousStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = async () => {
    if (!formData.acceptTerms) {
      toast({
        title: "Terms Required",
        description: "Please accept the Terms & Conditions to continue.",
        variant: "destructive"
      });
      return;
    }

    toast({
      title: "Registration Successful!",
      description: "Welcome to CitySorter. Please verify your mobile and email.",
    });
    navigate('/otp-verification');
  };

  const getProgressPercentage = () => {
    return (currentStep / 4) * 100;
  };

  const accountTypes = [
    {
      id: 'citizen',
      title: 'Citizen',
      description: 'Report and track civic issues in your community',
      icon: Users,
      recommended: true
    },
    {
      id: 'government',
      title: 'Government Staff',
      description: 'Manage and resolve citizen complaints (requires verification)',
      icon: Shield,
      requiresVerification: true
    },
    {
      id: 'ngo',
      title: 'NGO/Organization',
      description: 'Represent community interests and social causes',
      icon: Building,
    }
  ];

  const languages = [
    { value: 'english', label: 'English', flag: '🇺🇸' },
    { value: 'hindi', label: 'हिन्दी (Hindi)', flag: '🇮🇳' },
    { value: 'marathi', label: 'मराठी (Marathi)', flag: '🇮🇳' },
    { value: 'gujarati', label: 'ગુજરાતી (Gujarati)', flag: '🇮🇳' },
    { value: 'bengali', label: 'বাংলা (Bengali)', flag: '🇮🇳' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-secondary/5 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl space-y-6">
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center">
              <Building2 className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-foreground">CitySorter</h1>
              <p className="text-xs text-muted-foreground">Report • Track • Impact</p>
            </div>
          </div>
          <Badge className="bg-primary/10 text-primary border-primary/20">
            Government of India • Smart Cities Mission
          </Badge>
        </div>

        {/* Progress Indicator */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm text-muted-foreground">
            <span>Step {currentStep} of 4</span>
            <span>{Math.round(getProgressPercentage())}% Complete</span>
          </div>
          <Progress value={getProgressPercentage()} className="h-2" />
        </div>

        {/* Registration Card */}
        <Card className="shadow-government-lg">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl">Create Your Account</CardTitle>
            <CardDescription>
              Join CitySorter to start making a positive impact in your community
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Step 1: Account Type Selection */}
            {currentStep === 1 && (
              <div className="space-y-6">
                <div className="text-center">
                  <h3 className="text-lg font-semibold mb-2">Choose Your Account Type</h3>
                  <p className="text-sm text-muted-foreground">Select the type that best describes you</p>
                </div>
                
                <RadioGroup 
                  value={formData.accountType} 
                  onValueChange={(value) => handleInputChange('accountType', value)}
                  className="space-y-3"
                >
                  {accountTypes.map((type) => {
                    const Icon = type.icon;
                    return (
                      <div key={type.id} className="flex items-start space-x-3 border rounded-lg p-4 hover:bg-secondary/30 transition-colors">
                        <RadioGroupItem value={type.id} id={type.id} className="mt-1" />
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-2">
                            <Icon className="h-5 w-5 text-primary" />
                            <Label htmlFor={type.id} className="font-medium">{type.title}</Label>
                            {type.recommended && (
                              <Badge variant="secondary" className="text-xs">Recommended</Badge>
                            )}
                            {type.requiresVerification && (
                              <Badge variant="outline" className="text-xs">Verification Required</Badge>
                            )}
                          </div>
                          <p className="text-sm text-muted-foreground">{type.description}</p>
                        </div>
                      </div>
                    );
                  })}
                </RadioGroup>

                {formData.accountType === 'government' && (
                  <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                    <div className="flex items-center space-x-2 mb-2">
                      <AlertCircle className="h-4 w-4 text-yellow-600" />
                      <p className="text-sm font-medium text-yellow-800">Verification Required</p>
                    </div>
                    <p className="text-xs text-yellow-700">
                      Government staff accounts require additional verification through official channels.
                    </p>
                  </div>
                )}
              </div>
            )}

            {/* Step 2: Personal Information */}
            {currentStep === 2 && (
              <div className="space-y-6">
                <div className="text-center">
                  <h3 className="text-lg font-semibold mb-2">Personal Information</h3>
                  <p className="text-sm text-muted-foreground">Tell us about yourself</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="md:col-span-2">
                    <Label htmlFor="fullName">Full Name *</Label>
                    <div className="relative">
                      <User className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="fullName"
                        placeholder="As per government ID"
                        value={formData.fullName}
                        onChange={(e) => handleInputChange('fullName', e.target.value)}
                        className="pl-10"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="email">Email Address *</Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="email"
                        type="email"
                        placeholder="your.email@example.com"
                        value={formData.email}
                        onChange={(e) => handleInputChange('email', e.target.value)}
                        className="pl-10"
                        required
                      />
                      {verification.email && (
                        <CheckCircle className="absolute right-3 top-3 h-4 w-4 text-green-500" />
                      )}
                    </div>
                    {formData.email && !verification.email && (
                      <Button 
                        variant="outline" 
                        size="sm" 
                        onClick={handleVerifyEmail}
                        className="mt-2 text-xs"
                      >
                        Verify Email
                      </Button>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="mobile">Mobile Number *</Label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="mobile"
                        placeholder="+91 9876543210"
                        value={formData.mobile}
                        onChange={(e) => handleInputChange('mobile', e.target.value)}
                        className="pl-10"
                        required
                      />
                      {verification.mobile && (
                        <CheckCircle className="absolute right-3 top-3 h-4 w-4 text-green-500" />
                      )}
                    </div>
                    {formData.mobile && !verification.mobile && (
                      <Button 
                        variant="outline" 
                        size="sm" 
                        onClick={handleVerifyMobile}
                        className="mt-2 text-xs"
                      >
                        Send OTP
                      </Button>
                    )}
                  </div>

                  <div className="md:col-span-2">
                    <Label htmlFor="address">Address *</Label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="address"
                        placeholder="House/Flat number, Street, Area"
                        value={formData.address}
                        onChange={(e) => handleInputChange('address', e.target.value)}
                        className="pl-10"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="city">City *</Label>
                    <Input
                      id="city"
                      placeholder="Your city"
                      value={formData.city}
                      onChange={(e) => handleInputChange('city', e.target.value)}
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="state">State *</Label>
                    <Select value={formData.state} onValueChange={(value) => handleInputChange('state', value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select state" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="delhi">Delhi</SelectItem>
                        <SelectItem value="maharashtra">Maharashtra</SelectItem>
                        <SelectItem value="karnataka">Karnataka</SelectItem>
                        <SelectItem value="gujarat">Gujarat</SelectItem>
                        <SelectItem value="rajasthan">Rajasthan</SelectItem>
                        <SelectItem value="uttar-pradesh">Uttar Pradesh</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="pincode">Pincode *</Label>
                    <Input
                      id="pincode"
                      placeholder="123456"
                      value={formData.pincode}
                      onChange={(e) => handleInputChange('pincode', e.target.value)}
                      maxLength={6}
                      required
                    />
                  </div>
                </div>

                {/* Conditional fields based on account type */}
                {formData.accountType === 'government' && (
                  <div>
                    <Label htmlFor="department">Government Department *</Label>
                    <Select value={formData.department} onValueChange={(value) => handleInputChange('department', value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select department" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="pwd">Public Works Department (PWD)</SelectItem>
                        <SelectItem value="water">Water Supply Department</SelectItem>
                        <SelectItem value="electric">Electricity Department</SelectItem>
                        <SelectItem value="municipal">Municipal Corporation</SelectItem>
                        <SelectItem value="police">Police Department</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                )}

                {formData.accountType === 'ngo' && (
                  <div>
                    <Label htmlFor="organizationName">Organization Name *</Label>
                    <Input
                      id="organizationName"
                      placeholder="Name of your NGO/Organization"
                      value={formData.organizationName}
                      onChange={(e) => handleInputChange('organizationName', e.target.value)}
                      required
                    />
                  </div>
                )}
              </div>
            )}

            {/* Step 3: Security & Preferences */}
            {currentStep === 3 && (
              <div className="space-y-6">
                <div className="text-center">
                  <h3 className="text-lg font-semibold mb-2">Security & Preferences</h3>
                  <p className="text-sm text-muted-foreground">Set up your account security and preferences</p>
                </div>

                <div className="space-y-4">
                  <div>
                    <Label htmlFor="password">Password *</Label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="password"
                        type={showPassword ? 'text' : 'password'}
                        placeholder="Create a strong password"
                        value={formData.password}
                        onChange={(e) => handleInputChange('password', e.target.value)}
                        className="pl-10 pr-10"
                        required
                      />
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                        onClick={() => setShowPassword(!showPassword)}
                      >
                        {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </Button>
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">
                      Password must be at least 8 characters with uppercase, lowercase, number, and special character
                    </p>
                  </div>

                  <div>
                    <Label htmlFor="confirmPassword">Confirm Password *</Label>
                    <Input
                      id="confirmPassword"
                      type="password"
                      placeholder="Confirm your password"
                      value={formData.confirmPassword}
                      onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
                      required
                    />
                  </div>

                  <Separator />

                  <div>
                    <Label>Language Preference</Label>
                    <Select value={formData.language} onValueChange={(value) => handleInputChange('language', value)}>
                      <SelectTrigger className="mt-2">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {languages.map((lang) => (
                          <SelectItem key={lang.value} value={lang.value}>
                            <div className="flex items-center space-x-2">
                              <span>{lang.flag}</span>
                              <span>{lang.label}</span>
                            </div>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="allowLocation"
                      checked={formData.allowLocation}
                      onCheckedChange={(checked) => handleInputChange('allowLocation', checked)}
                    />
                    <Label htmlFor="allowLocation" className="text-sm">
                      Allow location access for better complaint routing
                    </Label>
                  </div>
                </div>
              </div>
            )}

            {/* Step 4: Terms & Conditions */}
            {currentStep === 4 && (
              <div className="space-y-6">
                <div className="text-center">
                  <h3 className="text-lg font-semibold mb-2">Terms & Conditions</h3>
                  <p className="text-sm text-muted-foreground">Please review and accept our policies</p>
                </div>

                <div className="space-y-4">
                  <div className="border rounded-lg p-4 max-h-48 overflow-y-auto bg-muted/30">
                    <h4 className="font-medium mb-2">CitySorter Terms of Service</h4>
                    <div className="text-sm text-muted-foreground space-y-2">
                      <p>By creating an account, you agree to:</p>
                      <ul className="list-disc ml-4 space-y-1">
                        <li>Provide accurate and truthful information</li>
                        <li>Use the platform responsibly for legitimate civic issues</li>
                        <li>Respect community guidelines and other users</li>
                        <li>Comply with all applicable laws and regulations</li>
                        <li>Allow government verification of your identity if required</li>
                      </ul>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-start space-x-2">
                      <Checkbox
                        id="acceptTerms"
                        checked={formData.acceptTerms}
                        onCheckedChange={(checked) => handleInputChange('acceptTerms', checked)}
                        className="mt-1"
                      />
                      <Label htmlFor="acceptTerms" className="text-sm">
                        I accept the{' '}
                        <Link to="/terms" className="text-primary hover:underline">Terms & Conditions</Link>
                        {' '}and{' '}
                        <Link to="/privacy" className="text-primary hover:underline">Privacy Policy</Link>
                        {' '}* (Required)
                      </Label>
                    </div>

                    <div className="flex items-start space-x-2">
                      <Checkbox
                        id="acceptPrivacy"
                        checked={formData.acceptPrivacy}
                        onCheckedChange={(checked) => handleInputChange('acceptPrivacy', checked)}
                        className="mt-1"
                      />
                      <Label htmlFor="acceptPrivacy" className="text-sm">
                        I consent to data processing as described in the Privacy Policy * (Required)
                      </Label>
                    </div>

                    <div className="flex items-start space-x-2">
                      <Checkbox
                        id="allowMarketing"
                        checked={formData.allowMarketing}
                        onCheckedChange={(checked) => handleInputChange('allowMarketing', checked)}
                        className="mt-1"
                      />
                      <Label htmlFor="allowMarketing" className="text-sm">
                        I agree to receive promotional emails and updates (Optional)
                      </Label>
                    </div>
                  </div>

                  <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                    <div className="flex items-center space-x-2 mb-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <p className="text-sm font-medium text-green-800">Government-Grade Security</p>
                    </div>
                    <p className="text-xs text-green-700">
                      Your data is protected with military-grade encryption and stored on secure government servers.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex justify-between pt-4">
              <Button
                variant="outline"
                onClick={handlePreviousStep}
                disabled={currentStep === 1}
              >
                Previous
              </Button>

              {currentStep < 4 ? (
                <Button onClick={handleNextStep} className="bg-gradient-primary">
                  Next Step
                </Button>
              ) : (
                <Button 
                  onClick={handleSubmit} 
                  className="bg-gradient-primary"
                  disabled={!formData.acceptTerms || !formData.acceptPrivacy}
                >
                  Create Account
                </Button>
              )}
            </div>

            {/* Social Registration */}
            {currentStep === 1 && (
              <div className="space-y-4">
                <Separator />
                <div className="space-y-2">
                  <p className="text-sm text-center text-muted-foreground">Or register with</p>
                  <div className="grid grid-cols-2 gap-2">
                    <Button variant="outline">
                      <Chrome className="h-4 w-4 mr-2" />
                      Google
                    </Button>
                    <Button variant="outline">
                      <Facebook className="h-4 w-4 mr-2" />
                      Facebook
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Login Link */}
        <div className="text-center">
          <p className="text-sm text-muted-foreground">
            Already have an account?{' '}
            <Link to="/login" className="text-primary hover:underline font-medium">
              Sign In
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}