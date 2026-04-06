import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { 
  Search, 
  HelpCircle, 
  FileText, 
  Users, 
  Shield, 
  Smartphone, 
  Settings,
  MessageCircle,
  Phone,
  Mail
} from "lucide-react";

const FAQs = () => {
  const categories = [
    { id: "general", name: "General", icon: HelpCircle, count: 8 },
    { id: "complaints", name: "Complaints", icon: FileText, count: 12 },
    { id: "account", name: "Account", icon: Users, count: 6 },
    { id: "security", name: "Security", icon: Shield, count: 5 },
    { id: "mobile", name: "Mobile App", icon: Smartphone, count: 7 },
    { id: "technical", name: "Technical", icon: Settings, count: 4 }
  ];

  const faqs = {
    general: [
      {
        q: "What is CitySorter and how does it work?",
        a: "CitySorter is India's leading digital platform for civic engagement that connects citizens directly with government authorities. Citizens can submit complaints about civic issues like potholes, garbage collection, water supply, etc., track their status in real-time, and get them resolved transparently. Our AI-powered system automatically routes complaints to the appropriate government departments for quick action."
      },
      {
        q: "Which cities are currently supported by CitySorter?",
        a: "CitySorter currently operates in 25+ cities across India including Mumbai, Delhi, Bangalore, Pune, Chennai, Hyderabad, Ahmedabad, Kolkata, Surat, and many more. We're rapidly expanding to new cities based on government partnerships and citizen demand. Check our services page for the complete updated list."
      },
      {
        q: "Is CitySorter really free to use?",
        a: "Yes! Basic complaint submission, tracking, and resolution is completely free for all citizens. We also offer premium features like priority processing, advanced analytics, and enhanced support for a small monthly fee. Government entities have separate pricing plans for comprehensive civic management solutions."
      },
      {
        q: "How is CitySorter different from other complaint platforms?",
        a: "CitySorter stands out with its AI-powered complaint routing, real-time GPS tracking, transparent resolution process, government-grade security, multilingual support, and comprehensive rewards program. We focus on accountability and have direct integrations with government systems for faster resolution."
      },
      {
        q: "Can I use CitySorter without creating an account?",
        a: "While you can browse public information without an account, you'll need to register to submit complaints, track their progress, and access personalized features. Registration is quick and only requires basic information to ensure accountability."
      },
      {
        q: "What types of civic issues can I report?",
        a: "You can report a wide range of civic issues including road maintenance (potholes, streetlights), water and drainage problems, garbage collection issues, public safety concerns, infrastructure damage, noise pollution, and more. Our platform covers most municipal services."
      },
      {
        q: "How do I know if my complaint is legitimate?",
        a: "Valid complaints are genuine civic issues affecting public welfare that fall under municipal jurisdiction. Examples include broken streetlights, water leakage, road damage, or sanitation issues. Personal disputes, private property matters, or issues outside municipal scope may not qualify."
      },
      {
        q: "Can I report anonymously?",
        a: "While we encourage account-based reporting for better tracking and communication, we do accept anonymous complaints for sensitive issues. However, registered complaints generally receive faster processing and better follow-up communication."
      }
    ],
    complaints: [
      {
        q: "How do I submit a complaint through CitySorter?",
        a: "Submitting a complaint is easy: 1) Log into your account or register, 2) Click 'Submit Complaint', 3) Select the issue category, 4) Provide detailed description and location, 5) Upload photos/videos as evidence, 6) Submit. You'll immediately receive a tracking number and regular updates via SMS/email."
      },
      {
        q: "What information do I need to provide when filing a complaint?",
        a: "Please provide: exact location (GPS coordinates are automatically captured), detailed description of the issue, category selection, photos or videos as evidence (optional but recommended), your contact information, and any relevant dates or times when the issue was observed."
      },
      {
        q: "How long does it typically take to resolve complaints?",
        a: "Resolution times vary by issue type and city: Emergency issues (24-48 hours), Infrastructure repairs (7-15 days), Policy-related matters (15-30 days). Most complaints are acknowledged within 24 hours. You can track real-time progress through your dashboard."
      },
      {
        q: "Can I track the progress of my complaint?",
        a: "Absolutely! Every complaint gets a unique tracking ID. You can monitor progress through your dashboard, receive SMS/email notifications at each stage, see which department is handling it, view estimated completion time, and even communicate directly with assigned officials."
      },
      {
        q: "What if my complaint is not resolved within the expected timeframe?",
        a: "If your complaint exceeds expected resolution time: 1) Check for status updates in your dashboard, 2) Contact the assigned department directly, 3) Escalate through our platform to higher authorities, 4) Use our helpline for immediate assistance, 5) File an appeal if necessary."
      },
      {
        q: "Can I submit multiple complaints for the same issue?",
        a: "Please avoid duplicate submissions for the same issue as it can slow down processing. Instead, check if a similar complaint already exists in your area, add your support to existing complaints, or provide additional evidence to strengthen the case."
      },
      {
        q: "How do I provide additional information or evidence after submitting?",
        a: "You can add information through: 1) Your complaint dashboard - click 'Add Update', 2) Reply to status notification emails, 3) Upload additional photos/documents, 4) Contact the assigned department directly, 5) Use the comment section in your complaint thread."
      },
      {
        q: "Can I withdraw or modify a complaint after submission?",
        a: "You can modify complaints within 24 hours of submission if they haven't been assigned yet. To withdraw a resolved or duplicate complaint, contact our support team. Major modifications may require resubmission depending on the changes needed."
      },
      {
        q: "What happens if I submit a false or frivolous complaint?",
        a: "False complaints undermine the system and delay genuine issues. We verify all complaints and maintain accountability. Repeated false submissions may result in account suspension. However, we understand mistakes happen and encourage good-faith reporting."
      },
      {
        q: "How can I check complaints in my neighborhood?",
        a: "Use our 'Nearby Issues' feature to view complaints within your area, see common problems in your locality, track resolution patterns, support existing complaints, and stay informed about civic improvements in your neighborhood."
      },
      {
        q: "Can I submit complaints on behalf of someone else?",
        a: "Yes, you can submit complaints for elderly family members, disabled individuals, or as a community representative. Please mention this in the complaint details and provide appropriate contact information for follow-up communication."
      },
      {
        q: "What should I do if the same issue keeps recurring?",
        a: "For recurring issues: 1) Document patterns with dates and photos, 2) Reference previous complaint IDs, 3) Request permanent solution rather than temporary fixes, 4) Escalate to higher authorities, 5) Consider filing under 'Systemic Issues' category for comprehensive resolution."
      }
    ],
    account: [
      {
        q: "How do I create a CitySorter account?",
        a: "Creating an account is simple: 1) Click 'Register' on our homepage, 2) Choose account type (Citizen/Government Staff/NGO), 3) Provide basic information (name, email, mobile), 4) Verify your mobile number via OTP, 5) Set a strong password, 6) Complete profile setup. The entire process takes just 2-3 minutes."
      },
      {
        q: "What account types are available?",
        a: "We offer three account types: 1) Citizen Account - For individuals reporting civic issues, 2) Government Staff Account - For officials managing and resolving complaints, 3) NGO Account - For organizations working on civic improvements. Each has specific features and access levels."
      },
      {
        q: "How do I reset my password?",
        a: "To reset your password: 1) Click 'Forgot Password' on login page, 2) Enter your registered email or mobile number, 3) Check your email/SMS for reset link, 4) Click the link and set a new password, 5) Log in with your new credentials. If you face issues, contact our support team."
      },
      {
        q: "Can I change my registered mobile number or email?",
        a: "Yes, you can update your contact information: 1) Go to 'Profile Settings', 2) Click 'Edit Contact Information', 3) Enter new mobile/email, 4) Verify through OTP sent to new contact, 5) Confirm changes. This ensures security and proper notification delivery."
      },
      {
        q: "How do I delete my account?",
        a: "To delete your account: 1) Go to 'Account Settings', 2) Click 'Delete Account', 3) Provide reason for deletion, 4) Confirm via OTP verification, 5) Your account and data will be permanently deleted within 30 days. Note: Active complaints may remain for administrative purposes."
      },
      {
        q: "Can I have multiple accounts?",
        a: "Each person should have only one primary account to maintain accountability. However, you can have different account types if you serve multiple roles (e.g., Citizen + Government Staff). Contact support if you need to merge or manage multiple legitimate accounts."
      }
    ],
    security: [
      {
        q: "How secure is my personal information on CitySorter?",
        a: "We take security very seriously. CitySorter is ISO 27001:2013 certified, GDPR compliant, uses bank-grade encryption for all data transmission, stores data in secure Indian servers, conducts regular security audits, and follows government cybersecurity guidelines. Your personal information is protected with multiple layers of security."
      },
      {
        q: "Who can see my complaint details?",
        a: "Your complaint details are visible to: You (full access), Assigned government officials (for resolution), Our support team (for assistance), Relevant department supervisors (for oversight). Personal information like your phone number and email are never made public. Location and issue details may be anonymized for public transparency."
      },
      {
        q: "Do you share my data with third parties?",
        a: "We never sell your personal data. We only share information with: Government departments for complaint resolution, Service providers for technical maintenance (under strict NDAs), Law enforcement if legally required. All data sharing is logged, secure, and limited to specific purposes outlined in our privacy policy."
      },
      {
        q: "How do you verify government staff accounts?",
        a: "Government staff accounts undergo rigorous verification: 1) Official email domain verification, 2) Department authorization letters, 3) ID proof verification, 4) Manager/supervisor confirmation, 5) Background verification where required. This ensures only legitimate officials have access to citizen complaints."
      },
      {
        q: "What should I do if I suspect unauthorized access to my account?",
        a: "If you suspect unauthorized access: 1) Change your password immediately, 2) Check 'Login History' in account settings, 3) Review recent complaint activity, 4) Contact our security team immediately, 5) Enable two-factor authentication for added security. We take security breaches very seriously and will investigate promptly."
      }
    ],
    mobile: [
      {
        q: "Is there a CitySorter mobile app?",
        a: "Yes! CitySorter mobile app is available for both Android and iOS devices. Download from Google Play Store or Apple App Store. The app offers full functionality including complaint submission, GPS tracking, photo/video upload, real-time notifications, offline access, and more user-friendly mobile features."
      },
      {
        q: "Can I submit complaints when I'm offline?",
        a: "Yes, our mobile app supports offline complaint submission. You can fill out complaint details, take photos, and save them locally. Once you're back online, the app will automatically sync and submit your complaints. This ensures you never miss reporting an urgent civic issue."
      },
      {
        q: "How do I enable push notifications?",
        a: "To enable push notifications: 1) Download the CitySorter app, 2) During setup, allow notification permissions, 3) Go to app settings > Notifications, 4) Choose notification types (status updates, nearby issues, reminders), 5) Set preferred notification times. You can customize notification preferences anytime."
      },
      {
        q: "Does the app work in all supported cities?",
        a: "Yes, the mobile app works in all 25+ cities where CitySorter operates. The app automatically detects your location and connects you with the appropriate local government departments. City-specific features and department contacts are automatically configured based on your location."
      },
      {
        q: "Can I use voice commands to submit complaints?",
        a: "Our latest app version includes voice-to-text functionality for complaint descriptions. You can speak your complaint details, and the app will convert them to text. This makes complaint submission faster and more accessible, especially for users who prefer speaking over typing."
      },
      {
        q: "How do I report technical issues with the mobile app?",
        a: "To report app issues: 1) Use the 'Report Bug' feature in app settings, 2) Email support@citysorter.in with device details, 3) Call our technical support helpline, 4) Check app store reviews for common solutions. Include your device model, OS version, and detailed description of the issue."
      },
      {
        q: "Does the app consume a lot of data?",
        a: "The CitySorter app is optimized for minimal data usage. Text-based complaints use very little data. Photo uploads are compressed automatically. You can enable 'Data Saver Mode' in settings to reduce data consumption further. Most functions work offline to minimize data needs."
      }
    ],
    technical: [
      {
        q: "What browsers are supported for the web platform?",
        a: "CitySorter web platform supports all modern browsers including Chrome (recommended), Firefox, Safari, Edge, and Opera. For best experience, use the latest browser versions with JavaScript enabled. Mobile browsers are also fully supported for responsive access."
      },
      {
        q: "I'm having trouble uploading photos/videos. What should I do?",
        a: "For upload issues: 1) Check file size (photos: max 10MB, videos: max 50MB), 2) Ensure stable internet connection, 3) Try different file formats (JPG, PNG for photos; MP4, AVI for videos), 4) Clear browser cache, 5) Disable browser extensions temporarily, 6) Try using the mobile app instead."
      },
      {
        q: "Why is the website loading slowly?",
        a: "Slow loading can be due to: 1) Poor internet connection, 2) High server traffic during peak hours, 3) Browser cache issues, 4) Outdated browser version. Try clearing cache, refreshing the page, using a different browser, or accessing during off-peak hours. Contact support if issues persist."
      },
      {
        q: "Can I integrate CitySorter with other systems?",
        a: "Yes, we offer API integration for government entities, NGOs, and approved third-party applications. Our RESTful APIs allow integration with existing e-governance systems, citizen portals, and civic management platforms. Contact our technical team for API documentation and access credentials."
      }
    ]
  };

  const contactMethods = [
    {
      icon: MessageCircle,
      title: "Live Chat Support",
      description: "Chat with our support team",
      action: "Start Chat",
      color: "blue"
    },
    {
      icon: Phone,
      title: "Call Support",
      description: "1800-123-4567 (Toll Free)",
      action: "Call Now",
      color: "green"
    },
    {
      icon: Mail,
      title: "Email Support",
      description: "support@citysorter.in",
      action: "Send Email",
      color: "purple"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 dark:from-gray-900 dark:via-gray-800 dark:to-blue-900">
      <div className="container mx-auto px-4 py-12">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
            Help Center
          </Badge>
          <h1 className="text-4xl lg:text-6xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-6">
            Frequently Asked Questions
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed mb-8">
            Find quick answers to common questions about CitySorter. Can't find what you're looking for? 
            Our support team is here to help!
          </p>
          
          {/* Search Bar */}
          <div className="max-w-2xl mx-auto relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <Input 
              placeholder="Search FAQs... (e.g., 'how to submit complaint', 'reset password')" 
              className="pl-12 py-4 text-base"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Categories Sidebar */}
          <div className="lg:col-span-1">
            <Card className="sticky top-4">
              <CardHeader>
                <CardTitle className="text-lg">Browse by Category</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {categories.map((category) => {
                  const Icon = category.icon;
                  return (
                    <button
                      key={category.id}
                      className="w-full flex items-center justify-between p-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-left"
                    >
                      <div className="flex items-center gap-3">
                        <Icon className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                          {category.name}
                        </span>
                      </div>
                      <Badge variant="secondary" className="text-xs">
                        {category.count}
                      </Badge>
                    </button>
                  );
                })}
              </CardContent>
            </Card>
          </div>

          {/* FAQ Content */}
          <div className="lg:col-span-3 space-y-8">
            {Object.entries(faqs).map(([categoryId, questions]) => {
              const category = categories.find(c => c.id === categoryId);
              const Icon = category?.icon || HelpCircle;
              
              return (
                <Card key={categoryId} id={categoryId} className="hover:shadow-lg transition-shadow duration-300">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-3 text-2xl text-blue-600 dark:text-blue-400">
                      <Icon className="w-6 h-6" />
                      {category?.name} Questions
                    </CardTitle>
                    <CardDescription>
                      {categoryId === 'general' && 'Basic information about CitySorter platform and services'}
                      {categoryId === 'complaints' && 'Everything about submitting and tracking civic complaints'}
                      {categoryId === 'account' && 'Account management, registration, and profile settings'}
                      {categoryId === 'security' && 'Privacy, data protection, and security measures'}
                      {categoryId === 'mobile' && 'Mobile app features, installation, and troubleshooting'}
                      {categoryId === 'technical' && 'Technical support and system requirements'}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Accordion type="single" collapsible className="w-full">
                      {questions.map((faq, index) => (
                        <AccordionItem key={index} value={`${categoryId}-${index}`}>
                          <AccordionTrigger className="text-left hover:no-underline hover:text-blue-600 dark:hover:text-blue-400">
                            {faq.q}
                          </AccordionTrigger>
                          <AccordionContent className="text-gray-600 dark:text-gray-400 leading-relaxed">
                            {faq.a}
                          </AccordionContent>
                        </AccordionItem>
                      ))}
                    </Accordion>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Still Need Help Section */}
        <Card className="mt-16 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 border-0">
          <CardContent className="p-12 text-center">
            <h2 className="text-3xl font-bold text-gray-800 dark:text-gray-200 mb-4">
              Still Need Help?
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 mb-8 max-w-2xl mx-auto">
              Can't find the answer you're looking for? Our support team is available 24/7 
              to help you with any questions or issues.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
              {contactMethods.map((method, index) => {
                const Icon = method.icon;
                const colorClasses = {
                  blue: "from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700",
                  green: "from-green-500 to-green-600 hover:from-green-600 hover:to-green-700",
                  purple: "from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700"
                };
                
                return (
                  <div key={index} className="text-center">
                    <div className={`mx-auto w-16 h-16 bg-gradient-to-r ${colorClasses[method.color]} rounded-full flex items-center justify-center mb-4`}>
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-2">
                      {method.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 mb-4">
                      {method.description}
                    </p>
                    <Button className={`bg-gradient-to-r ${colorClasses[method.color]} transition-all duration-300`}>
                      {method.action}
                    </Button>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default FAQs;