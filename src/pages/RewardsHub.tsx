import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Trophy, 
  Star, 
  Gift, 
  Users, 
  Target, 
  Award, 
  Crown, 
  Zap,
  ShoppingBag,
  Calendar,
  TrendingUp,
  Medal,
  Heart,
  Share2,
  ChevronRight
} from "lucide-react";

const RewardsHub = () => {
  const userStats = {
    totalPoints: 2450,
    currentLevel: "Civic Champion",
    nextLevel: "City Guardian", 
    pointsToNext: 550,
    complaintsResolved: 12,
    communityRank: 47,
    totalUsers: 50000
  };

  const achievements = [
    { 
      id: 1, 
      name: "First Reporter", 
      description: "Submit your first complaint", 
      icon: Star, 
      earned: true, 
      points: 100,
      date: "2025-09-01"
    },
    { 
      id: 2, 
      name: "Problem Solver", 
      description: "Get 5 complaints resolved", 
      icon: Target, 
      earned: true, 
      points: 250,
      date: "2025-09-15"
    },
    { 
      id: 3, 
      name: "Community Hero", 
      description: "Help resolve 10 complaints", 
      icon: Heart, 
      earned: true, 
      points: 500,
      date: "2025-09-20"
    },
    { 
      id: 4, 
      name: "Civic Champion", 
      description: "Maintain 90% resolution rate", 
      icon: Award, 
      earned: false, 
      points: 750,
      progress: 75
    },
    { 
      id: 5, 
      name: "City Guardian", 
      description: "Complete 25 successful reports", 
      icon: Crown, 
      earned: false, 
      points: 1000,
      progress: 48
    },
    { 
      id: 6, 
      name: "Social Impact", 
      description: "Share 5 resolved complaints", 
      icon: Share2, 
      earned: false, 
      points: 300,
      progress: 60
    }
  ];

  const rewardTiers = [
    {
      name: "Bronze Citizen",
      minPoints: 0,
      maxPoints: 499,
      color: "orange",
      benefits: ["Basic complaint tracking", "Community access", "Monthly newsletter"]
    },
    {
      name: "Silver Reporter", 
      minPoints: 500,
      maxPoints: 1499,
      color: "gray",
      benefits: ["Priority support", "Advanced analytics", "Exclusive events access"]
    },
    {
      name: "Gold Advocate",
      minPoints: 1500, 
      maxPoints: 2999,
      color: "yellow",
      benefits: ["Fast-track complaints", "Government direct line", "Leadership opportunities"]
    },
    {
      name: "Platinum Guardian",
      minPoints: 3000,
      maxPoints: 4999, 
      color: "blue",
      benefits: ["VIP complaint handling", "Policy consultation", "City council invites"]
    },
    {
      name: "Diamond Champion",
      minPoints: 5000,
      maxPoints: null,
      color: "purple", 
      benefits: ["Personal civic advisor", "Mayor meetups", "Platform co-creation rights"]
    }
  ];

  const marketplace = [
    {
      id: 1,
      name: "CitySorter Premium (1 Month)",
      description: "Unlock advanced features and priority support",
      points: 500,
      category: "Digital",
      image: "premium",
      popular: true
    },
    {
      id: 2,
      name: "Amazon Gift Card ₹500",
      description: "Shop anything on Amazon with this gift card",
      points: 750,
      category: "Gift Cards",
      image: "amazon",
      stock: 15
    },
    {
      id: 3, 
      name: "Flipkart Voucher ₹1000",
      description: "Electronics, fashion, and more on Flipkart",
      points: 1200,
      category: "Gift Cards", 
      image: "flipkart",
      stock: 8
    },
    {
      id: 4,
      name: "Tree Plantation Certificate",
      description: "Plant a tree in your name for environmental impact",
      points: 300,
      category: "Environmental",
      image: "tree",
      impact: true
    },
    {
      id: 5,
      name: "Civic Workshop Ticket",
      description: "Attend exclusive civic leadership workshops",
      points: 600,
      category: "Education",
      image: "workshop",
      limited: true
    },
    {
      id: 6,
      name: "Government Office Visit",
      description: "Behind-the-scenes tour of municipal operations",
      points: 800,
      category: "Experience",
      image: "govt",
      exclusive: true
    }
  ];

  const leaderboard = [
    { rank: 1, name: "Priya Sharma", points: 8750, complaints: 45, city: "Mumbai", avatar: "PS" },
    { rank: 2, name: "Rajesh Kumar", points: 7200, complaints: 38, city: "Delhi", avatar: "RK" },
    { rank: 3, name: "Amit Patel", points: 6800, complaints: 34, city: "Ahmedabad", avatar: "AP" },
    { rank: 4, name: "Sarah Johnson", points: 5900, complaints: 29, city: "Bangalore", avatar: "SJ" },
    { rank: 5, name: "You", points: 2450, complaints: 12, city: "Mumbai", avatar: "YO", isCurrentUser: true }
  ];

  const communityProjects = [
    {
      id: 1,
      title: "Clean Streets Initiative",
      description: "Collective effort to report and resolve sanitation issues across Mumbai",
      participants: 1250,
      target: 2000,
      pointsPool: 15000,
      status: "active",
      category: "Sanitation"
    },
    {
      id: 2,
      title: "Road Safety Campaign", 
      description: "Report traffic hazards and broken streetlights for safer roads",
      participants: 890,
      target: 1500,
      pointsPool: 12000,
      status: "active",
      category: "Transportation"
    },
    {
      id: 3,
      title: "Water Conservation Drive",
      description: "Identify and report water wastage and leakage issues",
      participants: 2000,
      target: 2000,
      pointsPool: 20000,
      status: "completed",
      category: "Environment"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 dark:from-gray-900 dark:via-gray-800 dark:to-blue-900">
      <div className="container mx-auto px-4 py-12">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <Badge className="mb-4 bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">
            🎉 Rewards & Recognition
          </Badge>
          <h1 className="text-4xl lg:text-6xl font-bold bg-gradient-to-r from-yellow-600 via-orange-600 to-red-600 bg-clip-text text-transparent mb-6">
            CitySorter Rewards Hub
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Earn points, unlock achievements, and redeem rewards for making your city better. 
            Every complaint you file contributes to positive change!
          </p>
        </div>

        {/* User Stats Dashboard */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <Card className="hover:shadow-lg transition-shadow duration-300">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Trophy className="w-6 h-6 text-white" />
              </div>
              <div className="text-3xl font-bold text-yellow-600 dark:text-yellow-400 mb-1">
                {userStats.totalPoints.toLocaleString()}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Total Points</div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow duration-300">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Crown className="w-6 h-6 text-white" />
              </div>
              <div className="text-xl font-bold text-blue-600 dark:text-blue-400 mb-1">
                {userStats.currentLevel}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Current Level</div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow duration-300">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-gradient-to-r from-green-400 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Target className="w-6 h-6 text-white" />
              </div>
              <div className="text-3xl font-bold text-green-600 dark:text-green-400 mb-1">
                {userStats.complaintsResolved}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Complaints Resolved</div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow duration-300">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-gradient-to-r from-purple-400 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Medal className="w-6 h-6 text-white" />
              </div>
              <div className="text-3xl font-bold text-purple-600 dark:text-purple-400 mb-1">
                #{userStats.communityRank}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Community Rank</div>
            </CardContent>
          </Card>
        </div>

        {/* Level Progress */}
        <Card className="mb-12 hover:shadow-lg transition-shadow duration-300">
          <CardContent className="p-8">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-2xl font-bold text-gray-800 dark:text-gray-200">
                  Level Progress
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  {userStats.pointsToNext} points to reach {userStats.nextLevel}
                </p>
              </div>
              <Badge className="bg-gradient-to-r from-blue-500 to-purple-600 text-white">
                {userStats.currentLevel}
              </Badge>
            </div>
            <Progress 
              value={(userStats.totalPoints % 1000) / 10} 
              className="h-3 mb-4"
            />
            <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400">
              <span>{userStats.totalPoints} points</span>
              <span>{userStats.totalPoints + userStats.pointsToNext} points (Next Level)</span>
            </div>
          </CardContent>
        </Card>

        {/* Main Tabs */}
        <Tabs defaultValue="achievements" className="space-y-8">
          <TabsList className="grid w-full grid-cols-1 md:grid-cols-4">
            <TabsTrigger value="achievements" className="flex items-center gap-2">
              <Award className="w-4 h-4" />
              Achievements
            </TabsTrigger>
            <TabsTrigger value="marketplace" className="flex items-center gap-2">
              <ShoppingBag className="w-4 h-4" />
              Marketplace
            </TabsTrigger>
            <TabsTrigger value="leaderboard" className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4" />
              Leaderboard
            </TabsTrigger>
            <TabsTrigger value="community" className="flex items-center gap-2">
              <Users className="w-4 h-4" />
              Community
            </TabsTrigger>
          </TabsList>

          {/* Achievements Tab */}
          <TabsContent value="achievements" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {achievements.map((achievement) => {
                const Icon = achievement.icon;
                return (
                  <Card 
                    key={achievement.id} 
                    className={`hover:shadow-lg transition-all duration-300 ${
                      achievement.earned 
                        ? 'bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 border-green-300 dark:border-green-700' 
                        : 'hover:bg-gray-50 dark:hover:bg-gray-800'
                    }`}
                  >
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                          achievement.earned 
                            ? 'bg-gradient-to-r from-green-400 to-emerald-500' 
                            : 'bg-gray-200 dark:bg-gray-700'
                        }`}>
                          <Icon className={`w-6 h-6 ${
                            achievement.earned ? 'text-white' : 'text-gray-500 dark:text-gray-400'
                          }`} />
                        </div>
                        {achievement.earned && (
                          <Badge className="bg-green-500 text-white">
                            +{achievement.points} pts
                          </Badge>
                        )}
                      </div>
                      
                      <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">
                        {achievement.name}
                      </h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                        {achievement.description}
                      </p>
                      
                      {achievement.earned ? (
                        <div className="text-xs text-green-600 dark:text-green-400">
                          ✓ Completed on {achievement.date}
                        </div>
                      ) : (
                        <div className="space-y-2">
                          <Progress value={achievement.progress || 0} className="h-2" />
                          <div className="text-xs text-gray-500 dark:text-gray-400">
                            {achievement.progress || 0}% Complete • {achievement.points} points
                          </div>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </TabsContent>

          {/* Marketplace Tab */}
          <TabsContent value="marketplace" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {marketplace.map((item) => (
                <Card key={item.id} className="hover:shadow-lg transition-shadow duration-300 overflow-hidden">
                  <div className="h-40 bg-gradient-to-br from-gray-200 to-gray-300 dark:from-gray-700 dark:to-gray-800 flex items-center justify-center">
                    <ShoppingBag className="w-12 h-12 text-gray-500 dark:text-gray-400" />
                  </div>
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-3">
                      <h3 className="font-semibold text-gray-800 dark:text-gray-200">
                        {item.name}
                      </h3>
                      {item.popular && (
                        <Badge className="bg-yellow-500 text-white text-xs">
                          Popular
                        </Badge>
                      )}
                    </div>
                    
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                      {item.description}
                    </p>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1">
                        <Zap className="w-4 h-4 text-yellow-500" />
                        <span className="font-bold text-lg text-yellow-600 dark:text-yellow-400">
                          {item.points}
                        </span>
                        <span className="text-sm text-gray-500">points</span>
                      </div>
                      
                      <Button 
                        size="sm" 
                        disabled={userStats.totalPoints < item.points}
                        className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"
                      >
                        Redeem
                      </Button>
                    </div>
                    
                    {item.stock && (
                      <div className="mt-3 text-xs text-orange-600 dark:text-orange-400">
                        Only {item.stock} left in stock!
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Leaderboard Tab */}
          <TabsContent value="leaderboard" className="space-y-6">
            <Card className="hover:shadow-lg transition-shadow duration-300">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-2xl text-blue-600 dark:text-blue-400">
                  <Trophy className="w-6 h-6" />
                  Top Citizens This Month
                </CardTitle>
                <CardDescription>
                  See how you rank among the most active civic contributors
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {leaderboard.map((user) => (
                    <div 
                      key={user.rank}
                      className={`flex items-center gap-4 p-4 rounded-lg border transition-colors ${
                        user.isCurrentUser 
                          ? 'bg-blue-50 dark:bg-blue-900/20 border-blue-300 dark:border-blue-700' 
                          : 'hover:bg-gray-50 dark:hover:bg-gray-800'
                      }`}
                    >
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-white ${
                        user.rank === 1 ? 'bg-gradient-to-r from-yellow-400 to-yellow-600' :
                        user.rank === 2 ? 'bg-gradient-to-r from-gray-400 to-gray-600' :
                        user.rank === 3 ? 'bg-gradient-to-r from-orange-400 to-orange-600' :
                        'bg-gradient-to-r from-blue-400 to-purple-500'
                      }`}>
                        {user.rank <= 3 ? (
                          <Crown className="w-6 h-6" />
                        ) : (
                          user.avatar
                        )}
                      </div>
                      
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <h3 className={`font-semibold ${
                            user.isCurrentUser 
                              ? 'text-blue-600 dark:text-blue-400' 
                              : 'text-gray-800 dark:text-gray-200'
                          }`}>
                            {user.name}
                          </h3>
                          {user.isCurrentUser && (
                            <Badge className="bg-blue-500 text-white text-xs">You</Badge>
                          )}
                        </div>
                        <div className="text-sm text-gray-600 dark:text-gray-400">
                          {user.complaints} complaints • {user.city}
                        </div>
                      </div>
                      
                      <div className="text-right">
                        <div className="font-bold text-lg text-yellow-600 dark:text-yellow-400">
                          {user.points.toLocaleString()}
                        </div>
                        <div className="text-xs text-gray-500">points</div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Community Projects Tab */}
          <TabsContent value="community" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {communityProjects.map((project) => (
                <Card key={project.id} className="hover:shadow-lg transition-shadow duration-300">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-2">
                          {project.title}
                        </h3>
                        <Badge variant="outline" className="mb-3">
                          {project.category}
                        </Badge>
                      </div>
                      <Badge className={
                        project.status === 'active' 
                          ? 'bg-green-500 text-white' 
                          : 'bg-gray-500 text-white'
                      }>
                        {project.status}
                      </Badge>
                    </div>
                    
                    <p className="text-gray-600 dark:text-gray-400 mb-4">
                      {project.description}
                    </p>
                    
                    <div className="space-y-3 mb-6">
                      <div className="flex justify-between text-sm">
                        <span>Participants</span>
                        <span>{project.participants}/{project.target}</span>
                      </div>
                      <Progress 
                        value={(project.participants / project.target) * 100} 
                        className="h-2"
                      />
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1">
                        <Gift className="w-4 h-4 text-yellow-500" />
                        <span className="font-bold text-yellow-600 dark:text-yellow-400">
                          {project.pointsPool.toLocaleString()} 
                        </span>
                        <span className="text-sm text-gray-500">points pool</span>
                      </div>
                      
                      <Button 
                        variant={project.status === 'active' ? 'default' : 'secondary'}
                        disabled={project.status !== 'active'}
                        className="flex items-center gap-2"
                      >
                        {project.status === 'active' ? 'Join Project' : 'Completed'}
                        <ChevronRight className="w-4 h-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default RewardsHub;