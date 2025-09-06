import React, { useEffect, useState } from 'react';
import { TrendingUp, Users, MessageCircle, Heart, Share, BarChart3 } from 'lucide-react';

const FloatingSocialDashboard = () => {
  const [metrics, setMetrics] = useState({
    followers: 12847,
    engagement: 8.7,
    posts: 23,
    reach: 45632
  });
  
  const [animatedMetrics, setAnimatedMetrics] = useState({
    followers: 0,
    engagement: 0,
    posts: 0,
    reach: 0
  });

  const [hoveredCard, setHoveredCard] = useState(null);

  // Animate numbers counting up for authenticity
  useEffect(() => {
    const duration = 2000; // 2 seconds
    const steps = 60;
    const stepDuration = duration / steps;
    
    let currentStep = 0;
    const interval = setInterval(() => {
      currentStep++;
      const progress = currentStep / steps;
      
      setAnimatedMetrics({
        followers: Math.floor(metrics.followers * progress),
        engagement: Math.floor(metrics.engagement * progress * 10) / 10,
        posts: Math.floor(metrics.posts * progress),
        reach: Math.floor(metrics.reach * progress)
      });
      
      if (currentStep >= steps) {
        clearInterval(interval);
      }
    }, stepDuration);

    return () => clearInterval(interval);
  }, []);

  // Mock social media platforms with real-looking data
  const platforms = [
    {
      name: 'Instagram',
      icon: '📷',
      color: '#E4405F',
      stats: { posts: 8, engagement: '12.4%', reach: '15.2K' },
      trend: '+23%'
    },
    {
      name: 'LinkedIn', 
      icon: '💼',
      color: '#0077B5',
      stats: { posts: 5, engagement: '8.9%', reach: '8.7K' },
      trend: '+45%'
    },
    {
      name: 'Twitter',
      icon: '🐦', 
      color: '#1DA1F2',
      stats: { posts: 12, engagement: '6.2%', reach: '22.1K' },
      trend: '+18%'
    }
  ];

  const recentPosts = [
    {
      platform: 'Instagram',
      content: "5 AI trends that will change marketing in 2024...",
      performance: { likes: 247, comments: 18, shares: 12 },
      time: '2h ago',
      status: 'performing above average'
    },
    {
      platform: 'LinkedIn',
      content: "Why every startup needs AI automation (not what you think)...",
      performance: { likes: 89, comments: 23, shares: 15 },
      time: '4h ago', 
      status: 'viral potential detected'
    },
    {
      platform: 'Twitter',
      content: "Hot take: Most 'AI' tools are just fancy templates...",
      performance: { likes: 156, comments: 34, shares: 28 },
      time: '6h ago',
      status: 'engagement accelerating'
    }
  ];

  return (
    <div className="bg-bg-secondary border border-border-subtle p-8 mb-8">
      <div className="mb-6">
        <h3 className="heading-2 text-text-primary mb-2">
          Live Social Media Dashboard
        </h3>
        <p className="body-small text-text-muted">
          This is what your dashboard looks like when AI is handling everything
        </p>
      </div>

      {/* Overview Metrics - Floating cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="bg-bg-primary border border-border-subtle p-4 hover:border-brand-primary transition-all duration-300 transform hover:-translate-y-1">
          <div className="flex items-center justify-between mb-2">
            <Users size={20} className="text-brand-primary" />
            <TrendingUp size={16} className="text-green-400" />
          </div>
          <div className="text-2xl font-bold text-text-primary">
            {animatedMetrics.followers.toLocaleString()}
          </div>
          <div className="text-xs text-text-muted">Total Followers</div>
          <div className="text-xs text-green-400 mt-1">+12.3% this week</div>
        </div>

        <div className="bg-bg-primary border border-border-subtle p-4 hover:border-brand-primary transition-all duration-300 transform hover:-translate-y-1">
          <div className="flex items-center justify-between mb-2">
            <Heart size={20} className="text-brand-primary" />
            <TrendingUp size={16} className="text-green-400" />
          </div>
          <div className="text-2xl font-bold text-text-primary">
            {animatedMetrics.engagement}%
          </div>
          <div className="text-xs text-text-muted">Avg Engagement</div>
          <div className="text-xs text-green-400 mt-1">+2.1% this week</div>
        </div>

        <div className="bg-bg-primary border border-border-subtle p-4 hover:border-brand-primary transition-all duration-300 transform hover:-translate-y-1">
          <div className="flex items-center justify-between mb-2">
            <MessageCircle size={20} className="text-brand-primary" />
            <BarChart3 size={16} className="text-blue-400" />
          </div>
          <div className="text-2xl font-bold text-text-primary">
            {animatedMetrics.posts}
          </div>
          <div className="text-xs text-text-muted">Posts This Week</div>
          <div className="text-xs text-blue-400 mt-1">On schedule</div>
        </div>

        <div className="bg-bg-primary border border-border-subtle p-4 hover:border-brand-primary transition-all duration-300 transform hover:-translate-y-1">
          <div className="flex items-center justify-between mb-2">
            <Share size={20} className="text-brand-primary" />
            <TrendingUp size={16} className="text-green-400" />
          </div>
          <div className="text-2xl font-bold text-text-primary">
            {(animatedMetrics.reach / 1000).toFixed(1)}K
          </div>
          <div className="text-xs text-text-muted">Total Reach</div>
          <div className="text-xs text-green-400 mt-1">+28.7% this week</div>
        </div>
      </div>

      {/* Platform Performance */}
      <div className="grid lg:grid-cols-2 gap-8">
        <div>
          <h4 className="heading-3 text-text-primary mb-4">Platform Performance</h4>
          <div className="space-y-3">
            {platforms.map((platform, index) => (
              <div
                key={platform.name}
                className="bg-bg-primary border border-border-subtle p-4 hover:border-brand-primary transition-all duration-300 cursor-pointer"
                onMouseEnter={() => setHoveredCard(index)}
                onMouseLeave={() => setHoveredCard(null)}
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <span className="text-xl">{platform.icon}</span>
                    <span className="font-semibold text-text-primary">{platform.name}</span>
                  </div>
                  <div className={`text-sm font-semibold ${
                    platform.trend.startsWith('+') ? 'text-green-400' : 'text-red-400'
                  }`}>
                    {platform.trend}
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-2 text-xs">
                  <div>
                    <div className="text-text-muted">Posts</div>
                    <div className="text-text-primary font-semibold">{platform.stats.posts}</div>
                  </div>
                  <div>
                    <div className="text-text-muted">Engagement</div>
                    <div className="text-text-primary font-semibold">{platform.stats.engagement}</div>
                  </div>
                  <div>
                    <div className="text-text-muted">Reach</div>
                    <div className="text-text-primary font-semibold">{platform.stats.reach}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h4 className="heading-3 text-text-primary mb-4">Recent AI-Generated Posts</h4>
          <div className="space-y-3">
            {recentPosts.map((post, index) => (
              <div
                key={index}
                className="bg-bg-primary border border-border-subtle p-4 hover:border-brand-primary transition-all duration-300"
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="text-sm font-semibold text-brand-primary">{post.platform}</div>
                  <div className="text-xs text-text-muted">{post.time}</div>
                </div>
                <div className="text-sm text-text-secondary mb-3 leading-relaxed">
                  {post.content}
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4 text-xs">
                    <span className="flex items-center space-x-1">
                      <Heart size={12} />
                      <span>{post.performance.likes}</span>
                    </span>
                    <span className="flex items-center space-x-1">
                      <MessageCircle size={12} />
                      <span>{post.performance.comments}</span>
                    </span>
                    <span className="flex items-center space-x-1">
                      <Share size={12} />
                      <span>{post.performance.shares}</span>
                    </span>
                  </div>
                  <div className="text-xs text-brand-primary">{post.status}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* AI Insights */}
      <div className="mt-8 p-4 bg-brand-primary bg-opacity-10 border border-brand-primary border-opacity-30">
        <div className="flex items-start space-x-3">
          <div className="text-brand-primary">🤖</div>
          <div>
            <div className="text-sm font-semibold text-text-primary mb-1">AI Insight</div>
            <div className="text-sm text-text-secondary">
              Your Instagram engagement is 34% higher on Tuesday mornings. I've automatically scheduled 
              your high-value content for optimal timing. Want to see the full analysis?
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FloatingSocialDashboard;