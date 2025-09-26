"use client";

import { useState, useEffect } from "react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLightbulb, faCheckCircle, faPenFancy, faTrashAlt, faCalendarAlt, faClock, faNotesMedical, faMagicWandSparkles, faVideo, faCloud, faCalendar, faAlarmClock, faVideoCamera } from '@fortawesome/free-solid-svg-icons';

type Idea = {
  id: number;
  title: string;
  description?: string;
  tags?: string;
  status?: string;
  createdAt: string;
};

export default function Home() {
  const [ideas, setIdeas] = useState<Idea[]>([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [tags, setTags] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [filter, setFilter] = useState("all");

  async function fetchIdeas() {
    setIsLoading(true);
    try {
      const res = await fetch("/api/ideas");
      const data = await res.json();
      setIdeas(data);
    } catch (error) {
      console.error("Failed to fetch ideas:", error);
    } finally {
      setIsLoading(false);
    }
  }

  async function addIdea() {
    if (!title.trim()) return;
    setIsLoading(true);
    try {
      await fetch("/api/ideas", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, description, tags, status: "Draft" }),
      });
      setTitle("");
      setDescription("");
      setTags("");
      fetchIdeas();
    } catch (error) {
      console.error("Failed to add idea:", error);
      setIsLoading(false);
    }
  }

  async function deleteIdea(id: number) {
    try {
      await fetch(`/api/ideas/${id}`, { method: "DELETE" });
      fetchIdeas();
    } catch (error) {
      console.error("Failed to delete idea:", error);
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && e.ctrlKey) {
      addIdea();
    }
  };

  const getTagsArray = (tags: string) => {
    return tags ? tags.split(',').map(tag => tag.trim()).filter(tag => tag.length > 0) : [];
  };

  const filteredIdeas = ideas.filter(idea => {
    if (filter === "all") return true;
    return idea.status?.toLowerCase() === filter;
  });

  useEffect(() => {
    fetchIdeas();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-purple-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-blue-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse delay-1000"></div>
        <div className="absolute bottom-1/4 left-1/3 w-80 h-80 bg-pink-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse delay-2000"></div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto p-6">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl flex items-center justify-center text-2xl shadow-lg">
              <FontAwesomeIcon icon={faVideoCamera} className="text-white text-2xl" />
            </div>
            <h1 className="text-5xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
              Obvio
            </h1>
          </div>
          <p className="text-xl text-gray-400 font-light">Video Ideas Manager</p>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-gray-800/50 backdrop-blur-xl border border-gray-700/50 rounded-2xl p-6 hover:bg-gray-800/70 transition-all duration-300 hover:scale-105">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center">
                <FontAwesomeIcon icon={faLightbulb} className="text-white text-2xl" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-blue-400">{ideas.length}</h3>
                <p className="text-gray-400">Total Ideas</p>
              </div>
            </div>
          </div>
          
          <div className="bg-gray-800/50 backdrop-blur-xl border border-gray-700/50 rounded-2xl p-6 hover:bg-gray-800/70 transition-all duration-300 hover:scale-105">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-500 rounded-xl flex items-center justify-center">
                <FontAwesomeIcon icon={faCheckCircle} className="text-white text-2xl" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-green-400">{ideas.filter(i => i.status === 'Completed').length}</h3>
                <p className="text-gray-400">Completed</p>
              </div>
            </div>
          </div>
          
          <div className="bg-gray-800/50 backdrop-blur-xl border border-gray-700/50 rounded-2xl p-6 hover:bg-gray-800/70 transition-all duration-300 hover:scale-105">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-yellow-500 to-orange-500 rounded-xl flex items-center justify-center">
                <FontAwesomeIcon icon={faNotesMedical} className="text-white text-2xl" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-yellow-400">{ideas.filter(i => i.status === 'Draft').length}</h3>
                <p className="text-gray-400">Drafts</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Add Idea Form */}
          <div className="lg:col-span-1">
            <div className="bg-gray-800/50 backdrop-blur-xl border border-gray-700/50 rounded-2xl p-6 shadow-2xl sticky top-6">
              <h2 className="text-2xl font-semibold mb-6 text-center bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                <FontAwesomeIcon icon={faMagicWandSparkles} className="text-white text-2xl" /> New Idea
              </h2>
              
              <div className="space-y-4">
                <div className="relative group">
                  <input
                    type="text"
                    placeholder="What's your brilliant idea?"
                    className="w-full bg-gray-700/50 border border-gray-600/50 rounded-xl p-4 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500/50 transition-all duration-300 group-hover:bg-gray-700/70"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    onKeyPress={handleKeyPress}
                  />
                  <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-purple-500/20 to-pink-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                </div>
                
                <div className="relative group">
                  <textarea
                    placeholder="Describe your vision..."
                    className="w-full bg-gray-700/50 border border-gray-600/50 rounded-xl p-4 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500/50 transition-all duration-300 group-hover:bg-gray-700/70 min-h-[100px] resize-none"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    onKeyPress={handleKeyPress}
                  />
                  <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-purple-500/20 to-pink-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                </div>
                
                <div className="relative group">
                  <input
                    type="text"
                    placeholder="Tags (comedy, tutorial, vlog...)"
                    className="w-full bg-gray-700/50 border border-gray-600/50 rounded-xl p-4 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500/50 transition-all duration-300 group-hover:bg-gray-700/70"
                    value={tags}
                    onChange={(e) => setTags(e.target.value)}
                    onKeyPress={handleKeyPress}
                  />
                  <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-purple-500/20 to-pink-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                </div>
                
                <button
                  onClick={addIdea}
                  disabled={isLoading || !title.trim()}
                  className="w-full bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 text-white font-semibold py-4 rounded-xl transition-all duration-300 hover:shadow-2xl hover:shadow-purple-500/25 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 relative overflow-hidden group"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-700 via-pink-700 to-blue-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <span className="relative z-10 flex items-center justify-center gap-2">
                    {isLoading ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                        Adding...
                      </>
                    ) : (
                      <>
                        <FontAwesomeIcon icon={faMagicWandSparkles} className="text-white text-2xl" /> Add Idea
                        <span className="text-xs opacity-70">(Ctrl+Enter)</span>
                      </>
                    )}
                  </span>
                </button>
              </div>
            </div>
          </div>

          {/* Ideas List */}
          <div className="lg:col-span-2">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-semibold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                <FontAwesomeIcon icon={faVideo} className="text-white text-2xl" /> Your Ideas
              </h2>
              
              <div className="flex gap-2">
                {['all', 'draft', 'completed'].map((status) => (
                  <button
                    key={status}
                    onClick={() => setFilter(status)}
                    className={`px-4 py-2 rounded-xl transition-all duration-300 capitalize font-medium ${
                      filter === status
                        ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg'
                        : 'bg-gray-700/50 text-gray-400 hover:bg-gray-600/50 hover:text-white'
                    }`}
                  >
                    {status}
                  </button>
                ))}
              </div>
            </div>

            {isLoading && (
              <div className="flex justify-center items-center py-12">
                <div className="w-8 h-8 border-2 border-purple-500/30 border-t-purple-500 rounded-full animate-spin"></div>
              </div>
            )}

            {!isLoading && filteredIdeas.length === 0 && (
              <div className="text-center py-12">
                <div className="w-24 h-24 bg-gradient-to-br from-gray-700 to-gray-800 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-4xl opacity-50"><FontAwesomeIcon icon={faCloud} className="text-white text-2xl" /></span>
                </div>
                <p className="text-gray-400 text-lg">No ideas yet. Time to get creative! <FontAwesomeIcon icon={faMagicWandSparkles} className="text-white text-2xl" /></p>
              </div>
            )}

            <div className="space-y-4">
              {filteredIdeas.map((idea, index) => (
                <div
                  key={idea.id}
                  className="bg-gray-800/30 backdrop-blur-xl border border-gray-700/50 rounded-2xl p-6 hover:bg-gray-800/50 transition-all duration-300 hover:scale-[1.02] hover:shadow-xl group"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <div className="flex items-start gap-3 mb-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-600 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                          <FontAwesomeIcon icon={faVideo} className="text-white text-2xl" />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-bold text-xl text-white mb-2 leading-tight">
                            {idea.title}
                          </h3>
                          {idea.description && (
                            <p className="text-gray-300 leading-relaxed mb-3">
                              {idea.description}
                            </p>
                          )}
                        </div>
                      </div>
                      
                      {idea.tags && (
                        <div className="flex flex-wrap gap-2 mb-3">
                          {getTagsArray(idea.tags).map((tag, i) => (
                            <span
                              key={i}
                              className="px-3 py-1 bg-gradient-to-r from-purple-500/20 to-pink-500/20 text-purple-300 rounded-full text-sm border border-purple-500/30 backdrop-blur-sm"
                            >
                              #{tag}
                            </span>
                          ))}
                        </div>
                      )}
                      
                      <div className="flex items-center gap-4 text-sm text-gray-500">
                        <span className="flex items-center gap-1">
                          <FontAwesomeIcon icon={faCalendar} className="text-white text-2xl" /> {new Date(idea.createdAt).toLocaleDateString()}
                        </span>
                        <span className="flex items-center gap-1">
                          <FontAwesomeIcon icon={faAlarmClock} className="text-white text-2xl" /> {new Date(idea.createdAt).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                        </span>
                        {idea.status && (
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                            idea.status === 'Completed' ? 'bg-green-500/20 text-green-400 border border-green-500/30' :
                            idea.status === 'Draft' ? 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30' :
                            'bg-gray-500/20 text-gray-400 border border-gray-500/30'
                          }`}>
                            {idea.status}
                          </span>
                        )}
                      </div>
                    </div>
                    
                    <button
                      onClick={() => deleteIdea(idea.id)}
                      className="ml-4 w-10 h-10 bg-red-500/20 hover:bg-red-500/30 text-red-400 hover:text-red-300 rounded-lg transition-all duration-300 hover:scale-110 flex items-center justify-center group-hover:opacity-100 opacity-70"
                      title="Delete idea"
                    >
                      <span className="text-lg">🗑️</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}