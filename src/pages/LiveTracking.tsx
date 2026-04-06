import React, { useMemo, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useComplaints } from '@/context/ComplaintsContext';
import {
  Map,
  MapPin,
  Filter,
  Layers,
  Activity,
  Clock,
  Users,
  CheckCircle,
  AlertTriangle,
  Search,
  Calendar,
  TrendingUp,
  Eye
} from 'lucide-react';

const relativeTime = (iso: string): string => {
  const diffMs = Date.now() - new Date(iso).getTime();
  const minutes = Math.max(1, Math.floor(diffMs / 60000));
  if (minutes < 60) return `${minutes} min ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} hours ago`;
  const days = Math.floor(hours / 24);
  return `${days} days ago`;
};

const locationArea = (location: string): string => location.split(',')[0].trim();

export default function LiveTracking() {
  const { complaints } = useComplaints();
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');

  const hasActiveFilters = categoryFilter !== 'all' || statusFilter !== 'all';

  const filteredComplaints = useMemo(() => {
    return complaints.filter((complaint) => {
      const categoryMatch = categoryFilter === 'all' || complaint.category === categoryFilter;
      const statusMatch = statusFilter === 'all' || complaint.status === statusFilter;
      return categoryMatch && statusMatch;
    });
  }, [categoryFilter, complaints, statusFilter]);

  const cityStats = useMemo(() => {
    const totalIssues = complaints.length;
    const resolved = complaints.filter((item) => item.status === 'Resolved').length;
    const inProgress = complaints.filter((item) => item.status === 'In Progress').length;
    const pending = complaints.filter((item) => item.status === 'Pending').length;
    const today = new Date().toISOString().slice(0, 10);
    const activeToday = complaints.filter((item) => item.submittedDate === today).length;
    return { totalIssues, resolved, inProgress, pending, activeToday };
  }, [complaints]);

  const categories = useMemo(
    () => Array.from(new Set(complaints.map((item) => item.category))).sort(),
    [complaints],
  );

  const recentActivity = useMemo(
    () =>
      [...filteredComplaints]
        .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
        .slice(0, 6)
        .map((complaint) => ({
          id: complaint.id,
          title:
            complaint.status === 'Resolved'
              ? `${complaint.title} resolved`
              : complaint.status === 'In Progress'
                ? `${complaint.title} in progress`
                : complaint.status === 'Rejected'
                  ? `${complaint.title} rejected`
                  : `New complaint: ${complaint.title}`,
          location: complaint.location,
          status: complaint.status,
          time: relativeTime(complaint.updatedAt),
          type: complaint.category,
        })),
    [filteredComplaints],
  );

  const areaStats = useMemo(() => {
    const grouped = new Map<string, { area: string; pending: number; inProgress: number; resolved: number }>();

    filteredComplaints.forEach((complaint) => {
      const area = locationArea(complaint.location);
      if (!grouped.has(area)) {
        grouped.set(area, { area, pending: 0, inProgress: 0, resolved: 0 });
      }
      const current = grouped.get(area);
      if (!current) return;
      if (complaint.status === 'Pending') current.pending += 1;
      if (complaint.status === 'In Progress') current.inProgress += 1;
      if (complaint.status === 'Resolved') current.resolved += 1;
    });

    return Array.from(grouped.values()).slice(0, 5);
  }, [filteredComplaints]);

  const mapLegend = useMemo(() => {
    const byCategory = new Map<string, number>();
    filteredComplaints.forEach((complaint) => {
      byCategory.set(complaint.category, (byCategory.get(complaint.category) || 0) + 1);
    });
    return Array.from(byCategory.entries()).slice(0, 4);
  }, [filteredComplaints]);

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center space-y-4 lg:space-y-0">
        <div>
          <div className="flex items-center space-x-2 mb-2">
            <Map className="h-6 w-6 text-primary" />
            <h1 className="text-3xl font-bold text-foreground">Live Tracking</h1>
          </div>
          <p className="text-muted-foreground">Real-time visualization of civic issues across the city</p>
          <p className="text-xs text-muted-foreground mt-1">
            Showing {filteredComplaints.length} of {complaints.length} complaints
          </p>
        </div>
        <div className="flex space-x-3">
          <Button
            variant="outline"
            onClick={() => {
              setCategoryFilter('all');
              setStatusFilter('all');
            }}
            disabled={!hasActiveFilters}
          >
            <Filter className="mr-2 h-4 w-4" />
            Reset Filters
          </Button>
          <Button variant="outline">
            <Layers className="mr-2 h-4 w-4" />
            Layers
          </Button>
          <Button className="bg-gradient-primary text-primary-foreground">
            <Activity className="mr-2 h-4 w-4" />
            Live Feed
          </Button>
        </div>
      </div>

      {/* City Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        <Card className="shadow-government-md">
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                <MapPin className="h-4 w-4 text-primary" />
              </div>
              <div>
                <p className="text-xl font-bold text-foreground">{cityStats.totalIssues}</p>
                <p className="text-xs text-muted-foreground">Total Issues</p>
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
                <p className="text-xl font-bold text-foreground">{cityStats.resolved}</p>
                <p className="text-xs text-muted-foreground">Resolved</p>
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
                <p className="text-xl font-bold text-foreground">{cityStats.inProgress}</p>
                <p className="text-xs text-muted-foreground">In Progress</p>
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
                <p className="text-xl font-bold text-foreground">{cityStats.pending}</p>
                <p className="text-xs text-muted-foreground">Pending</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-government-md">
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-government-orange/10 rounded-full flex items-center justify-center">
                <Activity className="h-4 w-4 text-government-orange" />
              </div>
              <div>
                <p className="text-xl font-bold text-foreground">{cityStats.activeToday}</p>
                <p className="text-xs text-muted-foreground">Active Today</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Interactive Map */}
        <div className="lg:col-span-2">
          <Card className="shadow-government-lg">
            <CardHeader>
              <div className="flex justify-between items-center">
                <CardTitle>City Issues Map</CardTitle>
                <div className="flex space-x-2">
                  <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                    <SelectTrigger className="w-32">
                      <SelectValue placeholder="Category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Issues</SelectItem>
                      {categories.map((category) => (
                        <SelectItem key={category} value={category}>{category}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Select value={statusFilter} onValueChange={setStatusFilter}>
                    <SelectTrigger className="w-32">
                      <SelectValue placeholder="Status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Status</SelectItem>
                      <SelectItem value="Pending">Pending</SelectItem>
                      <SelectItem value="In Progress">In Progress</SelectItem>
                      <SelectItem value="Resolved">Resolved</SelectItem>
                      <SelectItem value="Rejected">Rejected</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <CardDescription>
                Real-time locations and status of civic issues across the city
              </CardDescription>
            </CardHeader>
            <CardContent>
              {/* Map Placeholder */}
              <div className="h-96 bg-gradient-to-br from-primary/5 to-primary-light/10 rounded-lg flex items-center justify-center border-2 border-dashed border-border">
                <div className="text-center space-y-4">
                  <Map className="h-16 w-16 text-muted-foreground mx-auto" />
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-2">Interactive City Map</h3>
                    <p className="text-muted-foreground text-sm max-w-md">
                      Live complaint stream connected across Citizen and Admin pages. Filters update this view instantly.
                    </p>
                  </div>
                  <div className="flex justify-center space-x-4 text-xs">
                    {mapLegend.map(([category, count]) => (
                      <div key={category} className="flex items-center space-x-1">
                        <div className="w-3 h-3 bg-primary rounded-full"></div>
                        <span>{category}: {count}</span>
                      </div>
                    ))}
                    {mapLegend.length === 0 && (
                      <span className="text-muted-foreground">No complaints for current filters</span>
                    )}
                  </div>
                </div>
              </div>
              
              {/* Map Controls */}
              <div className="mt-4 flex justify-between items-center">
                <div className="flex space-x-2">
                  <Button variant="outline" size="sm">
                    <Search className="mr-2 h-3 w-3" />
                    Search Location
                  </Button>
                  <Button variant="outline" size="sm">
                    <Users className="mr-2 h-3 w-3" />
                    Heatmap
                  </Button>
                </div>
                <div className="flex space-x-2 text-sm text-muted-foreground">
                  <span>Last updated: now</span>
                  <div className="flex items-center space-x-1">
                    <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
                    <span>Live</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Activity Feed & Stats */}
        <div className="space-y-6">
          {/* Live Activity Feed */}
          <Card className="shadow-government-md">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Activity className="h-5 w-5 text-primary" />
                <span>Live Activity</span>
              </CardTitle>
              <CardDescription>Real-time updates from across the city</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {recentActivity.map((activity) => (
                <div key={activity.id} className="flex items-start space-x-3 p-3 bg-muted/30 rounded-lg">
                  <div className={`w-2 h-2 rounded-full mt-2 ${
                    activity.status === 'Resolved' ? 'bg-success' :
                    activity.status === 'In Progress' ? 'bg-warning' :
                    activity.status === 'Pending' ? 'bg-destructive' : 'bg-info'
                  }`}></div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground">{activity.title}</p>
                    <div className="flex items-center space-x-2 mt-1">
                      <Badge variant="outline" className="text-xs">{activity.id}</Badge>
                      <Badge variant="secondary" className="text-xs">{activity.type}</Badge>
                    </div>
                    <div className="flex items-center space-x-4 mt-2 text-xs text-muted-foreground">
                      <div className="flex items-center space-x-1">
                        <MapPin className="h-3 w-3" />
                        <span>{activity.location}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Clock className="h-3 w-3" />
                        <span>{activity.time}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
              <Button variant="outline" className="w-full">
                <Eye className="mr-2 h-4 w-4" />
                View All Activity
              </Button>
              {recentActivity.length === 0 && (
                <div className="text-sm text-muted-foreground text-center py-2">
                  No activity for current filters.
                </div>
              )}
            </CardContent>
          </Card>

          {/* Area-wise Statistics */}
          <Card className="shadow-government-md">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <TrendingUp className="h-5 w-5 text-primary" />
                <span>Area Performance</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {areaStats.map((area, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="font-medium text-sm">{area.area}</span>
                    <Badge variant="outline" className="text-xs">
                      {area.pending + area.inProgress} active
                    </Badge>
                  </div>
                  <div className="grid grid-cols-3 gap-2 text-xs">
                    <div className="text-center p-2 bg-warning/10 rounded">
                      <div className="font-bold text-warning">{area.pending}</div>
                      <div className="text-muted-foreground">Pending</div>
                    </div>
                    <div className="text-center p-2 bg-info/10 rounded">
                      <div className="font-bold text-info">{area.inProgress}</div>
                      <div className="text-muted-foreground">Progress</div>
                    </div>
                    <div className="text-center p-2 bg-success/10 rounded">
                      <div className="font-bold text-success">{area.resolved}</div>
                      <div className="text-muted-foreground">Resolved</div>
                    </div>
                  </div>
                </div>
              ))}
              {areaStats.length === 0 && (
                <div className="text-sm text-muted-foreground text-center py-2">
                  No area data yet.
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Timeline View */}
      <Card className="shadow-government-lg">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Calendar className="h-5 w-5 text-primary" />
            <span>Resolution Timeline</span>
          </CardTitle>
          <CardDescription>Track progress of issues over time</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-48 bg-gradient-to-br from-primary/5 to-primary-light/10 rounded-lg flex items-center justify-center border border-border">
            <div className="text-center space-y-2">
              <TrendingUp className="h-12 w-12 text-muted-foreground mx-auto" />
              <h3 className="text-lg font-semibold text-foreground">Timeline Chart</h3>
              <p className="text-muted-foreground text-sm max-w-md">
                Complaints submitted: {cityStats.totalIssues} | Resolved: {cityStats.resolved} | In Progress: {cityStats.inProgress}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}