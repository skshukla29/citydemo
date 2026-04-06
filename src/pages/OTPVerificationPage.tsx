import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Building2,
  Smartphone,
  Mail,
  Clock,
  CheckCircle,
  ArrowLeft,
  RefreshCw
} from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';

export default function OTPVerificationPage() {
  const { toast } = useToast();
  const navigate = useNavigate();
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [isLoading, setIsLoading] = useState(false);
  const [resendTimer, setResendTimer] = useState(30);
  const [canResend, setCanResend] = useState(false);

  // Start countdown timer
  useEffect(() => {
    if (resendTimer > 0) {
      const timer = setTimeout(() => setResendTimer(resendTimer - 1), 1000);
      return () => clearTimeout(timer);
    } else {
      setCanResend(true);
    }
  }, [resendTimer]);

  const handleOtpChange = (index: number, value: string) => {
    if (value.length > 1) return;
    
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Auto-focus next input
    if (value && index < 5) {
      const nextInput = document.getElementById(`otp-${index + 1}`);
      nextInput?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      const prevInput = document.getElementById(`otp-${index - 1}`);
      prevInput?.focus();
    }
  };

  const handleVerifyOtp = async () => {
    const otpValue = otp.join('');
    
    if (otpValue.length !== 6) {
      toast({
        title: "Invalid OTP",
        description: "Please enter the complete 6-digit OTP.",
        variant: "destructive"
      });
      return;
    }

    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      if (otpValue === '123456') { // Demo OTP
        toast({
          title: "Verification Successful!",
          description: "Your mobile number has been verified.",
        });
        navigate('/citizen');
      } else {
        toast({
          title: "Invalid OTP",
          description: "The OTP you entered is incorrect. Please try again.",
          variant: "destructive"
        });
      }
      setIsLoading(false);
    }, 1500);
  };

  const handleResendOtp = () => {
    setResendTimer(30);
    setCanResend(false);
    setOtp(['', '', '', '', '', '']);
    toast({
      title: "OTP Resent",
      description: "A new OTP has been sent to your mobile number.",
    });
  };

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
            onClick={() => navigate(-1)}
            className="p-2"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
        </div>

        {/* OTP Verification Card */}
        <Card className="shadow-government-lg">
          <CardHeader className="text-center">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Smartphone className="h-8 w-8 text-primary" />
            </div>
            <CardTitle className="text-2xl">Verify Your Mobile</CardTitle>
            <CardDescription>
              We've sent a 6-digit verification code to
              <br />
              <span className="font-medium text-foreground">+91 98765-XXXXX</span>
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* OTP Input Fields */}
            <div className="space-y-4">
              <Label className="text-center block">Enter Verification Code</Label>
              <div className="flex justify-center space-x-2">
                {otp.map((digit, index) => (
                  <Input
                    key={index}
                    id={`otp-${index}`}
                    type="text"
                    inputMode="numeric"
                    maxLength={1}
                    value={digit}
                    onChange={(e) => handleOtpChange(index, e.target.value)}
                    onKeyDown={(e) => handleKeyDown(index, e)}
                    className="w-12 h-12 text-center text-lg font-medium"
                    autoFocus={index === 0}
                  />
                ))}
              </div>
            </div>

            {/* Timer and Resend */}
            <div className="text-center space-y-2">
              {!canResend ? (
                <div className="flex items-center justify-center space-x-2 text-sm text-muted-foreground">
                  <Clock className="h-4 w-4" />
                  <span>Resend code in {resendTimer} seconds</span>
                </div>
              ) : (
                <Button 
                  variant="ghost" 
                  size="sm" 
                  onClick={handleResendOtp}
                  className="text-primary hover:text-primary/80"
                >
                  <RefreshCw className="h-4 w-4 mr-2" />
                  Resend OTP
                </Button>
              )}
            </div>

            {/* Verify Button */}
            <Button 
              onClick={handleVerifyOtp}
              className="w-full bg-gradient-primary text-primary-foreground shadow-government-md"
              disabled={isLoading || otp.some(digit => !digit)}
            >
              {isLoading ? 'Verifying...' : 'Verify & Continue'}
            </Button>

            {/* Alternative Verification */}
            <div className="space-y-3">
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-border" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-background px-2 text-muted-foreground">Or verify with</span>
                </div>
              </div>
              
              <Button variant="outline" className="w-full">
                <Mail className="h-4 w-4 mr-2" />
                Send code to Email
              </Button>
            </div>

            {/* Help Text */}
            <div className="text-center space-y-2">
              <p className="text-xs text-muted-foreground">
                Didn't receive the code? Check your SMS inbox or try resending.
              </p>
              <p className="text-xs text-muted-foreground">
                For demo purposes, use: <span className="font-mono font-medium">123456</span>
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Security Notice */}
        <div className="bg-secondary/30 border border-border rounded-lg p-4">
          <div className="flex items-start space-x-2">
            <CheckCircle className="h-4 w-4 text-green-600 mt-0.5" />
            <div className="text-xs text-muted-foreground">
              <p className="font-medium mb-1">Secure Verification</p>
              <p>Your mobile number is verified using secure government-grade OTP technology.</p>
            </div>
          </div>
        </div>

        {/* Support Link */}
        <div className="text-center">
          <p className="text-sm text-muted-foreground">
            Having trouble?{' '}
            <Link to="/support" className="text-primary hover:underline font-medium">
              Contact Support
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}