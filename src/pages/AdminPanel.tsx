import React, { useMemo, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/components/ui/use-toast';
import { useComplaints, type Complaint, type ComplaintPriority, type ComplaintStatus } from '@/context/ComplaintsContext';
import {
  Shield,
  Users,
  FileCheck,
  Clock,
  AlertTriangle,
  TrendingUp,
  Search,
  Filter,
  Download,
  Eye,
  CheckCircle,
  XCircle,
  Calendar,
  MapPin,
  User,
  Building2
} from 'lucide-react';

const getStatusBadgeClass = (status: ComplaintStatus) => {
  if (status === 'Resolved') return 'bg-success text-success-foreground';
  if (status === 'In Progress') return 'bg-warning text-warning-foreground';
  if (status === 'Rejected') return 'bg-destructive text-destructive-foreground';
  return 'bg-muted text-muted-foreground';
};

const getPriorityBadgeVariant = (priority: ComplaintPriority) => {
  if (priority === 'High') return 'destructive';
  if (priority === 'Medium') return 'default';
  return 'secondary';
};

export default function AdminPanel() {
  const { complaints, updateComplaintStatus } = useComplaints();
  const { toast } = useToast();

  const [searchTerm, setSearchTerm] = useState('');
  const [departmentFilter, setDepartmentFilter] = useState('all');
  const [priorityFilter, setPriorityFilter] = useState('all');

  const adminStats = useMemo(() => {
    const pendingReview = complaints.filter((item) => item.status === 'Pending').length;
    const inProgress = complaints.filter((item) => item.status === 'In Progress').length;
    const resolved = complaints.filter((item) => item.status === 'Resolved').length;

    return {
      totalComplaints: complaints.length,
      pendingReview,
      inProgress,
      resolvedToday: resolved,
      averageResolutionTime: complaints.length ? '3.9 days' : '0 days',
      citizenSatisfaction: complaints.length ? `${Math.min(99, 70 + resolved * 4)}%` : 'N/A',
    };
  }, [complaints]);

  const departmentStats = useMemo(() => {
    const groups = new Map<string, { department: string; pending: number; inProgress: number; resolved: number }>();

    complaints.forEach((complaint) => {
      if (!groups.has(complaint.department)) {
        groups.set(complaint.department, {
          department: complaint.department,
          pending: 0,
          inProgress: 0,
          resolved: 0,
        });
      }

      const current = groups.get(complaint.department);
      if (!current) return;
      if (complaint.status === 'Pending') current.pending += 1;
      if (complaint.status === 'In Progress') current.inProgress += 1;
      if (complaint.status === 'Resolved') current.resolved += 1;
    });

    return Array.from(groups.values());
  }, [complaints]);

  const filteredComplaints = useMemo(() => {
    const normalizedSearch = searchTerm.trim().toLowerCase();
    return complaints.filter((complaint) => {
      const searchMatch =
        !normalizedSearch ||
        complaint.id.toLowerCase().includes(normalizedSearch) ||
        complaint.title.toLowerCase().includes(normalizedSearch) ||
        complaint.citizenName.toLowerCase().includes(normalizedSearch);

      const departmentMatch = departmentFilter === 'all' || complaint.department === departmentFilter;
      const priorityMatch = priorityFilter === 'all' || complaint.priority === priorityFilter;

      return searchMatch && departmentMatch && priorityMatch;
    });
  }, [complaints, departmentFilter, priorityFilter, searchTerm]);

  const byStatus = (status: ComplaintStatus) => filteredComplaints.filter((item) => item.status === status);

  const handleStatusChange = (complaint: Complaint, nextStatus: ComplaintStatus) => {
    updateComplaintStatus(complaint.id, nextStatus);
    toast({
      title: `Status updated: ${nextStatus}`,
      description: `${complaint.id} is now marked as ${nextStatus}.`,
    });
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center space-y-4 lg:space-y-0">
        <div>
          <div className="flex items-center space-x-2 mb-2">
            <Shield className="h-6 w-6 text-primary" />
            <h1 className="text-3xl font-bold text-foreground">Admin Panel</h1>
          </div>
          <p className="text-muted-foreground">Government staff dashboard for complaint management</p>
        </div>
        <div className="flex space-x-3">
          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" />
            Export Reports
          </Button>
          <Button className="bg-gradient-primary text-primary-foreground">
            <Building2 className="mr-2 h-4 w-4" />
            Department Analytics
          </Button>
        </div>
      </div>

      {/* Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        <Card className="shadow-government-md">
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                <FileCheck className="h-4 w-4 text-primary" />
              </div>
              <div>
                <p className="text-xl font-bold text-foreground">{adminStats.totalComplaints}</p>
                <p className="text-xs text-muted-foreground">Total Complaints</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-government-md">
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-warning/10 rounded-full flex items-center justify-center">
                <AlertTriangle className="h-4 w-4 text-warning" />
              </div>
              <div>
                <p className="text-xl font-bold text-foreground">{adminStats.pendingReview}</p>
                <p className="text-xs text-muted-foreground">Pending Review</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-government-md">
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-info/10 rounded-full flex items-center justify-center">
                <Clock className="h-4 w-4 text-info" />
              </div>
              <div>
                <p className="text-xl font-bold text-foreground">{adminStats.inProgress}</p>
                <p className="text-xs text-muted-foreground">In Progress</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-government-md">
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-success/10 rounded-full flex items-center justify-center">
                <CheckCircle className="h-4 w-4 text-success" />
              </div>
              <div>
                <p className="text-xl font-bold text-foreground">{adminStats.resolvedToday}</p>
                <p className="text-xs text-muted-foreground">Resolved Today</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-government-md">
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                <TrendingUp className="h-4 w-4 text-primary" />
              </div>
              <div>
                <p className="text-lg font-bold text-foreground">{adminStats.averageResolutionTime}</p>
                <p className="text-xs text-muted-foreground">Avg Resolution</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-government-md">
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-success/10 rounded-full flex items-center justify-center">
                <Users className="h-4 w-4 text-success" />
              </div>
              <div>
                <p className="text-lg font-bold text-foreground">{adminStats.citizenSatisfaction}</p>
                <p className="text-xs text-muted-foreground">Satisfaction</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Complaints Management */}
        <div className="lg:col-span-3">
          <Card className="shadow-government-lg">
            <CardHeader>
              <div className="flex justify-between items-center">
                <CardTitle>Complaint Management</CardTitle>
                <div className="flex space-x-2">
                  <Button variant="outline" size="sm">
                    <Filter className="mr-2 h-4 w-4" />
                    Filter
                  </Button>
                  <Button variant="outline" size="sm">
                    <Download className="mr-2 h-4 w-4" />
                    Export
                  </Button>
                </div>
              </div>
              <CardDescription>Review and manage citizen complaints</CardDescription>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="pending" className="w-full">
                <TabsList className="grid w-full grid-cols-4">
                  <TabsTrigger value="pending">⏳ Pending ({adminStats.pendingReview})</TabsTrigger>
                  <TabsTrigger value="progress">🔄 In Progress ({adminStats.inProgress})</TabsTrigger>
                  <TabsTrigger value="resolved">✅ Resolved</TabsTrigger>
                  <TabsTrigger value="all">📋 All</TabsTrigger>
                </TabsList>
                
                {/* Search and Filters */}
                <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-4 mt-6 mb-4">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search complaints by ID, title, or citizen name..."
                      className="pl-10"
                      value={searchTerm}
                      onChange={(event) => setSearchTerm(event.target.value)}
                    />
                  </div>
                  <Select value={departmentFilter} onValueChange={setDepartmentFilter}>
                    <SelectTrigger className="w-48">
                      <SelectValue placeholder="Department" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Departments</SelectItem>
                      {departmentStats.map((dept) => (
                        <SelectItem key={dept.department} value={dept.department}>{dept.department}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Select value={priorityFilter} onValueChange={setPriorityFilter}>
                    <SelectTrigger className="w-32">
                      <SelectValue placeholder="Priority" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All</SelectItem>
                      <SelectItem value="High">High</SelectItem>
                      <SelectItem value="Medium">Medium</SelectItem>
                      <SelectItem value="Low">Low</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <TabsContent value="pending" className="space-y-4">
                  {byStatus('Pending').map((complaint) => (
                    <ComplaintCard key={complaint.id} complaint={complaint} onStatusChange={handleStatusChange} />
                  ))}
                </TabsContent>
                
                <TabsContent value="progress" className="space-y-4">
                  {byStatus('In Progress').map((complaint) => (
                    <ComplaintCard key={complaint.id} complaint={complaint} onStatusChange={handleStatusChange} />
                  ))}
                </TabsContent>
                
                <TabsContent value="resolved" className="space-y-4">
                  {byStatus('Resolved').map((complaint) => (
                    <ComplaintCard key={complaint.id} complaint={complaint} onStatusChange={handleStatusChange} />
                  ))}
                </TabsContent>
                
                <TabsContent value="all" className="space-y-4">
                  {filteredComplaints.map((complaint) => (
                    <ComplaintCard key={complaint.id} complaint={complaint} onStatusChange={handleStatusChange} />
                  ))}
                  {filteredComplaints.length === 0 && (
                    <div className="p-6 text-center text-muted-foreground border border-dashed rounded-lg">
                      No complaints match the selected filters.
                    </div>
                  )}
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>

        {/* Department Overview */}
        <div className="space-y-6">
          <Card className="shadow-government-md">
            <CardHeader>
              <CardTitle className="text-lg">Department Status</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {departmentStats.map((dept, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="font-medium text-sm">{dept.department}</span>
                    <Badge variant="outline" className="text-xs">
                      {dept.pending + dept.inProgress} active
                    </Badge>
                  </div>
                  <div className="grid grid-cols-3 gap-2 text-xs">
                    <div className="text-center p-2 bg-warning/10 rounded">
                      <div className="font-bold text-warning">{dept.pending}</div>
                      <div className="text-muted-foreground">Pending</div>
                    </div>
                    <div className="text-center p-2 bg-info/10 rounded">
                      <div className="font-bold text-info">{dept.inProgress}</div>
                      <div className="text-muted-foreground">Progress</div>
                    </div>
                    <div className="text-center p-2 bg-success/10 rounded">
                      <div className="font-bold text-success">{dept.resolved}</div>
                      <div className="text-muted-foreground">Resolved</div>
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card className="shadow-government-md">
            <CardHeader>
              <CardTitle className="text-lg">Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button variant="outline" className="w-full justify-start">
                <Calendar className="mr-2 h-4 w-4" />
                Generate Daily Report
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Users className="mr-2 h-4 w-4" />
                Manage Staff Access
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <TrendingUp className="mr-2 h-4 w-4" />
                View Analytics
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <MapPin className="mr-2 h-4 w-4" />
                Area-wise Reports
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

interface ComplaintCardProps {
  complaint: Complaint;
  onStatusChange: (complaint: Complaint, nextStatus: ComplaintStatus) => void;
}

const ComplaintCard: React.FC<ComplaintCardProps> = ({ complaint, onStatusChange }) => {
  return (
    <div className="border border-border rounded-lg p-4 space-y-3">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center space-x-2 mb-1">
            <h3 className="font-medium">{complaint.title}</h3>
            <Badge variant="outline" className="text-xs">{complaint.id}</Badge>
          </div>
          <div className="flex items-center space-x-4 text-sm text-muted-foreground mb-2">
            <div className="flex items-center space-x-1">
              <User className="h-3 w-3" />
              <span>{complaint.citizenName}</span>
            </div>
            <div className="flex items-center space-x-1">
              <MapPin className="h-3 w-3" />
              <span>{complaint.location}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Calendar className="h-3 w-3" />
              <span>{complaint.submittedDate}</span>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Badge variant="outline">{complaint.department}</Badge>
            <Badge 
              variant={getPriorityBadgeVariant(complaint.priority)}
              className="text-xs"
            >
              {complaint.priority} Priority
            </Badge>
            <Badge 
              variant="outline"
              className={getStatusBadgeClass(complaint.status)}
            >
              {complaint.status}
            </Badge>
          </div>
        </div>
      </div>
      <div className="flex space-x-2">
        <Button variant="outline" size="sm">
          <Eye className="mr-2 h-3 w-3" />
          View Details
        </Button>
        {complaint.status === 'Pending' && (
          <>
            <Button size="sm" className="bg-warning hover:bg-warning/90 text-warning-foreground" onClick={() => onStatusChange(complaint, 'In Progress')}>
              <CheckCircle className="mr-2 h-3 w-3" />
              Start Work
            </Button>
            <Button variant="outline" size="sm" className="text-destructive border-destructive hover:bg-destructive hover:text-destructive-foreground" onClick={() => onStatusChange(complaint, 'Rejected')}>
              <XCircle className="mr-2 h-3 w-3" />
              Reject
            </Button>
          </>
        )}
        {complaint.status === 'In Progress' && (
          <Button size="sm" className="bg-success hover:bg-success/90 text-success-foreground" onClick={() => onStatusChange(complaint, 'Resolved')}>
            <CheckCircle className="mr-2 h-3 w-3" />
            Mark Resolved
          </Button>
        )}
        {complaint.status === 'Rejected' && (
          <Button size="sm" variant="outline" onClick={() => onStatusChange(complaint, 'Pending')}>
            Reopen
          </Button>
        )}
      </div>
    </div>
  );
};