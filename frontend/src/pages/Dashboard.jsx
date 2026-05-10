import React from 'react';
import { Flame, Target, TrendingUp, Play } from 'lucide-react';

const Dashboard = () => {
  return (
    <div className="p-6 max-w-7xl mx-auto">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Namaste, User! 🙏</h1>
        <p className="text-gray-600 mt-2">"The only bad workout is the one that didn't happen."</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Streak Tracker */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center space-x-4">
          <div className="bg-orange-100 p-3 rounded-xl">
            <Flame className="text-orange-500 w-8 h-8" />
          </div>
          <div>
            <p className="text-sm text-gray-500 font-medium">Current Streak</p>
            <p className="text-2xl font-bold text-gray-900">5 Days</p>
          </div>
        </div>

        {/* Goal Progress */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center space-x-4">
          <div className="bg-teal-100 p-3 rounded-xl">
            <Target className="text-teal-500 w-8 h-8" />
          </div>
          <div>
            <p className="text-sm text-gray-500 font-medium">Weekly Goal</p>
            <p className="text-2xl font-bold text-gray-900">3/5 Sessions</p>
          </div>
        </div>

        {/* Activity Summary */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center space-x-4">
          <div className="bg-blue-100 p-3 rounded-xl">
            <TrendingUp className="text-blue-500 w-8 h-8" />
          </div>
          <div>
            <p className="text-sm text-gray-500 font-medium">Activity</p>
            <p className="text-2xl font-bold text-gray-900">120 Mins</p>
          </div>
        </div>
      </div>

      {/* Recommended Section */}
      <section className="mt-12">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Recommended for You</h2>
          <button className="text-teal-600 font-semibold hover:underline">View All</button>
        </div>
        
        <div className="bg-gradient-to-r from-teal-500 to-teal-600 rounded-3xl p-8 text-white flex flex-col md:flex-row justify-between items-center shadow-lg">
          <div className="mb-6 md:mb-0">
            <h3 className="text-2xl font-bold mb-2">Morning Yoga Flow</h3>
            <p className="opacity-90 max-w-md">Start your day with energy and focus. A 15-minute gentle flow to wake up your body and mind.</p>
            <div className="flex items-center mt-4 space-x-4">
              <span className="bg-white/20 px-3 py-1 rounded-full text-sm">15 Mins</span>
              <span className="bg-white/20 px-3 py-1 rounded-full text-sm">Beginner</span>
            </div>
          </div>
          <button className="bg-white text-teal-600 px-8 py-3 rounded-2xl font-bold flex items-center space-x-2 hover:bg-gray-100 transition-colors">
            <Play className="w-5 h-5 fill-current" />
            <span>Start Now</span>
          </button>
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
