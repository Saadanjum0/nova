import React, { useEffect, useRef, useState } from 'react';
import { Mic, MicOff, Volume2 } from 'lucide-react';

const InteractiveVoiceWave = () => {
  const canvasRef = useRef(null);
  const animationRef = useRef(null);
  const [isActive, setIsActive] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [waveMode, setWaveMode] = useState('listening'); // listening, speaking, idle

  // Wave animation parameters - varied for authenticity
  const waveParams = {
    listening: {
      amplitude: 30,
      frequency: 0.02,
      speed: 0.08,
      color: '#00FFD1',
      layers: 3
    },
    speaking: {
      amplitude: 50,
      frequency: 0.035,
      speed: 0.12,
      color: '#4DFFD8',  
      layers: 5
    },
    idle: {
      amplitude: 15,
      frequency: 0.015,
      speed: 0.05,
      color: '#666666',
      layers: 2
    }
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const resizeCanvas = () => {
      canvas.width = canvas.offsetWidth * window.devicePixelRatio;
      canvas.height = canvas.offsetHeight * window.devicePixelRatio;
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Animation loop with human-like irregularities
    let time = 0;
    const animate = () => {
      const rect = canvas.getBoundingClientRect();
      const width = rect.width;
      const height = rect.height;
      
      ctx.clearRect(0, 0, width, height);
      
      const params = waveParams[waveMode];
      const centerY = height / 2;
      
      // Mouse influence - adds interactivity
      const mouseInfluence = isActive ? 
        Math.min(Math.abs(mousePosition.x - width / 2) / width * 2, 1) : 0;
      
      // Draw multiple wave layers for depth
      for (let layer = 0; layer < params.layers; layer++) {
        ctx.beginPath();
        ctx.strokeStyle = params.color;
        ctx.globalAlpha = 0.8 - (layer * 0.15); // Varying opacity
        ctx.lineWidth = 3 - layer * 0.5;
        
        // Generate wave points with slight randomness
        const layerOffset = layer * 0.5;
        const amplitude = params.amplitude * (1 + mouseInfluence) * (1 - layer * 0.2);
        
        for (let x = 0; x < width; x += 2) {
          // Complex wave equation for more organic feel
          const baseWave = Math.sin(x * params.frequency + time * params.speed + layerOffset);
          const harmonicWave = Math.sin(x * params.frequency * 2 + time * params.speed * 1.5) * 0.3;
          const randomOffset = (Math.random() - 0.5) * 2; // Slight randomness
          
          const y = centerY + (baseWave + harmonicWave) * amplitude + randomOffset;
          
          if (x === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }
        
        ctx.stroke();
      }
      
      time += 1;
      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [waveMode, isActive, mousePosition]);

  // Mouse tracking for interactivity
  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    });
  };

  // Demo conversation trigger
  const triggerDemo = () => {
    setWaveMode('speaking');
    setIsActive(true);
    
    // Simulate conversation flow
    setTimeout(() => setWaveMode('listening'), 2000);
    setTimeout(() => setWaveMode('speaking'), 3500);
    setTimeout(() => {
      setWaveMode('idle');
      setIsActive(false);
    }, 5000);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="heading-3 text-text-primary">Voice Agent Demo</h3>
        <div className="flex items-center space-x-2">
          <button
            onClick={triggerDemo}
            className="btn-secondary flex items-center gap-2 text-sm px-4 py-2 min-h-auto"
            disabled={isActive}
          >
            {isActive ? <MicOff size={16} /> : <Mic size={16} />}
            {isActive ? 'Listening...' : 'Try Demo'}
          </button>
        </div>
      </div>
      
      <div 
        className="voice-wave-container"
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsActive(true)}
        onMouseLeave={() => !isActive && setIsActive(false)}
        onClick={triggerDemo}
      >
        <canvas
          ref={canvasRef}
          className="w-full h-full"
          style={{ width: '100%', height: '100%' }}
        />
        
        {/* Status indicator */}
        <div className="absolute top-4 left-4 flex items-center space-x-2">
          <div className={`w-2 h-2 rounded-full ${
            waveMode === 'speaking' ? 'bg-brand-primary animate-pulse' :
            waveMode === 'listening' ? 'bg-yellow-400 animate-pulse' :
            'bg-text-muted'
          }`} />
          <span className="text-xs text-text-muted capitalize">
            {waveMode === 'speaking' ? 'AI Speaking' : 
             waveMode === 'listening' ? 'AI Listening' : 
             'Click to demo'}
          </span>
        </div>

        {/* Conversation preview */}
        {isActive && (
          <div className="absolute bottom-4 left-4 right-4">
            <div className="bg-bg-primary bg-opacity-90 border border-border-subtle p-3 text-xs">
              <div className="text-text-secondary">
                {waveMode === 'speaking' ? 
                  "Hi! I'm NOVA's AI assistant. How can I help grow your business today?" :
                  waveMode === 'listening' ? 
                  "Listening for your response..." :
                  "Demo conversation ready"
                }
              </div>
            </div>
          </div>
        )}
      </div>
      
      <p className="body-small text-text-muted">
        This is how our AI voice agents sound - natural conversations that convert. 
        <span className="text-brand-primary cursor-pointer hover:underline ml-1" onClick={triggerDemo}>
          Click to hear more →
        </span>
      </p>
    </div>
  );
};

export default InteractiveVoiceWave;