import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Users, 
  BookOpen, 
  Star, 
  DollarSign,
  TrendingUp,
  Plus,
  BarChart3,
  Calendar,
  MessageCircle,
  Award,
  Target,
  Settings,
  Bell,
  Edit,
  Trash2,
  Eye
} from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Progress } from '../components/ui/progress';
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../components/ui/select';
import { courses, instructorStats } from '../mock/mockData';

const TeacherDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedPeriod, setSelectedPeriod] = useState('6months');

  // Mock data for teacher's courses
  const teacherCourses = courses.slice(0, 3);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    }
  };

  const stats = [
    {
      title: 'Total Students',
      value: instructorStats.totalStudents.toLocaleString(),
      icon: Users,
      color: 'from-blue-500 to-blue-600',
      bgColor: 'bg-blue-50',
      change: '+12%'
    },
    {
      title: 'Active Courses',
      value: instructorStats.totalCourses,
      icon: BookOpen,
      color: 'from-[#50207A] to-[#838CE5]',
      bgColor: 'bg-purple-50',
      change: '+2'
    },
    {
      title: 'Average Rating',
      value: instructorStats.avgRating,
      icon: Star,
      color: 'from-yellow-500 to-yellow-600',
      bgColor: 'bg-yellow-50',
      change: '+0.1'
    },
    {
      title: 'Total Revenue',
      value: `$${instructorStats.totalRevenue.toLocaleString()}`,
      icon: DollarSign,
      color: 'from-green-500 to-green-600',
      bgColor: 'bg-green-50',
      change: '+18%'
    }
  ];

  const tabs = [
    { id: 'overview', name: 'Overview', icon: BarChart3 },
    { id: 'courses', name: 'My Courses', icon: BookOpen },
    { id: 'analytics', name: 'Analytics', icon: TrendingUp },
    { id: 'students', name: 'Students', icon: Users },
    { id: 'settings', name: 'Settings', icon: Settings }
  ];

  const recentActivity = [
    { type: 'enrollment', message: 'New student enrolled in React Development', time: '2 hours ago' },
    { type: 'review', message: 'Received 5-star review on Digital Marketing', time: '5 hours ago' },
    { type: 'completion', message: 'Student completed Data Science course', time: '1 day ago' },
    { type: 'message', message: 'New message from student about Python basics', time: '2 days ago' }
  ];

  return (
    <div className="min-h-screen pt-20 pb-12 bg-gradient-to-br from-indigo-50 via-white to-purple-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-2">
                Instructor <span className="bg-gradient-to-r from-[#50207A] to-[#838CE5] bg-clip-text text-transparent">Dashboard</span>
              </h1>
              <p className="text-xl text-gray-600">Welcome back! Here's your teaching overview.</p>
            </div>
            
            <div className="flex items-center space-x-4">
              <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
                <SelectTrigger className="w-40 bg-white border-gray-200">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1month">Last Month</SelectItem>
                  <SelectItem value="3months">Last 3 Months</SelectItem>
                  <SelectItem value="6months">Last 6 Months</SelectItem>
                  <SelectItem value="1year">Last Year</SelectItem>
                </SelectContent>
              </Select>
              
              <Button className="bg-gradient-to-r from-[#50207A] to-[#838CE5] hover:from-[#50207A]/90 hover:to-[#838CE5]/90 text-white">
                <Plus className="w-4 h-4 mr-2" />
                Create Course
              </Button>
            </div>
          </div>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
        >
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div key={stat.title} variants={itemVariants}>
                <Card className={`${stat.bgColor} border-none shadow-lg hover:shadow-xl transition-all duration-300 group cursor-pointer`}>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div className="space-y-2">
                        <p className="text-gray-600 text-sm font-medium">{stat.title}</p>
                        <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
                        <div className="flex items-center text-sm">
                          <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
                          <span className="text-green-600 font-medium">{stat.change}</span>
                          <span className="text-gray-500 ml-1">vs last period</span>
                        </div>
                      </div>
                      <motion.div
                        whileHover={{ scale: 1.1, rotate: 5 }}
                        className={`w-12 h-12 bg-gradient-to-r ${stat.color} rounded-lg flex items-center justify-center group-hover:shadow-lg transition-shadow`}
                      >
                        <Icon className="w-6 h-6 text-white" />
                      </motion.div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mb-8"
        >
          <div className="bg-white/80 backdrop-blur-xl rounded-2xl shadow-lg border border-purple-100 p-2">
            <div className="flex space-x-2 overflow-x-auto">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <motion.button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className={`flex items-center space-x-2 px-4 py-3 rounded-lg font-medium text-sm transition-all duration-300 whitespace-nowrap relative ${
                      activeTab === tab.id
                        ? 'bg-gradient-to-r from-[#50207A] to-[#838CE5] text-white shadow-lg'
                        : 'text-gray-600 hover:text-[#50207A] hover:bg-purple-50'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{tab.name}</span>
                    {activeTab === tab.id && (
                      <motion.div
                        layoutId="activeTabIndicator"
                        className="absolute inset-0 bg-gradient-to-r from-[#50207A] to-[#838CE5] rounded-lg -z-10"
                      />
                    )}
                  </motion.button>
                );
              })}
            </div>
          </div>
        </motion.div>

        {/* Tab Content */}
        <AnimatePresence mode="wait">
          {activeTab === 'overview' && (
            <motion.div
              key="overview"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="grid lg:grid-cols-3 gap-8"
            >
              {/* Main Content */}
              <div className="lg:col-span-2 space-y-6">
                {/* Earnings Chart */}
                <Card className="bg-white/80 backdrop-blur-xl border-purple-100 shadow-lg">
                  <CardHeader className="flex flex-row items-center justify-between">
                    <h3 className="text-xl font-bold text-gray-900">Monthly Earnings</h3>
                    <Badge className="bg-[#D6B9FC]/20 text-[#50207A] border-[#D6B9FC]">
                      ${instructorStats.monthlyEarnings[instructorStats.monthlyEarnings.length - 1]?.earnings}
                    </Badge>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {instructorStats.monthlyEarnings.map((month, index) => (
                      <div key={month.month} className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-600">{month.month}</span>
                          <span className="font-semibold text-gray-900">${month.earnings}</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${(month.earnings / 5200) * 100}%` }}
                            transition={{ duration: 1, delay: index * 0.1 }}
                            className="bg-gradient-to-r from-[#50207A] to-[#838CE5] h-2 rounded-full"
                          />
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                {/* Course Performance */}
                <Card className="bg-white/80 backdrop-blur-xl border-purple-100 shadow-lg">
                  <CardHeader>
                    <h3 className="text-xl font-bold text-gray-900">Course Performance</h3>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {teacherCourses.map((course) => (
                      <div key={course.id} className="flex items-center space-x-4 p-4 bg-gradient-to-r from-purple-50 to-indigo-50 rounded-lg">
                        <img
                          src={course.thumbnail}
                          alt={course.title}
                          className="w-16 h-16 object-cover rounded-lg"
                        />
                        <div className="flex-1">
                          <h4 className="font-semibold text-gray-900">{course.title}</h4>
                          <div className="flex items-center space-x-4 text-sm text-gray-600 mt-1">
                            <div className="flex items-center space-x-1">
                              <Users className="w-4 h-4" />
                              <span>{course.students}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                              <span>{course.rating}</span>
                            </div>
                            <Badge variant="outline" className="border-[#50207A] text-[#50207A]">
                              ${course.price}
                            </Badge>
                          </div>
                        </div>
                        <div className="flex space-x-2">
                          <Button size="sm" variant="ghost" className="text-[#50207A] hover:bg-[#50207A]/10">
                            <Eye className="w-4 h-4" />
                          </Button>
                          <Button size="sm" variant="ghost" className="text-[#50207A] hover:bg-[#50207A]/10">
                            <Edit className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>

              {/* Sidebar */}
              <div className="space-y-6">
                {/* Quick Actions */}
                <Card className="bg-gradient-to-br from-[#50207A] to-[#838CE5] text-white border-none">
                  <CardHeader>
                    <h3 className="text-xl font-bold">Quick Actions</h3>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {[
                      { icon: Plus, label: 'Create New Course' },
                      { icon: MessageCircle, label: 'Message Students' },
                      { icon: BarChart3, label: 'View Analytics' },
                      { icon: Settings, label: 'Account Settings' }
                    ].map((action, index) => {
                      const Icon = action.icon;
                      return (
                        <motion.button
                          key={action.label}
                          whileHover={{ scale: 1.02, x: 5 }}
                          whileTap={{ scale: 0.98 }}
                          className="w-full flex items-center space-x-3 p-3 bg-white/10 rounded-lg hover:bg-white/20 transition-colors"
                        >
                          <Icon className="w-5 h-5" />
                          <span>{action.label}</span>
                        </motion.button>
                      );
                    })}
                  </CardContent>
                </Card>

                {/* Recent Activity */}
                <Card className="bg-white/80 backdrop-blur-xl border-purple-100 shadow-lg">
                  <CardHeader className="flex flex-row items-center justify-between">
                    <h3 className="text-xl font-bold text-gray-900">Recent Activity</h3>
                    <Bell className="w-5 h-5 text-[#50207A]" />
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {recentActivity.map((activity, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="flex items-start space-x-3 p-3 bg-gradient-to-r from-purple-50 to-indigo-50 rounded-lg"
                      >
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                          activity.type === 'enrollment' ? 'bg-blue-100 text-blue-600' :
                          activity.type === 'review' ? 'bg-yellow-100 text-yellow-600' :
                          activity.type === 'completion' ? 'bg-green-100 text-green-600' :
                          'bg-purple-100 text-purple-600'
                        }`}>
                          {activity.type === 'enrollment' && <Users className="w-4 h-4" />}
                          {activity.type === 'review' && <Star className="w-4 h-4" />}
                          {activity.type === 'completion' && <Award className="w-4 h-4" />}
                          {activity.type === 'message' && <MessageCircle className="w-4 h-4" />}
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-medium text-gray-900">{activity.message}</p>
                          <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                        </div>
                      </motion.div>
                    ))}
                  </CardContent>
                </Card>

                {/* Goals */}
                <Card className="bg-white/80 backdrop-blur-xl border-purple-100 shadow-lg">
                  <CardHeader>
                    <h3 className="text-xl font-bold text-gray-900 flex items-center">
                      <Target className="w-5 h-5 mr-2 text-[#50207A]" />
                      Monthly Goals
                    </h3>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-700">New Students</span>
                        <span className="font-semibold text-[#50207A]">47 / 50</span>
                      </div>
                      <Progress value={94} className="h-2" />
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-700">Revenue Target</span>
                        <span className="font-semibold text-[#50207A]">$4.2K / $5K</span>
                      </div>
                      <Progress value={84} className="h-2" />
                    </div>

                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-700">Course Completion</span>
                        <span className="font-semibold text-[#50207A]">78%</span>
                      </div>
                      <Progress value={78} className="h-2" />
                    </div>
                  </CardContent>
                </Card>
              </div>
            </motion.div>
          )}

          {activeTab === 'courses' && (
            <motion.div
              key="courses"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-gray-900">My Courses</h2>
                <Button className="bg-gradient-to-r from-[#50207A] to-[#838CE5] text-white">
                  <Plus className="w-4 h-4 mr-2" />
                  Add New Course
                </Button>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {teacherCourses.map((course) => (
                  <Card key={course.id} className="bg-white/80 backdrop-blur-xl border-purple-100 shadow-lg hover:shadow-xl transition-all duration-300 group">
                    <div className="relative">
                      <img
                        src={course.thumbnail}
                        alt={course.title}
                        className="w-full h-48 object-cover"
                      />
                      <div className="absolute top-3 right-3 space-y-2">
                        <Badge className="bg-white/90 text-gray-900">
                          {course.students} students
                        </Badge>
                      </div>
                    </div>
                    
                    <CardContent className="p-6 space-y-4">
                      <h3 className="text-lg font-bold text-gray-900 line-clamp-2">{course.title}</h3>
                      
                      <div className="flex items-center justify-between text-sm text-gray-600">
                        <div className="flex items-center space-x-1">
                          <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                          <span>{course.rating}</span>
                        </div>
                        <span className="font-semibold text-[#50207A]">${course.price}</span>
                      </div>

                      <div className="flex space-x-2">
                        <Button size="sm" variant="outline" className="flex-1 border-[#50207A] text-[#50207A] hover:bg-[#50207A] hover:text-white">
                          <Edit className="w-4 h-4 mr-2" />
                          Edit
                        </Button>
                        <Button size="sm" variant="outline" className="border-gray-300 text-gray-600 hover:bg-gray-50">
                          <Eye className="w-4 h-4" />
                        </Button>
                        <Button size="sm" variant="outline" className="border-red-300 text-red-600 hover:bg-red-50">
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </motion.div>
          )}

          {/* Add other tab contents as needed */}
          {activeTab !== 'overview' && activeTab !== 'courses' && (
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="text-center py-16"
            >
              <div className="w-24 h-24 bg-gradient-to-br from-[#D6B9FC] to-[#838CE5] rounded-full flex items-center justify-center mx-auto mb-6">
                <Settings className="w-12 h-12 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">{tabs.find(t => t.id === activeTab)?.name}</h3>
              <p className="text-gray-600">This section is coming soon!</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default TeacherDashboard;