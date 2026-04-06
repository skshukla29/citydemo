import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Building2,
  Mail,
  Phone,
  ArrowLeft,
  CheckCircle,
  Key,
  Shield
} from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';

export default function ForgotPasswordPage() {
  const { toast } = useToast();
  const navigate = useNavigate();
  const [resetMethod, setResetMethod] = useState<'email' | 'mobile'>('email');
  const [isLoading, setIsLoading] = useState(false);
  const [emailSent, setEmailSent] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    mobile: ''
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    const identifier = resetMethod === 'email' ? formData.email : formData.mobile;
    
    if (!identifier) {
      toast({
        title: "Field Required",
        description: `Please enter your ${resetMethod === 'email' ? 'email address' : 'mobile number'}.`,
        variant: "destructive"
      });
      setIsLoading(false);
      return;
    }

    // Simulate API call
    setTimeout(() => {
      setEmailSent(true);
      toast({
        title: "Reset Link Sent!",
        description: `Password reset instructions have been sent to your ${resetMethod === 'email' ? 'email' : 'mobile number'}.`,
      });
      setIsLoading(false);
    }, 1500);
  };

  if (emailSent) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-secondary/5 flex items-center justify-center p-4">
        <div className="w-full max-w-md space-y-6">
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

          {/* Success Card */}
          <Card className="shadow-government-lg">
            <CardHeader className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="h-8 w-8 text-green-600" />
              </div>
              <CardTitle className="text-2xl">Check Your {resetMethod === 'email' ? 'Email' : 'Mobile'}</CardTitle>
              <CardDescription>
                Password reset instructions have been sent to
                <br />
                <span className="font-medium text-foreground">
                  {resetMethod === 'email' 
                    ? formData.email 
                    : `+91 ${formData.mobile.slice(-4).padStart(formData.mobile.length, 'X')}`
                  }
                </span>
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="text-center space-y-4">
                <div className="bg-secondary/30 border border-border rounded-lg p-4">
                  <h4 className="font-medium mb-2">What's Next?</h4>
                  <ul className="text-sm text-muted-foreground space-y-2 text-left">
                    <li className="flex items-start space-x-2">
                      <span className="text-primary mt-1">•</span>
                      <span>Check your {resetMethod === 'email' ? 'email inbox' : 'SMS messages'}</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <span className="text-primary mt-1">•</span>
                      <span>Click the reset link or enter the code</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <span className="text-primary mt-1">•</span>
                      <span>Create a new secure password</span>
                    </li>
                  </ul>
                </div>

                <Button 
                  onClick={() => navigate('/login')}
                  className="w-full bg-gradient-primary text-primary-foreground"
                >
                  Back to Login
                </Button>

                <Button 
                  variant="outline" 
                  onClick={() => setEmailSent(false)}
                  className="w-full"
                >
                  Try Different {resetMethod === 'email' ? 'Mobile Number' : 'Email'}
                </Button>
              </div>

              <div className="text-center text-xs text-muted-foreground">
                Didn't receive the {resetMethod === 'email' ? 'email' : 'SMS'}? Check your spam folder or{' '}
                <button 
                  onClick={() => handleResetPassword({ preventDefault: () => {} } as React.FormEvent)}
                  className="text-primary hover:underline"
                >
                  resend
                </button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-secondary/5 flex items-center justify-center p-4">
      <div className="w-full max-w-md space-y-6">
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

        {/* Back Button */}
        <div className="flex items-center">
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={() => navigate('/login')}
            className="p-2"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Login
          </Button>
        </div>

        {/* Forgot Password Card */}
        <Card className="shadow-government-lg">
          <CardHeader className="text-center">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Key className="h-8 w-8 text-primary" />
            </div>
            <CardTitle className="text-2xl">Reset Your Password</CardTitle>
            <CardDescription>
              Enter your email or mobile number and we'll send you a link to reset your password
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Reset Method Toggle */}
            <div className="flex space-x-2 bg-muted p-1 rounded-lg">
              <Button
                variant={resetMethod === 'email' ? 'default' : 'ghost'}
                size="sm"
                className="flex-1"
                onClick={() => setResetMethod('email')}
              >
                <Mail className="h-4 w-4 mr-2" />
                Email
              </Button>
              <Button
                variant={resetMethod === 'mobile' ? 'default' : 'ghost'}
                size="sm"
                className="flex-1"
                onClick={() => setResetMethod('mobile')}
              >
                <Phone className="h-4 w-4 mr-2" />
                Mobile
              </Button>
            </div>

            {/* Reset Form */}
            <form onSubmit={handleResetPassword} className="space-y-4">
              {resetMethod === 'email' ? (
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="email"
                      type="email"
                      placeholder="Enter your registered email"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      className="pl-10"
                      required
                    />
                  </div>
                </div>
              ) : (
                <div className="space-y-2">
                  <Label htmlFor="mobile">Mobile Number</Label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="mobile"
                      type="tel"
                      placeholder="Enter your registered mobile number"
                      value={formData.mobile}
                      onChange={(e) => handleInputChange('mobile', e.target.value)}
                      className="pl-10"
                      required
                    />
                  </div>
                </div>
              )}

              <Button 
                type="submit" 
                className="w-full bg-gradient-primary text-primary-foreground shadow-government-md"
                disabled={isLoading}
              >
                {isLoading ? 'Sending...' : `Send Reset ${resetMethod === 'email' ? 'Email' : 'SMS'}`}
              </Button>
            </form>

            {/* Information Box */}
            <div className="bg-secondary/30 border border-border rounded-lg p-4">
              <div className="flex items-start space-x-2">
                <Shield className="h-4 w-4 text-primary mt-0.5" />
                <div className="text-xs text-muted-foreground">
                  <p className="font-medium mb-1">Security Notice</p>
                  <p>
                    For your security, password reset links expire in 15 minutes and can only be used once.
                  </p>
                </div>
              </div>
            </div>

            {/* Alternative Options */}
            <div className="text-center space-y-2">
              <p className="text-sm text-muted-foreground">
                Remember your password?{' '}
                <Link to="/login" className="text-primary hover:underline font-medium">
                  Sign In
                </Link>
              </p>
              <p className="text-sm text-muted-foreground">
                Don't have an account?{' '}
                <Link to="/register" className="text-primary hover:underline font-medium">
                  Register Now
                </Link>
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Help Link */}
        <div className="text-center">
          <p className="text-sm text-muted-foreground">
            Still having trouble?{' '}
            <Link to="/support" className="text-primary hover:underline font-medium">
              Contact Support
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}