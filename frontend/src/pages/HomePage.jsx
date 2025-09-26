import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, 
  Play, 
  Star, 
  Users, 
  BookOpen, 
  Award,
  Zap,
  Target,
  TrendingUp
} from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { courses, categories, testimonials } from '../mock/mockData';

const HomePage = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <motion.section
        initial="hidden"
        animate="visible"
        variants={containerVariants}
        className="relative pt-24 lg:pt-32 pb-20 overflow-hidden"
      >
        {/* Animated background */}
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-50 via-white to-purple-50">
          <div className="absolute top-20 left-10 w-72 h-72 bg-[#D6B9FC]/30 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#838CE5]/20 rounded-full blur-3xl animate-pulse delay-1000" />
          <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-[#50207A]/10 rounded-full blur-3xl animate-pulse delay-500" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div variants={itemVariants} className="space-y-8">
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8 }}
                className="flex items-center space-x-2"
              >
                <Badge className="bg-gradient-to-r from-[#50207A] to-[#838CE5] text-white px-4 py-2 text-sm">
                  <Zap className="w-4 h-4 mr-2" />
                  Adaptive Learning Platform
                </Badge>
              </motion.div>

              <motion.h1 
                variants={itemVariants}
                className="text-5xl lg:text-7xl font-bold leading-tight"
              >
                <span className="bg-gradient-to-r from-[#50207A] via-[#838CE5] to-[#50207A] bg-clip-text text-transparent">
                  Master Skills
                </span>
                <br />
                <span className="text-gray-900">That Matter</span>
              </motion.h1>

              <motion.p 
                variants={itemVariants}
                className="text-xl text-gray-600 leading-relaxed max-w-2xl"
              >
                Experience personalized learning with our adaptive assessment system. 
                Get courses that evolve with your progress and accelerate your career growth.
              </motion.p>

              <motion.div 
                variants={itemVariants}
                className="flex flex-col sm:flex-row gap-4"
              >
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button 
                    asChild
                    size="lg"
                    className="bg-gradient-to-r from-[#50207A] to-[#838CE5] hover:from-[#50207A]/90 hover:to-[#838CE5]/90 text-white px-8 py-4 text-lg shadow-xl hover:shadow-2xl transition-all duration-300"
                  >
                    <Link to="/courses">
                      Start Learning
                      <ArrowRight className="ml-2 w-5 h-5" />
                    </Link>
                  </Button>
                </motion.div>
                
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button 
                    variant="outline" 
                    size="lg"
                    className="border-[#50207A] text-[#50207A] hover:bg-[#50207A] hover:text-white px-8 py-4 text-lg transition-all duration-300"
                  >
                    <Play className="mr-2 w-5 h-5" />
                    Watch Demo
                  </Button>
                </motion.div>
              </motion.div>

              <motion.div 
                variants={itemVariants}
                className="flex items-center space-x-8 pt-4"
              >
                <div className="flex items-center space-x-2">
                  <div className="flex -space-x-2">
                    {[1,2,3,4].map((i) => (
                      <div key={i} className="w-10 h-10 rounded-full bg-gradient-to-br from-[#D6B9FC] to-[#838CE5] border-2 border-white" />
                    ))}
                  </div>
                  <span className="text-gray-600 font-medium">12,000+ learners</span>
                </div>
                <div className="flex items-center space-x-1">
                  {[1,2,3,4,5].map((i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                  <span className="text-gray-600 font-medium ml-2">4.9/5</span>
                </div>
              </motion.div>
            </motion.div>

            <motion.div 
              variants={itemVariants}
              className="relative lg:ml-8"
            >
              <motion.div
                animate={{ 
                  y: [0, -10, 0],
                  rotate: [0, 1, 0]
                }}
                transition={{ 
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="relative z-10"
              >
                <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl p-8 border border-purple-100">
                  <div className="space-y-6">
                    <div className="flex items-center justify-between">
                      <h3 className="text-xl font-bold text-gray-900">Course Progress</h3>
                      <Badge className="bg-green-100 text-green-800">85% Complete</Badge>
                    </div>
                    
                    <div className="space-y-4">
                      {courses.slice(0, 3).map((course, index) => (
                        <motion.div
                          key={course.id}
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.2 }}
                          className="flex items-center space-x-4 p-3 rounded-lg bg-gradient-to-r from-purple-50 to-indigo-50"
                        >
                          <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[#50207A] to-[#838CE5] flex items-center justify-center">
                            <BookOpen className="w-6 h-6 text-white" />
                          </div>
                          <div className="flex-1">
                            <p className="font-medium text-gray-900 truncate">{course.title}</p>
                            <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                              <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: `${course.progress}%` }}
                                transition={{ duration: 1, delay: index * 0.3 }}
                                className="bg-gradient-to-r from-[#50207A] to-[#838CE5] h-2 rounded-full"
                              />
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Floating elements */}
              <motion.div
                animate={{ 
                  y: [0, -15, 0],
                  x: [0, 5, 0]
                }}
                transition={{ 
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="absolute -top-8 -left-8 w-24 h-24 bg-gradient-to-br from-[#D6B9FC] to-[#838CE5] rounded-2xl flex items-center justify-center shadow-xl"
              >
                <Award className="w-12 h-12 text-white" />
              </motion.div>

              <motion.div
                animate={{ 
                  y: [0, 10, 0],
                  rotate: [0, -2, 0]
                }}
                transition={{ 
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="absolute -bottom-6 -right-6 w-20 h-20 bg-gradient-to-br from-[#50207A] to-[#D6B9FC] rounded-xl flex items-center justify-center shadow-xl"
              >
                <Target className="w-10 h-10 text-white" />
              </motion.div>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Features Section */}
      <motion.section 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={containerVariants}
        className="py-20 bg-white"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div variants={itemVariants} className="text-center space-y-4 mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900">
              Why Choose <span className="bg-gradient-to-r from-[#50207A] to-[#838CE5] bg-clip-text text-transparent">Hexon?</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our adaptive learning platform uses AI to personalize your education journey
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {categories.map((category, index) => {
              const iconMap = {
                Code: BookOpen,
                TrendingUp: TrendingUp,
                Briefcase: Users,
                Database: Target
              };
              const Icon = iconMap[category.icon] || BookOpen;
              
              return (
                <motion.div
                  key={category.id}
                  variants={itemVariants}
                  whileHover={{ 
                    scale: 1.05,
                    y: -10,
                    transition: { duration: 0.3 }
                  }}
                  className="group"
                >
                  <Card className="h-full bg-gradient-to-br from-white to-purple-50 border-purple-100 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden relative">
                    <div className="absolute inset-0 bg-gradient-to-br from-[#50207A]/5 to-[#838CE5]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <CardContent className="p-8 text-center space-y-4 relative z-10">
                      <motion.div
                        whileHover={{ rotate: 360 }}
                        transition={{ duration: 0.6 }}
                        className="w-16 h-16 mx-auto bg-gradient-to-br from-[#50207A] to-[#838CE5] rounded-2xl flex items-center justify-center shadow-lg"
                      >
                        <Icon className="w-8 h-8 text-white" />
                      </motion.div>
                      
                      <h3 className="text-xl font-bold text-gray-900">{category.name}</h3>
                      <p className="text-gray-600">
                        {category.count}+ courses available with hands-on projects and real-world applications
                      </p>
                      
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: "100%" }}
                        transition={{ duration: 1, delay: index * 0.2 }}
                        className="h-1 bg-gradient-to-r from-[#50207A] to-[#838CE5] rounded-full"
                      />
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </motion.section>

      {/* Testimonials Section */}
      <motion.section 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={containerVariants}
        className="py-20 bg-gradient-to-br from-purple-50 to-indigo-50"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div variants={itemVariants} className="text-center space-y-4 mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900">
              What Our <span className="bg-gradient-to-r from-[#50207A] to-[#838CE5] bg-clip-text text-transparent">Learners Say</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Join thousands of successful learners who've transformed their careers
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.id}
                variants={itemVariants}
                whileHover={{ 
                  scale: 1.03,
                  rotate: index % 2 === 0 ? 1 : -1,
                  transition: { duration: 0.3 }
                }}
                className="group"
              >
                <Card className="h-full bg-white/80 backdrop-blur-xl border-purple-200 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden">
                  <CardContent className="p-8 space-y-6">
                    <div className="flex items-center space-x-1">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, scale: 0 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: i * 0.1 }}
                        >
                          <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                        </motion.div>
                      ))}
                    </div>
                    
                    <p className="text-gray-700 leading-relaxed italic">
                      "{testimonial.content}"
                    </p>
                    
                    <div className="flex items-center space-x-4">
                      <motion.img
                        whileHover={{ scale: 1.1 }}
                        src={testimonial.avatar}
                        alt={testimonial.name}
                        className="w-12 h-12 rounded-full object-cover ring-2 ring-[#D6B9FC]"
                      />
                      <div>
                        <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                        <p className="text-sm text-gray-600">{testimonial.role} at {testimonial.company}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* CTA Section */}
      <motion.section 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={containerVariants}
        className="py-20 bg-gradient-to-br from-[#50207A] to-[#838CE5] relative overflow-hidden"
      >
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-0 left-0 w-32 h-32 bg-white/10 rounded-full"></div>
          <div className="absolute top-1/4 right-1/4 w-24 h-24 bg-white/5 rounded-full"></div>
          <div className="absolute bottom-1/4 left-1/3 w-20 h-20 bg-white/10 rounded-full"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div variants={itemVariants} className="space-y-8">
            <h2 className="text-4xl lg:text-6xl font-bold text-white">
              Ready to Start Your
              <br />
              <span className="text-[#D6B9FC]">Learning Journey?</span>
            </h2>
            
            <p className="text-xl text-purple-100 max-w-3xl mx-auto">
              Join thousands of learners who are already advancing their careers with our adaptive learning platform
            </p>
            
            <motion.div 
              whileHover={{ scale: 1.05 }} 
              whileTap={{ scale: 0.95 }}
              className="inline-block"
            >
              <Button 
                asChild
                size="lg"
                className="bg-white text-[#50207A] hover:bg-gray-100 px-12 py-6 text-xl font-semibold shadow-xl hover:shadow-2xl transition-all duration-300"
              >
                <Link to="/courses">
                  Explore Courses
                  <ArrowRight className="ml-3 w-6 h-6" />
                </Link>
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </motion.section>
    </div>
  );
};

export default HomePage;