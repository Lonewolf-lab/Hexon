import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useParams, Link } from 'react-router-dom';
import { 
  Play, 
  Star, 
  Clock, 
  Users, 
  BookOpen, 
  Award, 
  Check,
  ArrowRight,
  Download,
  Share2,
  Heart,
  ChevronDown,
  ChevronRight,
  User
} from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Progress } from '../components/ui/progress';
import { 
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '../components/ui/accordion';
import { courses } from '../mock/mockData';

const CourseDetailPage = () => {
  const { id } = useParams();
  const course = courses.find(c => c.id === parseInt(id));
  const [activeTab, setActiveTab] = useState('overview');
  const [enrollmentComplete, setEnrollmentComplete] = useState(false);

  if (!course) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Course Not Found</h1>
          <Link to="/courses" className="text-[#50207A] hover:underline">
            Back to Courses
          </Link>
        </div>
      </div>
    );
  }

  const handleEnrollment = () => {
    setEnrollmentComplete(true);
    // Mock enrollment logic
    setTimeout(() => setEnrollmentComplete(false), 3000);
  };

  const tabs = [
    { id: 'overview', name: 'Overview' },
    { id: 'curriculum', name: 'Curriculum' },
    { id: 'instructor', name: 'Instructor' },
    { id: 'reviews', name: 'Reviews' }
  ];

  return (
    <div className="min-h-screen pt-20 pb-12">
      {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="relative bg-gradient-to-br from-[#50207A] to-[#838CE5] text-white py-16 overflow-hidden"
      >
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-0 left-0 w-32 h-32 bg-white/10 rounded-full"></div>
          <div className="absolute top-1/4 right-1/4 w-24 h-24 bg-white/5 rounded-full"></div>
          <div className="absolute bottom-1/4 left-1/3 w-20 h-20 bg-white/10 rounded-full"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="space-y-6"
            >
              <Badge className="bg-white/20 text-white border-white/30 px-4 py-2">
                {course.category}
              </Badge>
              
              <h1 className="text-4xl lg:text-5xl font-bold leading-tight">
                {course.title}
              </h1>
              
              <p className="text-xl text-purple-100 leading-relaxed">
                {course.description}
              </p>

              <div className="flex flex-wrap items-center gap-6 text-purple-100">
                <div className="flex items-center space-x-2">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star 
                        key={i} 
                        className={`w-5 h-5 ${
                          i < Math.floor(course.rating) 
                            ? 'fill-yellow-400 text-yellow-400' 
                            : 'text-purple-300'
                        }`} 
                      />
                    ))}
                  </div>
                  <span className="font-medium">{course.rating}</span>
                </div>
                
                <div className="flex items-center space-x-2">
                  <Users className="w-5 h-5" />
                  <span>{course.students.toLocaleString()} students</span>
                </div>
                
                <div className="flex items-center space-x-2">
                  <Clock className="w-5 h-5" />
                  <span>{course.duration}</span>
                </div>
                
                <div className="flex items-center space-x-2">
                  <BookOpen className="w-5 h-5" />
                  <span>{course.lessons} lessons</span>
                </div>
              </div>

              <div className="flex items-center space-x-2 text-2xl font-bold">
                <span>${course.price}</span>
                <Badge variant="secondary" className="bg-green-500/20 text-green-200">
                  Best Value
                </Badge>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              className="relative"
            >
              <Card className="bg-white/10 backdrop-blur-xl border-white/20 overflow-hidden">
                <div className="relative">
                  <img
                    src={course.thumbnail}
                    alt={course.title}
                    className="w-full h-64 object-cover"
                  />
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    className="absolute inset-0 flex items-center justify-center cursor-pointer group"
                  >
                    <div className="w-20 h-20 bg-white/90 rounded-full flex items-center justify-center shadow-2xl group-hover:bg-white transition-colors">
                      <Play className="w-8 h-8 text-[#50207A] ml-1" />
                    </div>
                  </motion.div>
                </div>
                
                <CardContent className="p-6 space-y-4">
                  {course.enrolled ? (
                    <div className="space-y-4">
                      <div className="flex items-center justify-between text-white">
                        <span>Your Progress</span>
                        <span className="font-bold">{course.progress}%</span>
                      </div>
                      <Progress value={course.progress} className="bg-white/20" />
                      <Button 
                        asChild
                        className="w-full bg-white text-[#50207A] hover:bg-gray-100"
                      >
                        <Link to={`/assessment/${course.id}`}>
                          Continue Learning
                          <ArrowRight className="ml-2 w-4 h-4" />
                        </Link>
                      </Button>
                    </div>
                  ) : (
                    <AnimatePresence mode="wait">
                      {!enrollmentComplete ? (
                        <motion.div
                          key="enroll-button"
                          initial={{ opacity: 1 }}
                          exit={{ opacity: 0, scale: 0.8 }}
                        >
                          <Button 
                            onClick={handleEnrollment}
                            className="w-full bg-white text-[#50207A] hover:bg-gray-100 text-lg font-semibold py-3"
                          >
                            Enroll Now
                          </Button>
                        </motion.div>
                      ) : (
                        <motion.div
                          key="success"
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          className="text-center space-y-3"
                        >
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ type: "spring", delay: 0.2 }}
                            className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto"
                          >
                            <Check className="w-8 h-8 text-white" />
                          </motion.div>
                          <p className="text-white font-semibold">Enrollment Successful!</p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  )}
                  
                  <div className="flex space-x-3">
                    <Button variant="ghost" size="sm" className="flex-1 text-white hover:bg-white/20">
                      <Share2 className="w-4 h-4 mr-2" />
                      Share
                    </Button>
                    <Button variant="ghost" size="sm" className="flex-1 text-white hover:bg-white/20">
                      <Heart className="w-4 h-4 mr-2" />
                      Save
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Content Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Tabs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="border-b border-gray-200"
            >
              <div className="flex space-x-8">
                {tabs.map((tab) => (
                  <motion.button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`py-4 px-2 border-b-2 font-medium text-sm transition-colors relative ${
                      activeTab === tab.id
                        ? 'border-[#50207A] text-[#50207A]'
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    }`}
                    whileHover={{ y: -2 }}
                  >
                    {tab.name}
                    {activeTab === tab.id && (
                      <motion.div
                        layoutId="activeTab"
                        className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#50207A]"
                      />
                    )}
                  </motion.button>
                ))}
              </div>
            </motion.div>

            {/* Tab Content */}
            <AnimatePresence mode="wait">
              {activeTab === 'overview' && (
                <motion.div
                  key="overview"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-8"
                >
                  <div>
                    <h2 className="text-3xl font-bold text-gray-900 mb-4">Course Overview</h2>
                    <p className="text-gray-700 leading-relaxed text-lg">
                      {course.description} This comprehensive course will take you from beginner to advanced level 
                      with hands-on projects and real-world applications.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-4">Skills You'll Learn</h3>
                    <div className="grid md:grid-cols-2 gap-4">
                      {course.skills.map((skill, index) => (
                        <motion.div
                          key={skill}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.1 }}
                          className="flex items-center space-x-3 p-3 bg-gradient-to-r from-[#D6B9FC]/20 to-[#838CE5]/20 rounded-lg"
                        >
                          <Check className="w-5 h-5 text-[#50207A]" />
                          <span className="font-medium text-gray-900">{skill}</span>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === 'curriculum' && (
                <motion.div
                  key="curriculum"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <h2 className="text-3xl font-bold text-gray-900">Course Curriculum</h2>
                  
                  <Accordion type="single" collapsible className="space-y-4">
                    {course.lessonList.map((lesson, index) => (
                      <AccordionItem 
                        key={lesson.id} 
                        value={`lesson-${lesson.id}`}
                        className="border border-gray-200 rounded-lg px-6"
                      >
                        <AccordionTrigger className="hover:no-underline">
                          <div className="flex items-center space-x-4 text-left">
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                              lesson.completed 
                                ? 'bg-green-500 text-white' 
                                : 'bg-gray-200 text-gray-600'
                            }`}>
                              {lesson.completed ? <Check className="w-4 h-4" /> : index + 1}
                            </div>
                            <div>
                              <p className="font-semibold text-gray-900">{lesson.title}</p>
                              <p className="text-sm text-gray-500">{lesson.duration}</p>
                            </div>
                          </div>
                        </AccordionTrigger>
                        <AccordionContent className="pt-4 pb-2">
                          <p className="text-gray-600 mb-4">
                            This lesson covers the fundamental concepts and practical applications 
                            of {lesson.title.toLowerCase()}.
                          </p>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-4 text-sm text-gray-500">
                              <div className="flex items-center space-x-1">
                                <Play className="w-4 h-4" />
                                <span>Video</span>
                              </div>
                              <div className="flex items-center space-x-1">
                                <Download className="w-4 h-4" />
                                <span>Resources</span>
                              </div>
                            </div>
                            {course.enrolled && (
                              <Button size="sm" variant="outline">
                                {lesson.completed ? 'Review' : 'Start Lesson'}
                              </Button>
                            )}
                          </div>
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </motion.div>
              )}

              {activeTab === 'instructor' && (
                <motion.div
                  key="instructor"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <h2 className="text-3xl font-bold text-gray-900">Meet Your Instructor</h2>
                  
                  <Card className="p-6">
                    <div className="flex items-start space-x-6">
                      <div className="w-24 h-24 bg-gradient-to-br from-[#50207A] to-[#838CE5] rounded-full flex items-center justify-center">
                        <User className="w-12 h-12 text-white" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-2xl font-bold text-gray-900 mb-2">{course.instructor}</h3>
                        <p className="text-[#50207A] font-semibold mb-4">Senior {course.category} Expert</p>
                        <p className="text-gray-700 leading-relaxed">
                          With over 10 years of experience in {course.category.toLowerCase()}, {course.instructor} 
                          has helped thousands of students master the skills needed to excel in their careers. 
                          Known for making complex topics accessible and engaging.
                        </p>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              )}

              {activeTab === 'reviews' && (
                <motion.div
                  key="reviews"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <h2 className="text-3xl font-bold text-gray-900">Student Reviews</h2>
                  
                  <div className="space-y-6">
                    {[1, 2, 3].map((review) => (
                      <Card key={review} className="p-6">
                        <div className="flex items-start space-x-4">
                          <div className="w-12 h-12 bg-gradient-to-br from-[#D6B9FC] to-[#838CE5] rounded-full flex items-center justify-center">
                            <User className="w-6 h-6 text-white" />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center space-x-2 mb-2">
                              <h4 className="font-semibold text-gray-900">Student {review}</h4>
                              <div className="flex">
                                {[...Array(5)].map((_, i) => (
                                  <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                                ))}
                              </div>
                            </div>
                            <p className="text-gray-700">
                              This course exceeded my expectations! The content is well-structured 
                              and the instructor explains everything clearly. Highly recommended!
                            </p>
                          </div>
                        </div>
                      </Card>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Sidebar */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="space-y-6"
          >
            {/* Course Features */}
            <Card className="p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Course Features</h3>
              <div className="space-y-3">
                {[
                  { icon: Award, text: 'Certificate of completion' },
                  { icon: Clock, text: 'Lifetime access' },
                  { icon: Download, text: 'Downloadable resources' },
                  { icon: Users, text: 'Community support' }
                ].map((feature, index) => {
                  const Icon = feature.icon;
                  return (
                    <div key={index} className="flex items-center space-x-3">
                      <Icon className="w-5 h-5 text-[#50207A]" />
                      <span className="text-gray-700">{feature.text}</span>
                    </div>
                  );
                })}
              </div>
            </Card>

            {/* Related Courses */}
            <Card className="p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Related Courses</h3>
              <div className="space-y-4">
                {courses.filter(c => c.id !== course.id && c.category === course.category).slice(0, 2).map((relatedCourse) => (
                  <Link key={relatedCourse.id} to={`/course/${relatedCourse.id}`} className="block group">
                    <div className="flex space-x-3">
                      <img
                        src={relatedCourse.thumbnail}
                        alt={relatedCourse.title}
                        className="w-16 h-16 object-cover rounded-lg"
                      />
                      <div className="flex-1">
                        <h4 className="font-medium text-gray-900 group-hover:text-[#50207A] text-sm line-clamp-2">
                          {relatedCourse.title}
                        </h4>
                        <p className="text-sm text-gray-500">${relatedCourse.price}</p>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default CourseDetailPage;