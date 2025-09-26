import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  Play, 
  Star, 
  Clock, 
  BookOpen, 
  Award, 
  TrendingUp,
  Filter,
  Calendar,
  BarChart3,
  Target,
  Zap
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
import { courses, userProgress } from '../mock/mockData';

const MyCoursesPage = () => {
  const [filterStatus, setFilterStatus] = useState('all');
  
  // Filter enrolled courses
  const enrolledCourses = courses.filter(course => course.enrolled);
  
  const filteredCourses = enrolledCourses.filter(course => {
    if (filterStatus === 'completed') return course.progress === 100;
    if (filterStatus === 'in-progress') return course.progress > 0 && course.progress < 100;
    if (filterStatus === 'not-started') return course.progress === 0;
    return true;
  });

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
      title: 'Total Courses',
      value: userProgress.totalCourses,
      icon: BookOpen,
      color: 'from-blue-500 to-blue-600',
      bgColor: 'bg-blue-50'
    },
    {
      title: 'Completed',
      value: userProgress.completedCourses,
      icon: Award,
      color: 'from-green-500 to-green-600',
      bgColor: 'bg-green-50'
    },
    {
      title: 'In Progress',
      value: userProgress.inProgressCourses,
      icon: TrendingUp,
      color: 'from-[#50207A] to-[#838CE5]',
      bgColor: 'bg-purple-50'
    },
    {
      title: 'Total Hours',
      value: userProgress.totalHours,
      icon: Clock,
      color: 'from-orange-500 to-orange-600',
      bgColor: 'bg-orange-50'
    }
  ];

  return (
    <div className="min-h-screen pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <div className="text-center mb-8">
            <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-4">
              My <span className="bg-gradient-to-r from-[#50207A] to-[#838CE5] bg-clip-text text-transparent">Learning</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Track your progress and continue your learning journey
            </p>
          </div>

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
                  <Card className={`${stat.bgColor} border-none shadow-lg hover:shadow-xl transition-shadow duration-300`}>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-gray-600 text-sm font-medium mb-1">{stat.title}</p>
                          <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
                        </div>
                        <div className={`w-12 h-12 bg-gradient-to-r ${stat.color} rounded-lg flex items-center justify-center`}>
                          <Icon className="w-6 h-6 text-white" />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </motion.div>
        </motion.div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-3 space-y-8">
            {/* Filter Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white/80 backdrop-blur-xl rounded-2xl shadow-lg border border-purple-100 p-6"
            >
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                <h2 className="text-2xl font-bold text-gray-900">Your Courses</h2>
                
                <Select value={filterStatus} onValueChange={setFilterStatus}>
                  <SelectTrigger className="w-full sm:w-48 bg-white border-gray-200 focus:border-[#50207A]">
                    <div className="flex items-center space-x-2">
                      <Filter className="w-4 h-4" />
                      <SelectValue placeholder="Filter by status" />
                    </div>
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Courses</SelectItem>
                    <SelectItem value="in-progress">In Progress</SelectItem>
                    <SelectItem value="completed">Completed</SelectItem>
                    <SelectItem value="not-started">Not Started</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </motion.div>

            {/* Courses Grid */}
            <AnimatePresence>
              <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="grid gap-6"
              >
                {filteredCourses.map((course) => (
                  <motion.div
                    key={course.id}
                    variants={itemVariants}
                    whileHover={{ scale: 1.02, y: -5 }}
                    className="group"
                  >
                    <Card className="bg-white/80 backdrop-blur-xl border-purple-100 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden">
                      <div className="flex flex-col lg:flex-row">
                        {/* Course Image */}
                        <div className="lg:w-80 flex-shrink-0">
                          <div className="relative h-48 lg:h-full overflow-hidden">
                            <img
                              src={course.thumbnail}
                              alt={course.title}
                              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                            
                            {/* Progress Badge */}
                            <Badge className={`absolute top-3 right-3 ${
                              course.progress === 100 
                                ? 'bg-green-500 text-white' 
                                : course.progress > 0 
                                  ? 'bg-[#50207A] text-white' 
                                  : 'bg-gray-500 text-white'
                            }`}>
                              {course.progress === 100 ? 'Completed' : course.progress > 0 ? 'In Progress' : 'Not Started'}
                            </Badge>

                            {/* Play Button Overlay */}
                            <motion.div
                              whileHover={{ scale: 1.1 }}
                              className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 cursor-pointer"
                            >
                              <div className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center shadow-2xl">
                                <Play className="w-6 h-6 text-[#50207A] ml-1" />
                              </div>
                            </motion.div>
                          </div>
                        </div>

                        {/* Course Details */}
                        <CardContent className="p-6 flex-1 flex flex-col justify-between">
                          <div className="space-y-4">
                            <div>
                              <Badge variant="outline" className="border-[#D6B9FC] text-[#50207A] bg-[#D6B9FC]/10 mb-2">
                                {course.category}
                              </Badge>
                              <h3 className="text-2xl font-bold text-gray-900 group-hover:text-[#50207A] transition-colors line-clamp-2 mb-2">
                                {course.title}
                              </h3>
                              <p className="text-gray-600 line-clamp-2">
                                {course.description}
                              </p>
                            </div>

                            {/* Progress Bar */}
                            <div className="space-y-2">
                              <div className="flex items-center justify-between text-sm">
                                <span className="font-medium text-gray-700">Progress</span>
                                <span className="font-bold text-[#50207A]">{course.progress}%</span>
                              </div>
                              <Progress 
                                value={course.progress} 
                                className="h-2 bg-gray-200"
                              />
                            </div>

                            {/* Course Stats */}
                            <div className="flex items-center space-x-4 text-sm text-gray-500">
                              <div className="flex items-center space-x-1">
                                <Clock className="w-4 h-4" />
                                <span>{course.duration}</span>
                              </div>
                              <div className="flex items-center space-x-1">
                                <BookOpen className="w-4 h-4" />
                                <span>{course.lessons} lessons</span>
                              </div>
                              <div className="flex items-center space-x-1">
                                <div className="flex">
                                  {[...Array(5)].map((_, i) => (
                                    <Star 
                                      key={i} 
                                      className={`w-4 h-4 ${
                                        i < Math.floor(course.rating) 
                                          ? 'fill-yellow-400 text-yellow-400' 
                                          : 'text-gray-300'
                                      }`} 
                                    />
                                  ))}
                                </div>
                                <span className="ml-1">{course.rating}</span>
                              </div>
                            </div>
                          </div>

                          {/* Action Buttons */}
                          <div className="flex space-x-3 pt-4">
                            <motion.div
                              whileHover={{ scale: 1.02 }}
                              whileTap={{ scale: 0.98 }}
                              className="flex-1"
                            >
                              <Button 
                                asChild
                                className="w-full bg-gradient-to-r from-[#50207A] to-[#838CE5] hover:from-[#50207A]/90 hover:to-[#838CE5]/90 text-white"
                              >
                                <Link to={`/course/${course.id}`}>
                                  {course.progress === 0 ? 'Start Course' : 'Continue Learning'}
                                </Link>
                              </Button>
                            </motion.div>
                            
                            {course.progress > 0 && (
                              <motion.div
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                              >
                                <Button 
                                  asChild
                                  variant="outline"
                                  className="border-[#50207A] text-[#50207A] hover:bg-[#50207A] hover:text-white"
                                >
                                  <Link to={`/assessment/${course.id}`}>
                                    Take Assessment
                                  </Link>
                                </Button>
                              </motion.div>
                            )}
                          </div>
                        </CardContent>
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </motion.div>
            </AnimatePresence>

            {/* No Courses Message */}
            {filteredCourses.length === 0 && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-16"
              >
                <div className="w-24 h-24 bg-gradient-to-br from-[#D6B9FC] to-[#838CE5] rounded-full flex items-center justify-center mx-auto mb-6">
                  <BookOpen className="w-12 h-12 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  {filterStatus === 'all' ? 'No courses enrolled yet' : `No ${filterStatus.replace('-', ' ')} courses`}
                </h3>
                <p className="text-gray-600 mb-6">
                  {filterStatus === 'all' 
                    ? 'Start your learning journey by exploring our course catalog'
                    : 'Try a different filter or browse new courses to add to your learning path'
                  }
                </p>
                <Button 
                  asChild
                  className="bg-gradient-to-r from-[#50207A] to-[#838CE5] text-white"
                >
                  <Link to="/courses">Explore Courses</Link>
                </Button>
              </motion.div>
            )}
          </div>

          {/* Sidebar */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="space-y-6"
          >
            {/* Weekly Progress */}
            <Card className="bg-gradient-to-br from-[#50207A] to-[#838CE5] text-white border-none">
              <CardHeader className="pb-3">
                <h3 className="text-xl font-bold flex items-center">
                  <BarChart3 className="w-5 h-5 mr-2" />
                  Weekly Progress
                </h3>
              </CardHeader>
              <CardContent className="space-y-4">
                {userProgress.weeklyProgress.map((week, index) => (
                  <div key={week.week} className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>{week.week}</span>
                      <span className="font-semibold">{week.hours}h</span>
                    </div>
                    <div className="w-full bg-white/20 rounded-full h-2">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${(week.hours / 15) * 100}%` }}
                        transition={{ duration: 1, delay: index * 0.2 }}
                        className="bg-white h-2 rounded-full"
                      />
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Achievements */}
            <Card className="p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                <Award className="w-5 h-5 mr-2 text-[#50207A]" />
                Recent Achievements
              </h3>
              <div className="space-y-3">
                {userProgress.achievements.map((achievement, index) => {
                  const iconMap = {
                    Award: Award,
                    Code: BookOpen,
                    Zap: Zap
                  };
                  const Icon = iconMap[achievement.icon] || Award;
                  
                  return (
                    <motion.div
                      key={achievement.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-center space-x-3 p-3 bg-gradient-to-r from-[#D6B9FC]/20 to-[#838CE5]/20 rounded-lg"
                    >
                      <div className="w-10 h-10 bg-gradient-to-r from-[#50207A] to-[#838CE5] rounded-lg flex items-center justify-center">
                        <Icon className="w-5 h-5 text-white" />
                      </div>
                      <div className="flex-1">
                        <p className="font-semibold text-gray-900 text-sm">{achievement.title}</p>
                        <p className="text-xs text-gray-500">{achievement.date}</p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </Card>

            {/* Learning Goals */}
            <Card className="p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                <Target className="w-5 h-5 mr-2 text-[#50207A]" />
                Learning Goals
              </h3>
              <div className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-700">Monthly Target</span>
                    <span className="font-semibold text-[#50207A]">15h / 20h</span>
                  </div>
                  <Progress value={75} className="h-2" />
                </div>
                
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-700">Courses This Month</span>
                    <span className="font-semibold text-[#50207A]">2 / 3</span>
                  </div>
                  <Progress value={67} className="h-2" />
                </div>
              </div>
              
              <Button className="w-full mt-4 bg-gradient-to-r from-[#50207A] to-[#838CE5] text-white">
                Update Goals
              </Button>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default MyCoursesPage;