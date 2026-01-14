import React, { useState, useEffect } from 'react';

const ClusteringForKids = () => {
  const [activeTab, setActiveTab] = useState('kmeans');
  const [kmeansStep, setKmeansStep] = useState(0);
  const [gmStep, setGmStep] = useState(0);
  const [dbscanStep, setDbscanStep] = useState(0);
  const [hierarchicalStep, setHierarchicalStep] = useState(0);

  // Generate random points for visualizations
  const generatePoints = (clusters, pointsPerCluster, spread) => {
    const points = [];
    const colors = ['#FF6B6B', '#4ECDC4', '#FFE66D', '#95E1D3'];
    const centers = [
      { x: 80, y: 80 },
      { x: 220, y: 100 },
      { x: 150, y: 220 },
      { x: 280, y: 220 }
    ];
    
    for (let c = 0; c < clusters; c++) {
      for (let i = 0; i < pointsPerCluster; i++) {
        points.push({
          x: centers[c].x + (Math.random() - 0.5) * spread,
          y: centers[c].y + (Math.random() - 0.5) * spread,
          cluster: c,
          color: colors[c]
        });
      }
    }
    return points;
  };

  const [points] = useState(() => generatePoints(3, 8, 60));

  // K-Means Visualization
  const KMeansViz = () => {
    const steps = [
      { title: "🧸 Here are scattered toys!", desc: "Imagine these dots are toys all over your room!" },
      { title: "📍 Pick 3 special spots!", desc: "We put 3 big stars - these are our 'group leaders'!" },
      { title: "🏃 Toys find nearest leader!", desc: "Each toy runs to the closest star leader!" },
      { title: "⭐ Leaders move to center!", desc: "Leaders move to the middle of their toy group!" },
      { title: "🎉 Perfect groups!", desc: "Now all toys are sorted into 3 neat piles!" }
    ];

    const centroids = [
      [{ x: 50, y: 50 }, { x: 300, y: 50 }, { x: 175, y: 280 }],
      [{ x: 50, y: 50 }, { x: 300, y: 50 }, { x: 175, y: 280 }],
      [{ x: 80, y: 80 }, { x: 220, y: 100 }, { x: 150, y: 220 }],
      [{ x: 80, y: 80 }, { x: 220, y: 100 }, { x: 150, y: 220 }],
      [{ x: 80, y: 80 }, { x: 220, y: 100 }, { x: 150, y: 220 }]
    ];

    const showLines = kmeansStep >= 2;
    const showColors = kmeansStep >= 2;

    return (
      <div className="flex flex-col items-center">
        <div className="bg-gradient-to-br from-blue-100 to-purple-100 rounded-3xl p-4 mb-4 shadow-lg">
          <svg width="350" height="300" className="bg-white rounded-2xl shadow-inner">
            {/* Draw connection lines */}
            {showLines && points.map((p, i) => {
              const nearestCentroid = centroids[kmeansStep][p.cluster];
              return (
                <line
                  key={`line-${i}`}
                  x1={p.x}
                  y1={p.y}
                  x2={nearestCentroid.x}
                  y2={nearestCentroid.y}
                  stroke={showColors ? ['#FF6B6B', '#4ECDC4', '#FFE66D'][p.cluster] : '#ccc'}
                  strokeWidth="1"
                  strokeDasharray="4"
                  opacity="0.5"
                />
              );
            })}
            
            {/* Draw points */}
            {points.map((p, i) => (
              <circle
                key={i}
                cx={p.x}
                cy={p.y}
                r="12"
                fill={showColors ? ['#FF6B6B', '#4ECDC4', '#FFE66D'][p.cluster] : '#888'}
                stroke="white"
                strokeWidth="2"
                className="transition-all duration-500"
              />
            ))}
            
            {/* Draw centroids */}
            {kmeansStep >= 1 && centroids[kmeansStep].map((c, i) => (
              <g key={`centroid-${i}`}>
                <text
                  x={c.x}
                  y={c.y + 6}
                  textAnchor="middle"
                  fontSize="28"
                  className="transition-all duration-500"
                >
                  ⭐
                </text>
              </g>
            ))}
          </svg>
        </div>
        
        <div className="bg-yellow-100 rounded-2xl p-4 mb-4 text-center max-w-sm">
          <h3 className="text-xl font-bold text-purple-600 mb-2">{steps[kmeansStep].title}</h3>
          <p className="text-gray-700">{steps[kmeansStep].desc}</p>
        </div>
        
        <div className="flex gap-2">
          <button
            onClick={() => setKmeansStep(Math.max(0, kmeansStep - 1))}
            className="px-4 py-2 bg-pink-400 text-white rounded-full font-bold hover:bg-pink-500 transition"
            disabled={kmeansStep === 0}
          >
            ⬅️ Back
          </button>
          <div className="flex gap-1 items-center px-2">
            {steps.map((_, i) => (
              <div
                key={i}
                className={`w-3 h-3 rounded-full transition-all ${i === kmeansStep ? 'bg-purple-500 scale-125' : 'bg-gray-300'}`}
              />
            ))}
          </div>
          <button
            onClick={() => setKmeansStep(Math.min(steps.length - 1, kmeansStep + 1))}
            className="px-4 py-2 bg-green-400 text-white rounded-full font-bold hover:bg-green-500 transition"
            disabled={kmeansStep === steps.length - 1}
          >
            Next ➡️
          </button>
        </div>
      </div>
    );
  };

  // Gaussian Mixture Visualization
  const GaussianViz = () => {
    const steps = [
      { title: "🎨 Splashy paint drops!", desc: "These dots are like paint splashes - some are mixed together!" },
      { title: "🌈 Soft cloudy groups!", desc: "Instead of hard groups, we use soft fluffy clouds!" },
      { title: "☁️ Clouds can overlap!", desc: "Some dots can belong to TWO clouds a little bit!" },
      { title: "🎯 Best fuzzy groups!", desc: "Each cloud finds where it fits best - even overlapping!" }
    ];

    return (
      <div className="flex flex-col items-center">
        <div className="bg-gradient-to-br from-pink-100 to-orange-100 rounded-3xl p-4 mb-4 shadow-lg">
          <svg width="350" height="300" className="bg-white rounded-2xl shadow-inner">
            {/* Draw gaussian ellipses */}
            {gmStep >= 1 && (
              <>
                <ellipse
                  cx="100"
                  cy="100"
                  rx={gmStep >= 2 ? "70" : "50"}
                  ry={gmStep >= 2 ? "50" : "50"}
                  fill="#FF6B6B"
                  opacity="0.2"
                  className="transition-all duration-700"
                />
                <ellipse
                  cx="220"
                  cy="120"
                  rx={gmStep >= 2 ? "80" : "50"}
                  ry={gmStep >= 2 ? "60" : "50"}
                  fill="#4ECDC4"
                  opacity="0.2"
                  className="transition-all duration-700"
                />
                <ellipse
                  cx="160"
                  cy="220"
                  rx={gmStep >= 2 ? "90" : "50"}
                  ry={gmStep >= 2 ? "50" : "50"}
                  fill="#FFE66D"
                  opacity="0.2"
                  className="transition-all duration-700"
                />
              </>
            )}
            
            {/* Overlap area highlight */}
            {gmStep >= 2 && (
              <ellipse
                cx="160"
                cy="140"
                rx="30"
                ry="25"
                fill="#9B59B6"
                opacity="0.3"
              />
            )}
            
            {/* Draw points */}
            {points.map((p, i) => {
              const isOverlap = p.x > 130 && p.x < 190 && p.y > 100 && p.y < 160;
              return (
                <circle
                  key={i}
                  cx={p.x}
                  cy={p.y}
                  r="10"
                  fill={gmStep >= 3 ? (isOverlap ? '#9B59B6' : ['#FF6B6B', '#4ECDC4', '#FFE66D'][p.cluster]) : '#888'}
                  stroke="white"
                  strokeWidth="2"
                  className="transition-all duration-500"
                />
              );
            })}
            
            {/* Cloud emoji decorations */}
            {gmStep >= 1 && (
              <>
                <text x="60" y="70" fontSize="20">☁️</text>
                <text x="240" y="90" fontSize="20">☁️</text>
                <text x="180" y="250" fontSize="20">☁️</text>
              </>
            )}
          </svg>
        </div>
        
        <div className="bg-orange-100 rounded-2xl p-4 mb-4 text-center max-w-sm">
          <h3 className="text-xl font-bold text-orange-600 mb-2">{steps[gmStep].title}</h3>
          <p className="text-gray-700">{steps[gmStep].desc}</p>
        </div>
        
        <div className="flex gap-2">
          <button
            onClick={() => setGmStep(Math.max(0, gmStep - 1))}
            className="px-4 py-2 bg-pink-400 text-white rounded-full font-bold hover:bg-pink-500 transition"
          >
            ⬅️ Back
          </button>
          <div className="flex gap-1 items-center px-2">
            {steps.map((_, i) => (
              <div
                key={i}
                className={`w-3 h-3 rounded-full transition-all ${i === gmStep ? 'bg-orange-500 scale-125' : 'bg-gray-300'}`}
              />
            ))}
          </div>
          <button
            onClick={() => setGmStep(Math.min(steps.length - 1, gmStep + 1))}
            className="px-4 py-2 bg-green-400 text-white rounded-full font-bold hover:bg-green-500 transition"
          >
            Next ➡️
          </button>
        </div>
      </div>
    );
  };

  // DBSCAN Visualization
  const DBSCANViz = () => {
    const dbscanPoints = [
      // Dense cluster 1
      { x: 80, y: 80 }, { x: 95, y: 70 }, { x: 70, y: 90 }, { x: 85, y: 100 }, { x: 100, y: 85 },
      // Dense cluster 2
      { x: 250, y: 200 }, { x: 265, y: 190 }, { x: 240, y: 210 }, { x: 255, y: 220 }, { x: 270, y: 205 },
      // Noise points
      { x: 180, y: 50 }, { x: 300, y: 80 }, { x: 50, y: 250 }
    ];

    const steps = [
      { title: "🏠 Finding friends!", desc: "Each dot wants to find friends who live close by!" },
      { title: "🔍 Draw a circle!", desc: "Draw a circle around each dot - who's inside?" },
      { title: "👥 Popular dots!", desc: "Dots with 3+ friends nearby become 'popular kids'!" },
      { title: "🎊 Groups form!", desc: "Popular kids and their friends make a group! Lonely dots are 'wanderers' 😢" }
    ];

    const getPointColor = (index) => {
      if (dbscanStep < 3) return '#888';
      if (index < 5) return '#FF6B6B';
      if (index < 10) return '#4ECDC4';
      return '#999'; // noise
    };

    return (
      <div className="flex flex-col items-center">
        <div className="bg-gradient-to-br from-green-100 to-blue-100 rounded-3xl p-4 mb-4 shadow-lg">
          <svg width="350" height="300" className="bg-white rounded-2xl shadow-inner">
            {/* Draw radius circles */}
            {dbscanStep >= 1 && dbscanPoints.slice(0, 10).map((p, i) => (
              <circle
                key={`radius-${i}`}
                cx={p.x}
                cy={p.y}
                r="35"
                fill="none"
                stroke={dbscanStep >= 2 ? (i < 5 ? '#FF6B6B' : '#4ECDC4') : '#aaa'}
                strokeWidth="1"
                strokeDasharray="4"
                opacity="0.4"
              />
            ))}
            
            {/* Draw cluster backgrounds */}
            {dbscanStep >= 3 && (
              <>
                <ellipse cx="85" cy="85" rx="50" ry="45" fill="#FF6B6B" opacity="0.2" />
                <ellipse cx="256" cy="205" rx="50" ry="45" fill="#4ECDC4" opacity="0.2" />
              </>
            )}
            
            {/* Draw points */}
            {dbscanPoints.map((p, i) => (
              <g key={i}>
                <circle
                  cx={p.x}
                  cy={p.y}
                  r="12"
                  fill={getPointColor(i)}
                  stroke="white"
                  strokeWidth="2"
                  className="transition-all duration-500"
                />
                {/* Mark popular dots */}
                {dbscanStep >= 2 && i < 10 && (
                  <text x={p.x - 5} y={p.y - 18} fontSize="14">👑</text>
                )}
                {/* Mark noise */}
                {dbscanStep >= 3 && i >= 10 && (
                  <text x={p.x - 5} y={p.y - 18} fontSize="14">😢</text>
                )}
              </g>
            ))}
          </svg>
        </div>
        
        <div className="bg-green-100 rounded-2xl p-4 mb-4 text-center max-w-sm">
          <h3 className="text-xl font-bold text-green-600 mb-2">{steps[dbscanStep].title}</h3>
          <p className="text-gray-700">{steps[dbscanStep].desc}</p>
        </div>
        
        <div className="flex gap-2">
          <button
            onClick={() => setDbscanStep(Math.max(0, dbscanStep - 1))}
            className="px-4 py-2 bg-pink-400 text-white rounded-full font-bold hover:bg-pink-500 transition"
          >
            ⬅️ Back
          </button>
          <div className="flex gap-1 items-center px-2">
            {steps.map((_, i) => (
              <div
                key={i}
                className={`w-3 h-3 rounded-full transition-all ${i === dbscanStep ? 'bg-green-500 scale-125' : 'bg-gray-300'}`}
              />
            ))}
          </div>
          <button
            onClick={() => setDbscanStep(Math.min(steps.length - 1, dbscanStep + 1))}
            className="px-4 py-2 bg-green-400 text-white rounded-full font-bold hover:bg-green-500 transition"
          >
            Next ➡️
          </button>
        </div>
      </div>
    );
  };

  // Hierarchical Clustering Visualization
  const HierarchicalViz = () => {
    const items = [
      { x: 50, y: 200, emoji: '🍎', name: 'Apple' },
      { x: 100, y: 200, emoji: '🍊', name: 'Orange' },
      { x: 180, y: 200, emoji: '🥕', name: 'Carrot' },
      { x: 230, y: 200, emoji: '🥦', name: 'Broccoli' },
      { x: 300, y: 200, emoji: '🍌', name: 'Banana' },
    ];

    const steps = [
      { title: "🍽️ Sort the food!", desc: "We have different foods - let's group similar ones!" },
      { title: "👀 Find closest pair!", desc: "Apple and Orange are both fruits - they're similar!" },
      { title: "🥗 Veggies together!", desc: "Carrot and Broccoli are both veggies - group them!" },
      { title: "🍇 Fruits unite!", desc: "Banana joins the fruit group! Now we have FRUIT and VEGGIE teams!" },
      { title: "🌳 Family tree!", desc: "It's like a family tree - shows who's related to who!" }
    ];

    return (
      <div className="flex flex-col items-center">
        <div className="bg-gradient-to-br from-yellow-100 to-green-100 rounded-3xl p-4 mb-4 shadow-lg">
          <svg width="350" height="280" className="bg-white rounded-2xl shadow-inner">
            {/* Draw items */}
            {items.map((item, i) => (
              <text
                key={i}
                x={item.x}
                y={item.y}
                fontSize="35"
                textAnchor="middle"
              >
                {item.emoji}
              </text>
            ))}
            
            {/* Step 1: First connection (Apple-Orange) */}
            {hierarchicalStep >= 1 && (
              <>
                <line x1="50" y1="165" x2="50" y2="140" stroke="#FF6B6B" strokeWidth="3" />
                <line x1="100" y1="165" x2="100" y2="140" stroke="#FF6B6B" strokeWidth="3" />
                <line x1="50" y1="140" x2="100" y2="140" stroke="#FF6B6B" strokeWidth="3" />
                <text x="75" y="130" fontSize="16" textAnchor="middle">🍎🍊</text>
              </>
            )}
            
            {/* Step 2: Second connection (Carrot-Broccoli) */}
            {hierarchicalStep >= 2 && (
              <>
                <line x1="180" y1="165" x2="180" y2="140" stroke="#4ECDC4" strokeWidth="3" />
                <line x1="230" y1="165" x2="230" y2="140" stroke="#4ECDC4" strokeWidth="3" />
                <line x1="180" y1="140" x2="230" y2="140" stroke="#4ECDC4" strokeWidth="3" />
                <text x="205" y="130" fontSize="16" textAnchor="middle">🥕🥦</text>
              </>
            )}
            
            {/* Step 3: Banana joins fruits */}
            {hierarchicalStep >= 3 && (
              <>
                <line x1="75" y1="140" x2="75" y2="100" stroke="#FF6B6B" strokeWidth="3" />
                <line x1="300" y1="165" x2="300" y2="100" stroke="#FF6B6B" strokeWidth="3" />
                <line x1="75" y1="100" x2="300" y2="100" stroke="#FF6B6B" strokeWidth="3" />
                <text x="187" y="90" fontSize="16" textAnchor="middle">🍎🍊🍌</text>
              </>
            )}
            
            {/* Step 4: All connected */}
            {hierarchicalStep >= 4 && (
              <>
                <line x1="187" y1="100" x2="187" y2="60" stroke="#9B59B6" strokeWidth="3" />
                <line x1="205" y1="140" x2="205" y2="60" stroke="#9B59B6" strokeWidth="3" />
                <line x1="187" y1="60" x2="205" y2="60" stroke="#9B59B6" strokeWidth="3" />
                <text x="196" y="45" fontSize="20" textAnchor="middle">🌳</text>
                
                {/* Labels */}
                <rect x="20" y="235" width="120" height="30" rx="10" fill="#FF6B6B" opacity="0.3" />
                <text x="80" y="255" fontSize="14" textAnchor="middle" fill="#c0392b" fontWeight="bold">FRUITS</text>
                
                <rect x="155" y="235" width="100" height="30" rx="10" fill="#4ECDC4" opacity="0.3" />
                <text x="205" y="255" fontSize="14" textAnchor="middle" fill="#16a085" fontWeight="bold">VEGGIES</text>
              </>
            )}
          </svg>
        </div>
        
        <div className="bg-lime-100 rounded-2xl p-4 mb-4 text-center max-w-sm">
          <h3 className="text-xl font-bold text-lime-600 mb-2">{steps[hierarchicalStep].title}</h3>
          <p className="text-gray-700">{steps[hierarchicalStep].desc}</p>
        </div>
        
        <div className="flex gap-2">
          <button
            onClick={() => setHierarchicalStep(Math.max(0, hierarchicalStep - 1))}
            className="px-4 py-2 bg-pink-400 text-white rounded-full font-bold hover:bg-pink-500 transition"
          >
            ⬅️ Back
          </button>
          <div className="flex gap-1 items-center px-2">
            {steps.map((_, i) => (
              <div
                key={i}
                className={`w-3 h-3 rounded-full transition-all ${i === hierarchicalStep ? 'bg-lime-500 scale-125' : 'bg-gray-300'}`}
              />
            ))}
          </div>
          <button
            onClick={() => setHierarchicalStep(Math.min(steps.length - 1, hierarchicalStep + 1))}
            className="px-4 py-2 bg-green-400 text-white rounded-full font-bold hover:bg-green-500 transition"
          >
            Next ➡️
          </button>
        </div>
      </div>
    );
  };

  const tabs = [
    { id: 'kmeans', label: '⭐ K-Means', color: 'from-purple-400 to-blue-400' },
    { id: 'gaussian', label: '☁️ Gaussian', color: 'from-orange-400 to-pink-400' },
    { id: 'dbscan', label: '🔍 DBSCAN', color: 'from-green-400 to-teal-400' },
    { id: 'hierarchical', label: '🌳 Tree', color: 'from-yellow-400 to-lime-400' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-200 via-purple-200 to-pink-200 p-4">
      <div className="max-w-lg mx-auto">
        {/* Title */}
        <div className="text-center mb-6">
          <h1 className="text-3xl font-bold text-purple-700 mb-2">
            🎨 Sorting Magic! 🪄
          </h1>
          <p className="text-lg text-gray-600">
            Learn how computers sort things into groups!
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="flex flex-wrap justify-center gap-2 mb-6">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded-full font-bold text-white transition-all transform
                ${activeTab === tab.id 
                  ? `bg-gradient-to-r ${tab.color} scale-110 shadow-lg` 
                  : 'bg-gray-400 hover:bg-gray-500'}`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content Area */}
        <div className="bg-white/80 backdrop-blur rounded-3xl p-6 shadow-2xl">
          {activeTab === 'kmeans' && <KMeansViz />}
          {activeTab === 'gaussian' && <GaussianViz />}
          {activeTab === 'dbscan' && <DBSCANViz />}
          {activeTab === 'hierarchical' && <HierarchicalViz />}
        </div>

        {/* Fun comparison */}
        <div className="mt-6 bg-white/60 rounded-2xl p-4 text-center">
          <h3 className="font-bold text-purple-600 mb-3">🤔 What's the difference?</h3>
          <div className="grid grid-cols-2 gap-3 text-sm">
            <div className="bg-purple-100 rounded-xl p-2">
              <span className="font-bold">⭐ K-Means</span>
              <p>You pick how many groups!</p>
            </div>
            <div className="bg-orange-100 rounded-xl p-2">
              <span className="font-bold">☁️ Gaussian</span>
              <p>Soft fluffy overlapping groups!</p>
            </div>
            <div className="bg-green-100 rounded-xl p-2">
              <span className="font-bold">🔍 DBSCAN</span>
              <p>Finds groups by friendships!</p>
            </div>
            <div className="bg-yellow-100 rounded-xl p-2">
              <span className="font-bold">🌳 Tree</span>
              <p>Builds a family tree!</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ClusteringForKids;
