import React, { useState } from 'react';
import { Search, Filter } from 'lucide-react';

const categories = ["All", "Chest", "Back", "Legs", "Shoulders", "Arms", "Core", "Cardio", "Yoga"];

const Library = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Exercise Library</h1>
        <p className="text-gray-600 mt-2">Find the perfect exercise for your goals.</p>
      </header>

      {/* Search and Filters */}
      <div className="flex flex-col md:flex-row gap-4 mb-8">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input 
            type="text" 
            placeholder="Search exercises..." 
            className="w-full pl-12 pr-4 py-3 rounded-2xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-teal-500 transition-all"
          />
        </div>
        <div className="flex overflow-x-auto gap-2 pb-2 md:pb-0 scrollbar-hide">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-6 py-2 rounded-full font-medium whitespace-nowrap transition-colors ${
                selectedCategory === cat 
                ? 'bg-teal-500 text-white' 
                : 'bg-white text-gray-600 border border-gray-100 hover:border-teal-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {[1, 2, 3, 4, 5, 6, 7, 8].map(i => (
          <div key={i} className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-md transition-shadow group">
            <div className="h-48 bg-gray-100 relative">
              {/* Placeholder image */}
              <div className="absolute inset-0 flex items-center justify-center text-gray-400 font-bold">
                IMG {i}
              </div>
              <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-teal-600 uppercase">
                Beginner
              </div>
            </div>
            <div className="p-5">
              <h3 className="text-lg font-bold text-gray-900 group-hover:text-teal-600 transition-colors">Pushups</h3>
              <p className="text-sm text-gray-500 mt-1">Chest, Shoulders, Triceps</p>
              <div className="flex items-center justify-between mt-4">
                <span className="text-sm font-medium text-gray-400">3 Sets • 12 Reps</span>
                <button className="text-teal-600 font-bold hover:underline">Details</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Library;
