import React, { useState, useEffect } from 'react';
import { MessageCircle, User, Bot, Phone, CheckCircle, Clock } from 'lucide-react';
import { conversationFlows } from '../mock/data';

const ConversationFlow = ({ type = 'inbound' }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [typingStep, setTypingStep] = useState(-1);
  
  const conversation = conversationFlows[type];
  const isInbound = type === 'inbound';

  useEffect(() => {
    if (!isPlaying) return;

    const timer = setTimeout(() => {
      if (currentStep < conversation.length) {
        // Show typing indicator first
        setTypingStep(currentStep);
        
        // Then show the actual message after realistic delay
        setTimeout(() => {
          setTypingStep(-1);
          setCurrentStep(prev => prev + 1);
        }, isInbound ? 1200 : 800); // AI responds faster on outbound
      } else {
        setIsPlaying(false);
      }
    }, currentStep === 0 ? 500 : 2000); // First message faster

    return () => clearTimeout(timer);
  }, [currentStep, isPlaying, conversation.length, isInbound]);

  const resetDemo = () => {
    setCurrentStep(0);
    setTypingStep(-1);
    setIsPlaying(true);
  };

  const renderMessage = (message, index, isTyping = false) => {
    const isAI = message.speaker === 'ai';
    const isCustomer = message.speaker === 'customer' || message.speaker === 'prospect';

    return (
      <div
        key={`${index}-${isTyping ? 'typing' : 'message'}`}
        className={`flex items-start space-x-3 mb-4 ${
          isAI ? 'justify-start' : 'justify-end'
        } animate-fade-in`}
      >
        {isAI && (
          <div className="w-8 h-8 bg-brand-primary rounded-full flex items-center justify-center flex-shrink-0">
            <Bot size={16} className="text-bg-primary" />
          </div>
        )}
        
        <div className={`max-w-xs lg:max-w-md ${isAI ? 'order-2' : 'order-1'}`}>
          <div
            className={`px-4 py-3 rounded-lg text-sm leading-relaxed ${
              isAI
                ? 'bg-brand-primary text-bg-primary'
                : 'bg-bg-tertiary text-text-primary border border-border-subtle'
            }`}
          >
            {isTyping ? (
              <div className="flex items-center space-x-1">
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-current rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                  <div className="w-2 h-2 bg-current rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                  <div className="w-2 h-2 bg-current rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
                <span className="text-xs opacity-70 ml-2">
                  {isAI ? 'AI typing...' : 'Customer typing...'}
                </span>
              </div>
            ) : (
              message.text
            )}
          </div>
          
          {!isTyping && (
            <div className={`text-xs text-text-muted mt-1 ${isAI ? 'text-left' : 'text-right'}`}>
              {isAI ? 'NOVA AI' : (isInbound ? 'Customer' : 'Prospect')} • {
                index === 0 ? 'just now' : 
                index === 1 ? '30s ago' : 
                index === 2 ? '1m ago' : '2m ago'
              }
            </div>
          )}
        </div>

        {!isAI && (
          <div className="w-8 h-8 bg-bg-tertiary border border-border-subtle rounded-full flex items-center justify-center flex-shrink-0">
            <User size={16} className="text-text-primary" />
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="bg-bg-secondary border border-border-subtle p-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="heading-2 text-text-primary mb-2">
            {isInbound ? 'Inbound Support Call' : 'Outbound Sales Call'}
          </h3>
          <p className="body-small text-text-muted">
            {isInbound 
              ? "Watch how our AI handles customer inquiries with human-like conversation"
              : "See how our AI books meetings without sounding like a robot"
            }
          </p>
        </div>
        
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2 text-sm text-text-muted">
            <Phone size={16} className="text-brand-primary" />
            <span>{isInbound ? 'Incoming call' : 'Outbound call'}</span>
          </div>
          <button
            onClick={resetDemo}
            className="btn-secondary text-sm px-4 py-2 min-h-auto"
          >
            Replay Demo
          </button>
        </div>
      </div>

      {/* Conversation Area */}
      <div className="bg-bg-primary border border-border-subtle p-6 min-h-[400px] max-h-[500px] overflow-y-auto">
        <div className="space-y-4">
          {/* Call status */}
          <div className="text-center py-4 border-b border-border-subtle mb-6">
            <div className="flex items-center justify-center space-x-2 text-sm text-text-muted">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              <span>Call connected • High quality</span>
              <Clock size={14} />
              <span>{Math.floor(currentStep * 0.5)}:{String(Math.floor((currentStep * 30) % 60)).padStart(2, '0')}</span>
            </div>
          </div>

          {/* Messages */}
          {conversation.slice(0, currentStep).map((message, index) => 
            renderMessage(message, index)
          )}
          
          {/* Typing indicator */}
          {typingStep >= 0 && renderMessage(conversation[typingStep], typingStep, true)}
          
          {/* Call completion */}
          {!isPlaying && currentStep >= conversation.length && (
            <div className="text-center py-6 border-t border-border-subtle mt-6">
              <div className="flex items-center justify-center space-x-2 mb-3">
                <CheckCircle size={20} className="text-green-400" />
                <span className="text-text-primary font-semibold">
                  {isInbound ? 'Issue resolved successfully' : 'Meeting booked!'}
                </span>
              </div>
              <div className="text-sm text-text-muted">
                {isInbound 
                  ? "Customer satisfaction: 95% • Issue resolved in 2:30"
                  : "15-minute demo scheduled for Tuesday 2pm • Calendar invite sent"
                }
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Call Analytics */}
      <div className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-bg-primary border border-border-subtle p-4 text-center">
          <div className="text-lg font-bold text-brand-primary">2:30</div>
          <div className="text-xs text-text-muted">Call Duration</div>
        </div>
        <div className="bg-bg-primary border border-border-subtle p-4 text-center">
          <div className="text-lg font-bold text-brand-primary">
            {isInbound ? '95%' : '68%'}
          </div>
          <div className="text-xs text-text-muted">
            {isInbound ? 'Satisfaction' : 'Booking Rate'}
          </div>
        </div>
        <div className="bg-bg-primary border border-border-subtle p-4 text-center">
          <div className="text-lg font-bold text-brand-primary">$0</div>
          <div className="text-xs text-text-muted">Cost per call</div>
        </div>
        <div className="bg-bg-primary border border-border-subtle p-4 text-center">
          <div className="text-lg font-bold text-brand-primary">24/7</div>
          <div className="text-xs text-text-muted">Availability</div>
        </div>
      </div>

      {/* AI Analysis */}
      <div className="mt-6 p-4 bg-brand-primary bg-opacity-10 border border-brand-primary border-opacity-30">
        <div className="flex items-start space-x-3">
          <div className="text-brand-primary">🧠</div>
          <div>
            <div className="text-sm font-semibold text-text-primary mb-1">AI Analysis</div>
            <div className="text-sm text-text-secondary">
              {isInbound
                ? "This conversation pattern has a 95% satisfaction rate. The AI detected the customer's urgency and prioritized solution over explanation."
                : "High booking probability detected early in conversation. AI adapted tone based on prospect's communication style and industry background."
              }
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConversationFlow;