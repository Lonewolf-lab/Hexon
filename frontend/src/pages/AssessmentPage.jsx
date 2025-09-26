import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft,
  ArrowRight,
  Check,
  X,
  Clock,
  Target,
  Award,
  Brain,
  TrendingUp,
  RotateCcw
} from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Progress } from '../components/ui/progress';
import { Badge } from '../components/ui/badge';
import { courses, assessmentQuestions } from '../mock/mockData';

const AssessmentPage = () => {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const course = courses.find(c => c.id === parseInt(courseId));
  
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showResults, setShowResults] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState(1800); // 30 minutes
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [assessmentStarted, setAssessmentStarted] = useState(false);

  // Filter questions for this course
  const questions = assessmentQuestions.filter(q => q.courseId === parseInt(courseId));

  // Timer effect
  useEffect(() => {
    if (assessmentStarted && timeRemaining > 0 && !showResults) {
      const timer = setInterval(() => {
        setTimeRemaining(prev => prev - 1);
      }, 1000);
      return () => clearInterval(timer);
    } else if (timeRemaining === 0) {
      handleFinishAssessment();
    }
  }, [assessmentStarted, timeRemaining, showResults]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleAnswerSelect = (answerIndex) => {
    setSelectedAnswer(answerIndex);
  };

  const handleNextQuestion = () => {
    if (selectedAnswer !== null) {
      setAnswers(prev => ({
        ...prev,
        [currentQuestion]: selectedAnswer
      }));
      
      setShowFeedback(true);
      
      setTimeout(() => {
        if (currentQuestion < questions.length - 1) {
          setCurrentQuestion(prev => prev + 1);
          setSelectedAnswer(null);
          setShowFeedback(false);
        } else {
          handleFinishAssessment();
        }
      }, 2000);
    }
  };

  const handlePreviousQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(prev => prev - 1);
      setSelectedAnswer(answers[currentQuestion - 1] || null);
      setShowFeedback(false);
    }
  };

  const handleFinishAssessment = () => {
    setShowResults(true);
  };

  const calculateResults = () => {
    const totalQuestions = questions.length;
    const correctAnswers = Object.entries(answers).reduce((count, [questionIndex, answer]) => {
      const question = questions[questionIndex];
      return question && answer === question.correctAnswer ? count + 1 : count;
    }, 0);
    
    const score = Math.round((correctAnswers / totalQuestions) * 100);
    const difficulty = score >= 80 ? 'Advanced' : score >= 60 ? 'Intermediate' : 'Beginner';
    
    return { correctAnswers, totalQuestions, score, difficulty };
  };

  const restartAssessment = () => {
    setCurrentQuestion(0);
    setAnswers({});
    setShowResults(false);
    setTimeRemaining(1800);
    setSelectedAnswer(null);
    setShowFeedback(false);
    setAssessmentStarted(false);
  };

  if (!course) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Course Not Found</h1>
          <Button onClick={() => navigate('/courses')}>Back to Courses</Button>
        </div>
      </div>
    );
  }

  const results = showResults ? calculateResults() : null;

  return (
    <div className="min-h-screen pt-20 pb-12 bg-gradient-to-br from-indigo-50 via-white to-purple-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {!assessmentStarted ? (
          // Assessment Introduction
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center space-y-8"
          >
            <div className="space-y-4">
              <Badge className="bg-[#50207A] text-white px-6 py-2 text-lg">
                Adaptive Assessment
              </Badge>
              <h1 className="text-4xl lg:text-5xl font-bold text-gray-900">
                {course.title} <span className="bg-gradient-to-r from-[#50207A] to-[#838CE5] bg-clip-text text-transparent">Assessment</span>
              </h1>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                This adaptive assessment will adjust to your skill level and help determine your optimal learning path.
              </p>
            </div>

            <Card className="bg-white/80 backdrop-blur-xl border-purple-100 shadow-lg max-w-2xl mx-auto">
              <CardContent className="p-8 space-y-6">
                <h3 className="text-2xl font-bold text-gray-900 text-center">Assessment Details</h3>
                
                <div className="grid grid-cols-2 gap-6">
                  <div className="text-center space-y-2">
                    <div className="w-12 h-12 bg-gradient-to-r from-[#50207A] to-[#838CE5] rounded-xl flex items-center justify-center mx-auto">
                      <Clock className="w-6 h-6 text-white" />
                    </div>
                    <p className="text-sm text-gray-600">Duration</p>
                    <p className="text-lg font-bold text-gray-900">30 minutes</p>
                  </div>
                  
                  <div className="text-center space-y-2">
                    <div className="w-12 h-12 bg-gradient-to-r from-[#50207A] to-[#838CE5] rounded-xl flex items-center justify-center mx-auto">
                      <Target className="w-6 h-6 text-white" />
                    </div>
                    <p className="text-sm text-gray-600">Questions</p>
                    <p className="text-lg font-bold text-gray-900">{questions.length} Questions</p>
                  </div>
                </div>

                <div className="space-y-3 text-left">
                  <h4 className="font-semibold text-gray-900">Instructions:</h4>
                  <ul className="space-y-2 text-gray-600">
                    <li className="flex items-start space-x-2">
                      <Check className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                      <span>Answer all questions to the best of your ability</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <Check className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                      <span>The assessment adapts based on your responses</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <Check className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                      <span>You can review previous questions</span>
                    </li>
                  </ul>
                </div>

                <Button 
                  onClick={() => setAssessmentStarted(true)}
                  className="w-full bg-gradient-to-r from-[#50207A] to-[#838CE5] hover:from-[#50207A]/90 hover:to-[#838CE5]/90 text-white py-3 text-lg font-semibold"
                >
                  Start Assessment
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        ) : showResults ? (
          // Results Screen
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="space-y-8"
          >
            <div className="text-center space-y-4">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring" }}
                className="w-24 h-24 bg-gradient-to-r from-green-500 to-green-600 rounded-full flex items-center justify-center mx-auto"
              >
                <Award className="w-12 h-12 text-white" />
              </motion.div>
              
              <h1 className="text-4xl font-bold text-gray-900">Assessment Complete!</h1>
              <p className="text-xl text-gray-600">Here are your results and personalized recommendations</p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {/* Score Card */}
              <Card className="bg-gradient-to-br from-[#50207A] to-[#838CE5] text-white border-none">
                <CardContent className="p-8 text-center space-y-4">
                  <h3 className="text-2xl font-bold">Your Score</h3>
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.5, type: "spring" }}
                    className="text-6xl font-bold"
                  >
                    {results.score}%
                  </motion.div>
                  <p className="text-purple-100">
                    {results.correctAnswers} out of {results.totalQuestions} correct
                  </p>
                  <Badge className="bg-white/20 text-white border-white/30 px-4 py-2">
                    {results.difficulty} Level
                  </Badge>
                </CardContent>
              </Card>

              {/* Performance Breakdown */}
              <Card className="bg-white/80 backdrop-blur-xl border-purple-100 shadow-lg">
                <CardContent className="p-8 space-y-6">
                  <h3 className="text-2xl font-bold text-gray-900">Performance Analysis</h3>
                  
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-700">Accuracy</span>
                      <span className="font-bold text-[#50207A]">{results.score}%</span>
                    </div>
                    <Progress value={results.score} className="h-3" />
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center space-x-3">
                      <Brain className="w-5 h-5 text-[#50207A]" />
                      <span className="text-gray-700">Recommended Difficulty: <strong>{results.difficulty}</strong></span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <TrendingUp className="w-5 h-5 text-green-500" />
                      <span className="text-gray-700">
                        {results.score >= 80 ? 'Excellent performance!' : 
                         results.score >= 60 ? 'Good understanding shown' : 
                         'Room for improvement identified'}
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Recommendations */}
            <Card className="bg-white/80 backdrop-blur-xl border-purple-100 shadow-lg">
              <CardContent className="p-8 space-y-6">
                <h3 className="text-2xl font-bold text-gray-900">Personalized Recommendations</h3>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <h4 className="text-lg font-semibold text-gray-900">Next Steps:</h4>
                    <ul className="space-y-2 text-gray-600">
                      {results.score >= 80 ? (
                        <>
                          <li>• Consider advanced course modules</li>
                          <li>• Explore related advanced topics</li>
                          <li>• Take on practical projects</li>
                        </>
                      ) : results.score >= 60 ? (
                        <>
                          <li>• Review intermediate concepts</li>
                          <li>• Practice with additional exercises</li>
                          <li>• Focus on weaker areas</li>
                        </>
                      ) : (
                        <>
                          <li>• Start with foundational lessons</li>
                          <li>• Take time with basic concepts</li>
                          <li>• Use additional resources</li>
                        </>
                      )}
                    </ul>
                  </div>
                  
                  <div className="space-y-3">
                    <h4 className="text-lg font-semibold text-gray-900">Study Plan:</h4>
                    <ul className="space-y-2 text-gray-600">
                      <li>• Estimated completion: {results.score >= 80 ? '2-3 weeks' : results.score >= 60 ? '4-5 weeks' : '6-8 weeks'}</li>
                      <li>• Recommended pace: {results.score >= 80 ? '3-4 hours/week' : results.score >= 60 ? '4-5 hours/week' : '5-6 hours/week'}</li>
                      <li>• Focus areas identified</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                onClick={() => navigate(`/course/${courseId}`)}
                className="bg-gradient-to-r from-[#50207A] to-[#838CE5] hover:from-[#50207A]/90 hover:to-[#838CE5]/90 text-white px-8 py-3"
              >
                Continue to Course
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              
              <Button 
                onClick={restartAssessment}
                variant="outline"
                className="border-[#50207A] text-[#50207A] hover:bg-[#50207A] hover:text-white px-8 py-3"
              >
                <RotateCcw className="mr-2 w-5 h-5" />
                Retake Assessment
              </Button>
            </div>
          </motion.div>
        ) : (
          // Assessment Questions
          <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
              <Button
                variant="ghost"
                onClick={() => navigate(`/course/${courseId}`)}
                className="text-gray-600 hover:text-[#50207A]"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Course
              </Button>
              
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2 text-gray-600">
                  <Clock className="w-5 h-5" />
                  <span className="font-mono text-lg">{formatTime(timeRemaining)}</span>
                </div>
                <Badge variant="outline" className="border-[#50207A] text-[#50207A]">
                  Question {currentQuestion + 1} of {questions.length}
                </Badge>
              </div>
            </div>

            {/* Progress */}
            <div className="space-y-2">
              <div className="flex justify-between text-sm text-gray-600">
                <span>Progress</span>
                <span>{Math.round(((currentQuestion + 1) / questions.length) * 100)}%</span>
              </div>
              <Progress value={((currentQuestion + 1) / questions.length) * 100} className="h-2" />
            </div>

            {/* Question Card */}
            <AnimatePresence mode="wait">
              <motion.div
                key={currentQuestion}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.3 }}
              >
                <Card className="bg-white/80 backdrop-blur-xl border-purple-100 shadow-lg">
                  <CardContent className="p-8 space-y-6">
                    <div className="space-y-4">
                      <Badge className="bg-[#D6B9FC]/20 text-[#50207A] border-[#D6B9FC]">
                        {questions[currentQuestion]?.difficulty || 'Medium'} Level
                      </Badge>
                      
                      <h2 className="text-2xl font-bold text-gray-900 leading-relaxed">
                        {questions[currentQuestion]?.question}
                      </h2>
                    </div>

                    <div className="space-y-3">
                      {questions[currentQuestion]?.options.map((option, index) => (
                        <motion.button
                          key={index}
                          onClick={() => handleAnswerSelect(index)}
                          disabled={showFeedback}
                          whileHover={!showFeedback ? { scale: 1.02 } : {}}
                          whileTap={!showFeedback ? { scale: 0.98 } : {}}
                          className={`w-full p-4 text-left rounded-lg border-2 transition-all duration-300 ${
                            showFeedback
                              ? index === questions[currentQuestion]?.correctAnswer
                                ? 'border-green-500 bg-green-50 text-green-800'
                                : index === selectedAnswer && index !== questions[currentQuestion]?.correctAnswer
                                  ? 'border-red-500 bg-red-50 text-red-800'
                                  : 'border-gray-200 bg-gray-50 text-gray-500'
                              : selectedAnswer === index
                                ? 'border-[#50207A] bg-[#50207A]/10 text-[#50207A]'
                                : 'border-gray-200 hover:border-[#50207A]/50 hover:bg-[#50207A]/5'
                          }`}
                        >
                          <div className="flex items-center space-x-3">
                            <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                              showFeedback
                                ? index === questions[currentQuestion]?.correctAnswer
                                  ? 'border-green-500 bg-green-500'
                                  : index === selectedAnswer && index !== questions[currentQuestion]?.correctAnswer
                                    ? 'border-red-500 bg-red-500'
                                    : 'border-gray-300'
                                : selectedAnswer === index
                                  ? 'border-[#50207A] bg-[#50207A]'
                                  : 'border-gray-300'
                            }`}>
                              {showFeedback && index === questions[currentQuestion]?.correctAnswer && (
                                <Check className="w-4 h-4 text-white" />
                              )}
                              {showFeedback && index === selectedAnswer && index !== questions[currentQuestion]?.correctAnswer && (
                                <X className="w-4 h-4 text-white" />
                              )}
                              {!showFeedback && selectedAnswer === index && (
                                <div className="w-2 h-2 bg-white rounded-full" />
                              )}
                            </div>
                            <span className="font-medium">{option}</span>
                          </div>
                        </motion.button>
                      ))}
                    </div>

                    {showFeedback && (
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="p-4 bg-blue-50 rounded-lg border-l-4 border-blue-500"
                      >
                        <p className="text-blue-800">
                          <strong>Explanation:</strong> {questions[currentQuestion]?.explanation}
                        </p>
                      </motion.div>
                    )}
                  </CardContent>
                </Card>
              </motion.div>
            </AnimatePresence>

            {/* Navigation */}
            <div className="flex justify-between">
              <Button
                onClick={handlePreviousQuestion}
                disabled={currentQuestion === 0}
                variant="outline"
                className="border-gray-300 text-gray-600 hover:bg-gray-50"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Previous
              </Button>

              <Button
                onClick={handleNextQuestion}
                disabled={selectedAnswer === null || showFeedback}
                className="bg-gradient-to-r from-[#50207A] to-[#838CE5] hover:from-[#50207A]/90 hover:to-[#838CE5]/90 text-white"
              >
                {currentQuestion === questions.length - 1 ? 'Finish Assessment' : 'Next Question'}
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AssessmentPage;