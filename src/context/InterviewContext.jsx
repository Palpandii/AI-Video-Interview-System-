import { createContext, useContext, useState, useCallback } from 'react';
import { interviewAPI, answerAPI } from '../services/api';

const InterviewContext = createContext(null);

// ── InterviewProvider — wraps the app in App.jsx ──────
// ALL pages (Setup, Interview, Analysis) read from this
// single shared state instance.
export function InterviewProvider({ children }) {

  const [interview,  setInterview]  = useState(null);
  const [questions,  setQuestions]  = useState([]);
  const [answers,    setAnswers]    = useState([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [loading,    setLoading]    = useState(false);
  const [error,      setError]      = useState(null);

  // POST /api/interviews → { jobRole, category }
  const startInterview = useCallback(async (jobRole, category) => {
    setLoading(true);
    setError(null);
    try {
      const res  = await interviewAPI.start({ jobRole, category });
      const data = res.data;
      // Line 25 — ADD THIS
      console.log('Questions received:', data.questions);
     // console.log('🚀 Interview response:', JSON.stringify(data, null, 2));
      setInterview({ id: data.id, jobRole: data.jobRole, category: data.category, status: data.status });
      setQuestions(data.questions || data.questionsList || []);
      setAnswers([]);
      setCurrentIdx(0);
      return { success: true, interviewId: data.id };
    } catch (err) {
      const msg = err.response?.data?.message || 'Failed to start interview';
      setError(msg);
      return { success: false, error: msg };
    } finally {
      setLoading(false);
    }
  }, []);

  // POST /api/answers → AI analysis → scores saved
  const submitAnswer = useCallback(async (transcript) => {
    if (!interview || !questions || questions.length === 0) {
      return { success: false, error: 'No active interview or question' };
    }
    setLoading(true);
    setError(null);
    try {
      const res = await answerAPI.submit({
        interviewId: interview.id,
        question:    questions[currentIdx],
        transcript,
        category:    interview.category,
      });
      setAnswers(prev => [
        ...prev,
        { question: questions[currentIdx], transcript, ...res.data },
      ]);
      return { success: true, data: res.data };
    } catch (err) {
      const msg = err.response?.data?.message || 'Failed to submit answer';
      setError(msg);
      return { success: false, error: msg };
    } finally {
      setLoading(false);
    }
  }, [interview, questions, currentIdx]);

  const nextQuestion = useCallback(() => {
    if (currentIdx < questions.length - 1) {
      setCurrentIdx(i => i + 1);
      return { hasMore: true };
    }
    return { hasMore: false };
  }, [currentIdx, questions.length]);

  // PUT /api/interviews/{id}/complete
  const completeInterview = useCallback(async () => {
    if (!interview) return { success: false };
    setLoading(true);
    try {
      const res = await interviewAPI.complete(interview.id);
      setInterview(prev => ({ ...prev, ...res.data }));
      return { success: true, data: res.data };
    } catch {
      return { success: false };
    } finally {
      setLoading(false);
    }
  }, [interview]);

  const reset = useCallback(() => {
    setInterview(null);
    setQuestions([]);
    setAnswers([]);
    setCurrentIdx(0);
    setError(null);
  }, []);

  const currentQuestion = questions[currentIdx] ?? null;
  const isLastQuestion  = questions.length > 0 && currentIdx === questions.length - 1;
  const progress        = questions.length
    ? ((currentIdx + 1) / questions.length) * 100
    : 0;

  const value = {
    interview, questions, answers, currentIdx, loading, error,
    currentQuestion, isLastQuestion, progress,
    startInterview, submitAnswer, nextQuestion, completeInterview, reset,
  };

  return (
    <InterviewContext.Provider value={value}>
      {children}
    </InterviewContext.Provider>
  );
}

export const useInterviewContext = () => {
  const ctx = useContext(InterviewContext);
  if (!ctx) throw new Error('useInterviewContext must be inside InterviewProvider');
  return ctx;
};