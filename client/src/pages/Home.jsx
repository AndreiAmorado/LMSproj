import React from 'react';
import { BookOpen, Users, Award, Play, ArrowRight, Star, Clock, CheckCircle } from 'lucide-react';

const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#B8B8F3] via-[#D7B8F3] to-[#F397D6]">      

      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left">
              <h1 className="text-4xl md:text-6xl font-bold text-[#232E21] mb-6 leading-tight">
                Transform Your
                <span className="block bg-gradient-to-r from-[#232E21] to-[#232E21]/80 bg-clip-text text-transparent">
                  Learning Journey
                </span>
              </h1>
              <p className="text-lg text-[#232E21]/80 mb-8 max-w-xl">
                Discover thousands of courses, connect with expert instructors, and unlock your potential with our innovative learning management system.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <button className="bg-[#232E21] text-white px-8 py-4 rounded-xl hover:bg-[#232E21]/90 transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2 shadow-lg">
                  <Play className="h-5 w-5" />
                  Start Learning
                </button>
                <button className="border-2 border-[#232E21] text-[#232E21] px-8 py-4 rounded-xl hover:bg-[#232E21] hover:text-white transition-all duration-300 flex items-center justify-center gap-2">
                  Explore Courses
                  <ArrowRight className="h-5 w-5" />
                </button>
              </div>
            </div>
            
            <div className="relative">
              <div className="bg-white/20 backdrop-blur-lg rounded-3xl p-8 shadow-2xl border border-white/30">
                <div className="grid grid-cols-2 gap-6">
                  <div className="bg-white/30 rounded-2xl p-6 text-center">
                    <Users className="h-12 w-12 text-[#232E21] mx-auto mb-4" />
                    <h3 className="text-2xl font-bold text-[#232E21]">50K+</h3>
                    <p className="text-[#232E21]/70">Active Students</p>
                  </div>
                  <div className="bg-white/30 rounded-2xl p-6 text-center">
                    <BookOpen className="h-12 w-12 text-[#232E21] mx-auto mb-4" />
                    <h3 className="text-2xl font-bold text-[#232E21]">1,200+</h3>
                    <p className="text-[#232E21]/70">Courses</p>
                  </div>
                  <div className="bg-white/30 rounded-2xl p-6 text-center">
                    <Award className="h-12 w-12 text-[#232E21] mx-auto mb-4" />
                    <h3 className="text-2xl font-bold text-[#232E21]">98%</h3>
                    <p className="text-[#232E21]/70">Success Rate</p>
                  </div>
                  <div className="bg-white/30 rounded-2xl p-6 text-center">
                    <Star className="h-12 w-12 text-[#232E21] mx-auto mb-4" />
                    <h3 className="text-2xl font-bold text-[#232E21]">4.9/5</h3>
                    <p className="text-[#232E21]/70">Rating</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white/10 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#232E21] mb-4">
              Why Choose EduFlow?
            </h2>
            <p className="text-lg text-[#232E21]/80 max-w-3xl mx-auto">
              Experience the future of online learning with our cutting-edge platform designed for modern learners.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: BookOpen,
                title: "Expert-Led Courses",
                description: "Learn from industry professionals and subject matter experts with years of real-world experience."
              },
              {
                icon: Clock,
                title: "Flexible Learning",
                description: "Study at your own pace with 24/7 access to course materials and lifetime access to purchased content."
              },
              {
                icon: CheckCircle,
                title: "Certified Programs",
                description: "Earn recognized certificates upon completion to boost your career and professional credentials."
              },
              {
                icon: Users,
                title: "Community Support",
                description: "Connect with fellow learners, participate in discussions, and get help when you need it."
              },
              {
                icon: Play,
                title: "Interactive Content",
                description: "Engage with multimedia lessons, quizzes, and hands-on projects for better learning outcomes."
              },
              {
                icon: Award,
                title: "Achievement Tracking",
                description: "Monitor your progress, earn badges, and celebrate milestones as you advance through courses."
              }
            ].map((feature, index) => (
              <div key={index} className="bg-white/20 backdrop-blur-lg rounded-2xl p-8 border border-white/30 hover:bg-white/30 transition-all duration-300 transform hover:scale-105">
                <feature.icon className="h-12 w-12 text-[#232E21] mb-6" />
                <h3 className="text-xl font-semibold text-[#232E21] mb-4">{feature.title}</h3>
                <p className="text-[#232E21]/80">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <div className="bg-[#232E21] rounded-3xl p-12 shadow-2xl">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Ready to Start Your Learning Journey?
            </h2>
            <p className="text-xl text-gray-300 mb-8">
              Join thousands of learners who have transformed their careers with EduFlow.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-gradient-to-r from-[#F397D6] to-[#D7B8F3] text-white px-8 py-4 rounded-xl hover:shadow-lg transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2">
                Get Started Free
                <ArrowRight className="h-5 w-5" />
              </button>
              <button className="border-2 border-white text-white px-8 py-4 rounded-xl hover:bg-white hover:text-[#232E21] transition-all duration-300">
                View Pricing
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#232E21] text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <BookOpen className="h-8 w-8 text-[#F397D6]" />
                <span className="text-xl font-bold">EduFlow</span>
              </div>
              <p className="text-gray-400">
                Empowering learners worldwide with innovative education technology.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Courses</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-[#F397D6] transition-colors">Web Development</a></li>
                <li><a href="#" className="hover:text-[#F397D6] transition-colors">Data Science</a></li>
                <li><a href="#" className="hover:text-[#F397D6] transition-colors">Design</a></li>
                <li><a href="#" className="hover:text-[#F397D6] transition-colors">Business</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Company</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-[#F397D6] transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-[#F397D6] transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-[#F397D6] transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-[#F397D6] transition-colors">Contact</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Support</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-[#F397D6] transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-[#F397D6] transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-[#F397D6] transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-[#F397D6] transition-colors">FAQ</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2025 EduFlow. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;