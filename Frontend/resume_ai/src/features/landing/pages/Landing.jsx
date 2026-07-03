import React from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Sparkles, Target, Award, ArrowRight, FileText } from "lucide-react";

const featureColors = {
  blue: "bg-blue-500/10 text-blue-400",
  purple: "bg-purple-500/10 text-purple-400",
  indigo: "bg-indigo-500/10 text-indigo-400",
};

const FeatureCard = ({ icon: Icon, title, description, colorKey }) => (
  <div className="p-8 rounded-2xl bg-gray-900/50 border border-gray-800 hover:border-gray-700 transition-all hover:-translate-y-1">
    <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 ${featureColors[colorKey]}`}>
      <Icon className="w-6 h-6" />
    </div>
    <h3 className="text-xl font-semibold text-white mb-3">{title}</h3>
    <p className="text-gray-400 leading-relaxed">{description}</p>
  </div>
);

const Landing = () => {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white flex flex-col font-sans">
      <Navbar />

      <main className="flex-grow flex flex-col">
        {/* Hero Section */}
        <section className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8 flex-grow flex items-center justify-center overflow-hidden">
          {/* Subtle background glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-500/10 rounded-full blur-[120px] pointer-events-none"></div>
          
          <div className="max-w-4xl mx-auto text-center relative z-10">
            <div className="inline-flex items-center px-4 py-2 rounded-full border border-blue-500/20 bg-blue-500/10 text-blue-300 text-sm font-medium mb-8">
              <Sparkles className="w-4 h-4 mr-2" />
              Easy and fast resume builder
            </div>
            
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-8">
              Create a resume that gets you <span className="text-blue-400">hired</span>
            </h1>
            
            <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-10">
              Build a professional resume in minutes. Our smart tools help you write better content, match job descriptions, and prepare for interviews.
            </p>
            
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link
                to="/register"
                className="inline-flex items-center justify-center px-8 py-4 rounded-xl bg-blue-600 text-white font-medium text-lg hover:bg-blue-700 transition-colors"
              >
                Start for free
                <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
              <Link
                to="/login"
                className="inline-flex items-center justify-center px-8 py-4 rounded-xl bg-gray-800 text-white font-medium text-lg hover:bg-gray-700 transition-colors"
              >
                Sign in
              </Link>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-24 px-4 sm:px-6 lg:px-8 bg-black">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Everything you need to succeed</h2>
              <p className="text-gray-400 text-lg">Simple tools to make your job search easier.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <FeatureCard 
                icon={FileText}
                title="Smart Resume Fixes"
                description="Get instant tips to improve your resume. We help you use the right words to catch an employer's eye."
                colorKey="blue"
              />
              <FeatureCard 
                icon={Target}
                title="Match Any Job"
                description="Upload a job description and we will help you match your resume to show you are the perfect fit."
                colorKey="purple"
              />
              <FeatureCard 
                icon={Award}
                title="Practice Interviews"
                description="Practice answering questions tailored to your resume so you feel confident and ready on the big day."
                colorKey="indigo"
              />
            </div>
          </div>
        </section>
        
        {/* Simple Call to Action */}
        <section className="py-20 px-4 text-center">
            <h2 className="text-3xl font-bold text-white mb-6">Ready to get started?</h2>
            <Link
                to="/register"
                className="inline-flex items-center justify-center px-8 py-4 rounded-xl bg-white text-black font-semibold text-lg hover:bg-gray-200 transition-colors"
            >
                Create your resume
            </Link>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Landing;
