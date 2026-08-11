'use client';

import React, { useState } from 'react';
import { GlassCard } from '../ui/GlassCard';
import { GlassButton } from '../ui/GlassButton';
import { DynamicQuestion, SymptomAnswer, EmergencyTakeoverData } from '../../types/domain';

interface Message {
  id: string;
  sender: 'ai' | 'user';
  text: string;
  subtext?: string;
  timestamp: string;
}

interface SymptomIntakeChatProps {
  patientName?: string;
  onAssessmentComplete: (answers: SymptomAnswer[], primarySymptom: string) => void;
  onEmergencyTrigger: (emergency: EmergencyTakeoverData) => void;
}

export const SymptomIntakeChat: React.FC<SymptomIntakeChatProps> = ({
  patientName = 'Sarah',
  onAssessmentComplete,
  onEmergencyTrigger,
}) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'msg_0',
      sender: 'ai',
      text: `Hello ${patientName}. I'm here to understand your symptoms. I'll ask questions one by one. Take your time.`,
      subtext: 'How are you feeling today?',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);

  const [primarySymptomInput, setPrimarySymptomInput] = useState('');
  const [hasSubmittedPrimary, setHasSubmittedPrimary] = useState(false);
  const [primarySymptom, setPrimarySymptom] = useState('');
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [loading, setLoading] = useState(false);
  const [answers, setAnswers] = useState<SymptomAnswer[]>([]);
  const [currentQuestion, setCurrentQuestion] = useState<DynamicQuestion | null>(null);

  // Form values for active question
  const [selectedOptions, setSelectedOptions] = useState<string[]>([]);
  const [scaleValue, setScaleValue] = useState<number>(5);
  const [textAnswer, setTextAnswer] = useState<string>('');

  const fetchNextQuestion = async (
    newAnswer?: SymptomAnswer,
    pSymptom: string = primarySymptom
  ) => {
    setLoading(true);
    const updatedAnswers = newAnswer ? [...answers, newAnswer] : answers;

    try {
      const res = await fetch('/api/assessment/question', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          primarySymptom: pSymptom,
          patientAge: 34,
          patientGender: 'female',
          previousAnswers: updatedAnswers,
        }),
      });

      const data = await res.json();

      if (data.isTakeoverEmergency && data.emergencyData) {
        onEmergencyTrigger(data.emergencyData);
        setLoading(false);
        return;
      }

      if (data.isComplete || currentStepIndex >= 4) {
        onAssessmentComplete(updatedAnswers, pSymptom);
        setLoading(false);
        return;
      }

      const q: DynamicQuestion = data.question;
      setCurrentQuestion(q);
      setCurrentStepIndex((prev) => prev + 1);

      setMessages((prev) => [
        ...prev,
        {
          id: `msg_ai_${Date.now()}`,
          sender: 'ai',
          text: q.text,
          subtext: q.subtext,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    } catch {
      // Offline fallback question
      setCurrentStepIndex((prev) => prev + 1);
    } finally {
      setLoading(false);
      setSelectedOptions([]);
      setTextAnswer('');
    }
  };

  const handleStartPrimarySymptom = (e: React.FormEvent) => {
    e.preventDefault();
    if (!primarySymptomInput.trim()) return;

    const userText = primarySymptomInput.trim();
    setPrimarySymptom(userText);
    setHasSubmittedPrimary(true);

    setMessages((prev) => [
      ...prev,
      {
        id: `msg_user_${Date.now()}`,
        sender: 'user',
        text: userText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      },
    ]);

    fetchNextQuestion(undefined, userText);
  };

  const handleAnswerSubmit = (val: string | string[] | number) => {
    if (!currentQuestion) return;

    const answerObj: SymptomAnswer = {
      questionId: currentQuestion.id,
      questionText: currentQuestion.text,
      answerValue: val,
      timestamp: new Date().toISOString(),
    };

    const displayStr = Array.isArray(val) ? val.join(', ') : String(val);

    setMessages((prev) => [
      ...prev,
      {
        id: `msg_user_${Date.now()}`,
        sender: 'user',
        text: displayStr,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      },
    ]);

    setAnswers((prev) => [...prev, answerObj]);
    fetchNextQuestion(answerObj);
  };

  return (
    <GlassCard className="max-w-2xl mx-auto flex flex-col h-[650px] p-0 overflow-hidden relative">
      {/* Header */}
      <div className="p-4 bg-white/40 dark:bg-slate-900/40 border-b border-slate-200/50 dark:border-slate-800/50 flex items-center justify-between backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-blue-500 to-cyan-400 flex items-center justify-center text-white font-bold text-sm shadow-md">
            MP
          </div>
          <div>
            <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">MedPulse Clinical Assistant</h3>
            <p className="text-xs text-emerald-500 flex items-center gap-1 font-medium">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span> Active Intake Session
            </p>
          </div>
        </div>
        <div className="text-xs font-medium text-slate-400">Step {currentStepIndex} of 4</div>
      </div>

      {/* Messages Scroll Body */}
      <div className="flex-1 p-6 overflow-y-auto space-y-4">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'} animate-fade-in`}
          >
            <div
              className={`max-w-[85%] rounded-2xl px-5 py-3 text-sm leading-relaxed shadow-sm ${
                msg.sender === 'user'
                  ? 'bg-blue-600 text-white rounded-br-none'
                  : 'glass-panel text-slate-800 dark:text-slate-100 rounded-bl-none border border-white/40 dark:border-slate-700/50'
              }`}
            >
              <p className="font-normal">{msg.text}</p>
              {msg.subtext && <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{msg.subtext}</p>}
            </div>
            <span className="text-[10px] text-slate-400 mt-1 px-1">{msg.timestamp}</span>
          </div>
        ))}

        {loading && (
          <div className="flex items-center gap-2 text-slate-400 text-xs italic pl-2">
            <span className="w-2 h-2 rounded-full bg-blue-500 animate-ping"></span>
            Evaluating clinical decision tree...
          </div>
        )}
      </div>

      {/* Input Action Area */}
      <div className="p-4 bg-white/40 dark:bg-slate-900/40 border-t border-slate-200/50 dark:border-slate-800/50 backdrop-blur-md">
        {!hasSubmittedPrimary ? (
          <form onSubmit={handleStartPrimarySymptom} className="flex gap-2">
            <input
              type="text"
              value={primarySymptomInput}
              onChange={(e) => setPrimarySymptomInput(e.target.value)}
              placeholder="Describe what you are feeling (e.g. Chest pain, Headache, Fever)..."
              className="flex-1 glass-input text-sm"
              autoFocus
            />
            <GlassButton type="submit" variant="primary" size="md">
              Begin Intake
            </GlassButton>
          </form>
        ) : (
          currentQuestion && (
            <div className="space-y-3">
              {currentQuestion.type === 'multiple_choice' && currentQuestion.options && (
                <div className="grid grid-cols-1 gap-2">
                  {currentQuestion.options.map((opt) => (
                    <button
                      key={opt.id}
                      onClick={() => handleAnswerSubmit(opt.value)}
                      className="w-full text-left px-4 py-2.5 rounded-xl glass-panel hover:bg-blue-500/10 hover:border-blue-500/30 text-xs font-medium text-slate-800 dark:text-slate-200 transition-all"
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              )}

              {currentQuestion.type === 'scale_1_10' && (
                <div className="space-y-3">
                  <div className="flex justify-between text-xs text-slate-500">
                    <span>1 (Mild)</span>
                    <span className="font-bold text-blue-500 text-sm">Pain Score: {scaleValue}</span>
                    <span>10 (Unbearable)</span>
                  </div>
                  <input
                    type="range"
                    min="1"
                    max="10"
                    value={scaleValue}
                    onChange={(e) => setScaleValue(Number(e.target.value))}
                    className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-blue-500"
                  />
                  <GlassButton
                    onClick={() => handleAnswerSubmit(scaleValue)}
                    variant="primary"
                    className="w-full"
                  >
                    Submit Pain Score ({scaleValue})
                  </GlassButton>
                </div>
              )}
            </div>
          )
        )}
      </div>
    </GlassCard>
  );
};
