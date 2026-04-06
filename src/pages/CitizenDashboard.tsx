import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useComplaints, type Complaint, type ComplaintPriority } from '@/context/ComplaintsContext';
import { useToast } from '@/components/ui/use-toast';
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

const initialForm = {
  title: '',
  category: '',
  location: '',
  description: '',
  priority: 'Medium' as ComplaintPriority,
};

const MAX_PHOTOS = 5;
const MAX_IMAGE_DIMENSION = 1280;
const IMAGE_QUALITY = 0.72;

const readFileAsDataUrl = (file: File): Promise<string> =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.readAsDataURL(file);
  });

const loadImage = (src: string): Promise<HTMLImageElement> =>
  new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('Failed to load image'));
    img.src = src;
  });

const compressDataUrl = async (dataUrl: string): Promise<string> => {
  const img = await loadImage(dataUrl);
  const scale = Math.min(1, MAX_IMAGE_DIMENSION / Math.max(img.width, img.height));
  const width = Math.max(1, Math.floor(img.width * scale));
  const height = Math.max(1, Math.floor(img.height * scale));

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return dataUrl;

  ctx.drawImage(img, 0, 0, width, height);
  return canvas.toDataURL('image/jpeg', IMAGE_QUALITY);
};

const getStatusBadgeClass = (status: Complaint['status']) => {
  if (status === 'Resolved') return 'bg-success text-success-foreground';
  if (status === 'In Progress') return 'bg-warning text-warning-foreground';
  if (status === 'Rejected') return 'bg-destructive text-destructive-foreground';
  return 'bg-muted text-muted-foreground';
};

export default function CitizenDashboard() {
  const { complaints, addComplaint } = useComplaints();
  const { toast } = useToast();
  const [formData, setFormData] = useState(initialForm);
  const [attachedPhotos, setAttachedPhotos] = useState<string[]>([]);
  const [cameraActive, setCameraActive] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);

  const userStats = useMemo(() => {
    const totalComplaints = complaints.length;
    const resolved = complaints.filter((item) => item.status === 'Resolved').length;
    const inProgress = complaints.filter((item) => item.status === 'In Progress').length;
    const pending = complaints.filter((item) => item.status === 'Pending').length;
    const coinsEarned = resolved * 20 + totalComplaints * 5;
    const badgesEarned = Math.floor(resolved / 2) + (totalComplaints >= 5 ? 1 : 0);
    const communityRank = Math.max(1, 500 - totalComplaints * 7 - resolved * 12);

    return {
      totalComplaints,
      resolved,
      inProgress,
      pending,
      coinsEarned,
      badgesEarned,
      communityRank,
    };
  }, [complaints]);

  const recentComplaints = useMemo(
    () => [...complaints].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt)).slice(0, 8),
    [complaints],
  );

  const stopCamera = () => {
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach((track) => track.stop());
      mediaStreamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    setCameraActive(false);
  };

  useEffect(() => {
    return () => stopCamera();
  }, []);

  const openFilePicker = () => {
    fileInputRef.current?.click();
  };

  const handleFileSelect = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || []);
    if (files.length === 0) return;

    const remaining = Math.max(0, MAX_PHOTOS - attachedPhotos.length);
    if (remaining === 0) {
      toast({
        title: 'Photo limit reached',
        description: `You can attach up to ${MAX_PHOTOS} photos per complaint.`,
        variant: 'destructive',
      });
      return;
    }

    const selected = files.slice(0, remaining);
    try {
      const photoUrls = await Promise.all(
        selected.map(async (file) => {
          const raw = await readFileAsDataUrl(file);
          return compressDataUrl(raw);
        }),
      );
      setAttachedPhotos((prev) => [...prev, ...photoUrls]);
      toast({
        title: 'Photos added',
        description: `${photoUrls.length} photo(s) attached to this complaint.`,
      });
    } catch {
      toast({
        title: 'Upload failed',
        description: 'Unable to process one or more files. Please try again.',
        variant: 'destructive',
      });
    } finally {
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const startCamera = async () => {
    if (!navigator.mediaDevices?.getUserMedia) {
      toast({
        title: 'Camera unsupported',
        description: 'Your browser does not support camera access.',
        variant: 'destructive',
      });
      return;
    }

    if (attachedPhotos.length >= MAX_PHOTOS) {
      toast({
        title: 'Photo limit reached',
        description: `You can attach up to ${MAX_PHOTOS} photos per complaint.`,
        variant: 'destructive',
      });
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment' },
        audio: false,
      });
      mediaStreamRef.current = stream;
      setCameraActive(true);

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
      }
    } catch {
      toast({
        title: 'Camera access denied',
        description: 'Please allow camera permission to take a photo.',
        variant: 'destructive',
      });
    }
  };

  const captureFromCamera = () => {
    if (!videoRef.current) return;

    const canvas = document.createElement('canvas');
    const rawWidth = videoRef.current.videoWidth || 1280;
    const rawHeight = videoRef.current.videoHeight || 720;
    const scale = Math.min(1, MAX_IMAGE_DIMENSION / Math.max(rawWidth, rawHeight));
    canvas.width = Math.max(1, Math.floor(rawWidth * scale));
    canvas.height = Math.max(1, Math.floor(rawHeight * scale));
    const context = canvas.getContext('2d');
    if (!context) return;

    context.drawImage(videoRef.current, 0, 0, canvas.width, canvas.height);
    const dataUrl = canvas.toDataURL('image/jpeg', IMAGE_QUALITY);
    setAttachedPhotos((prev) => [...prev, dataUrl].slice(0, MAX_PHOTOS));
    stopCamera();
    toast({
      title: 'Photo captured',
      description: 'Captured photo has been attached to this complaint.',
    });
  };

  const removePhotoAtIndex = (index: number) => {
    setAttachedPhotos((prev) => prev.filter((_, currentIndex) => currentIndex !== index));
  };

  const handleSubmit = () => {
    if (!formData.title || !formData.category || !formData.location || !formData.description) {
      toast({
        title: 'Missing details',
        description: 'Please fill title, category, location, and description before submitting.',
        variant: 'destructive',
      });
      return;
    }

    const created = addComplaint({
      ...formData,
      photoUrls: attachedPhotos,
    });
    setFormData(initialForm);
    setAttachedPhotos([]);
    stopCamera();
    toast({
      title: 'Complaint submitted',
      description: `${created.id} has been created and assigned to ${created.department}. Attached photos: ${created.photoUrls.length}.`,
    });
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center space-y-4 lg:space-y-0">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Citizen Dashboard</h1>
          <p className="text-muted-foreground">Report issues, track progress, and earn rewards</p>
        </div>
        <Button
          className="bg-gradient-primary text-primary-foreground"
          onClick={() => document.getElementById('complaint-form')?.scrollIntoView({ behavior: 'smooth' })}
        >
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
          <Card id="complaint-form" className="shadow-government-lg">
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
                      <Input
                        placeholder="Brief description of the issue"
                        value={formData.title}
                        onChange={(event) => setFormData((prev) => ({ ...prev, title: event.target.value }))}
                      />
                    </div>
                    
                    <div>
                      <label className="text-sm font-medium">Category</label>
                      <Select
                        value={formData.category}
                        onValueChange={(value) => setFormData((prev) => ({ ...prev, category: value }))}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select issue category" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Road Maintenance">Pothole / Road Damage</SelectItem>
                          <SelectItem value="Electrical">Streetlight / Electrical</SelectItem>
                          <SelectItem value="Sanitation">Garbage / Cleanliness</SelectItem>
                          <SelectItem value="Water Supply">Water Problems</SelectItem>
                          <SelectItem value="Public Safety">Public Safety</SelectItem>
                          <SelectItem value="Other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <label className="text-sm font-medium">Priority</label>
                      <Select
                        value={formData.priority}
                        onValueChange={(value) => setFormData((prev) => ({ ...prev, priority: value as ComplaintPriority }))}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select priority" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="High">High</SelectItem>
                          <SelectItem value="Medium">Medium</SelectItem>
                          <SelectItem value="Low">Low</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    
                    <div>
                      <label className="text-sm font-medium">Location</label>
                      <div className="flex space-x-2">
                        <Input
                          placeholder="Enter address or landmark"
                          className="flex-1"
                          value={formData.location}
                          onChange={(event) => setFormData((prev) => ({ ...prev, location: event.target.value }))}
                        />
                        <Button variant="outline" type="button">
                          <MapPin className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                    
                    <div>
                      <label className="text-sm font-medium">Description</label>
                      <Textarea 
                        placeholder="Provide detailed description of the issue"
                        rows={4}
                        value={formData.description}
                        onChange={(event) => setFormData((prev) => ({ ...prev, description: event.target.value }))}
                      />
                    </div>
                    
                    <Button
                      className="w-full bg-gradient-primary text-primary-foreground"
                      onClick={handleSubmit}
                    >
                      Submit Complaint
                    </Button>

                    <p className="text-xs text-muted-foreground">
                      Attached photos: {attachedPhotos.length}/{MAX_PHOTOS}
                    </p>
                  </div>
                </TabsContent>
                
                <TabsContent value="photo" className="space-y-4 mt-6">
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    multiple
                    className="hidden"
                    onChange={handleFileSelect}
                  />

                  <div className="border-2 border-dashed border-border rounded-lg p-8 text-center">
                    <Camera className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-lg font-medium mb-2">Take or Upload Photo</h3>
                    <p className="text-muted-foreground mb-4">
                      Attach up to {MAX_PHOTOS} photos. You can upload files or take a live photo from camera.
                    </p>
                    <div className="flex justify-center space-x-4">
                      <Button variant="outline" type="button" onClick={startCamera}>
                        <Camera className="mr-2 h-4 w-4" />
                        Take Photo
                      </Button>
                      <Button variant="outline" type="button" onClick={openFilePicker}>
                        <Upload className="mr-2 h-4 w-4" />
                        Upload Files
                      </Button>
                    </div>
                  </div>

                  {cameraActive && (
                    <div className="border rounded-lg p-4 space-y-3">
                      <video ref={videoRef} className="w-full rounded-md bg-black" playsInline muted />
                      <div className="flex gap-3">
                        <Button type="button" onClick={captureFromCamera} className="bg-gradient-primary text-primary-foreground">
                          Capture Photo
                        </Button>
                        <Button type="button" variant="outline" onClick={stopCamera}>
                          Cancel
                        </Button>
                      </div>
                    </div>
                  )}

                  {attachedPhotos.length > 0 && (
                    <div className="space-y-2">
                      <p className="text-sm font-medium">Attached Photos ({attachedPhotos.length}/{MAX_PHOTOS})</p>
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                        {attachedPhotos.map((photoUrl, index) => (
                          <div key={photoUrl} className="relative border rounded-md overflow-hidden">
                            <img src={photoUrl} alt={`Complaint attachment ${index + 1}`} className="w-full h-28 object-cover" />
                            <Button
                              type="button"
                              size="sm"
                              variant="destructive"
                              className="absolute top-2 right-2 h-7 px-2"
                              onClick={() => removePhotoAtIndex(index)}
                            >
                              Remove
                            </Button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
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
                <Badge variant="outline">{Math.max(0, 5 - userStats.totalComplaints)} more reports</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">City Champion</span>
                <Badge variant="outline">{Math.max(0, 10 - userStats.resolved)} more resolved</Badge>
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
                    <span>{complaint.submittedDate}</span>
                    <span>•</span>
                    <Badge 
                      variant={complaint.priority === 'High' ? 'destructive' : complaint.priority === 'Medium' ? 'default' : 'secondary'}
                      className="text-xs"
                    >
                      {complaint.priority}
                    </Badge>
                    <span>•</span>
                    <span>{complaint.photoUrls.length} photo(s)</span>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Badge 
                    variant="outline"
                    className={getStatusBadgeClass(complaint.status)}
                  >
                    {complaint.status === 'Resolved' && <CheckCircle className="mr-1 h-3 w-3" />}
                    {complaint.status === 'In Progress' && <Clock className="mr-1 h-3 w-3" />}
                    {complaint.status === 'Pending' && <AlertCircle className="mr-1 h-3 w-3" />}
                    {complaint.status === 'Rejected' && <AlertCircle className="mr-1 h-3 w-3" />}
                    {complaint.status}
                  </Badge>
                  <Button variant="ghost" size="sm">View Details</Button>
                </div>
              </div>
            ))}
            {recentComplaints.length === 0 && (
              <div className="p-6 text-center text-muted-foreground border border-dashed rounded-lg">
                No complaints yet. Submit your first complaint using the form above.
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}