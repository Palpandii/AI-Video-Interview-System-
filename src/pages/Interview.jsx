import { useState, useRef, useEffect, useCallback } from 'react';
import { useNavigate }  from 'react-router-dom';
import useInterview    from '../hooks/useInterview';
import QuestionCard    from '../components/QuestionCard';

export default function Interview() {
  const navigate = useNavigate();
  const {
    interview, questions, currentIdx,
    currentQuestion, isLastQuestion,
    loading, submitAnswer, nextQuestion, completeInterview,
  } = useInterview();

  const videoRef    = useRef(null);
  const streamRef   = useRef(null);
  const recognRef   = useRef(null);
  const mediaRecRef = useRef(null);
  const chunksRef   = useRef([]);
  const timerRef    = useRef(null);
  // FIX #2: stable ref to stopRecording to avoid stale closure in setInterval
  const stopRef     = useRef(null);

  const [recording,  setRecording]  = useState(false);
  const [transcript, setTranscript] = useState('');
  const [timer,      setTimer]      = useState(90);
  const [camReady,   setCamReady]   = useState(false);

  const stopCamera = useCallback(() => {
    streamRef.current?.getTracks().forEach(t => t.stop());
  }, []);

  // FIX #2 + #4: stopRecording defined with useCallback so stopRef stays stable
  const stopRecording = useCallback(() => {
    setRecording(false);
    clearInterval(timerRef.current);
    // Speech recognition
    if (recognRef.current) {
      try { recognRef.current.stop(); } catch { /* ignore if already stopped */ }
    }
    // FIX #4: null-check before stopping MediaRecorder
    if (mediaRecRef.current && mediaRecRef.current.state !== 'inactive') {
      try { mediaRecRef.current.stop(); } catch { /* ignore */ }
    }
  }, []);

  // Keep stopRef in sync with latest stopRecording
  useEffect(() => { stopRef.current = stopRecording; }, [stopRecording]);

  // FIX #5: navigate added to dependency array
  useEffect(() => {
    if (!interview) { navigate('/setup'); return; }
    initCamera();
    return () => {
      stopCamera();
      clearInterval(timerRef.current);
    };
  }, [interview, navigate, stopCamera]); // FIX #5

  // FIX #2: timer calls stopRef.current() — always gets latest stopRecording
  useEffect(() => {
    if (!recording) { clearInterval(timerRef.current); return; }
    timerRef.current = setInterval(() => {
      setTimer(t => {
        if (t <= 1) {
          stopRef.current?.(); // FIX #2: never stale
          return 90;
        }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(timerRef.current);
  }, [recording]);

  async function initCamera() {
    try {
      const stream = await navigator.mediaDevices
        .getUserMedia({ video: true, audio: true });
      streamRef.current = stream;
      if (videoRef.current) videoRef.current.srcObject = stream;
      setCamReady(true);
    } catch {
      setCamReady(false); // fallback: speech-only mode
    }
  }

  function startRecording() {
    setTranscript('');
    setRecording(true);
    setTimer(90);

    // Web Speech API
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SR) {
      const rec          = new SR();
      rec.continuous      = true;
      rec.lang            = 'en-US';
      rec.interimResults  = true;
      rec.onresult = (e) => {
        let text = '';
        for (let i = 0; i < e.results.length; i++) {
          text += e.results[i][0].transcript + ' ';
        }
        setTranscript(text.trim());
      };
      rec.onerror = () => {}; // silent fail
      rec.start();
      recognRef.current = rec;
    }

    // FIX #4: Check MediaRecorder availability before using it
    if (streamRef.current && typeof MediaRecorder !== 'undefined') {
      try {
        chunksRef.current = [];
        const mr = new MediaRecorder(streamRef.current);
        mr.ondataavailable = e => {
          if (e.data.size > 0) chunksRef.current.push(e.data);
        };
        mr.start(1000);
        mediaRecRef.current = mr;
      } catch {
        mediaRecRef.current = null; // FIX #4: reset on failure
      }
    }
  }

  const handleNext = async () => {
    if (!transcript.trim()) { alert('Please record your answer first!'); return; }
    const result = await submitAnswer(transcript);
    if (!result?.success) { alert(result?.error || 'Failed to submit answer!'); return; }
    if (isLastQuestion) {
      stopCamera();
      await completeInterview();
      navigate('/analysis');
    } else {
      nextQuestion();
      setTranscript('');
      setTimer(90);
    }
  };

  if (!interview) return <div className="spinner" />;

  return (
    <div className="page" style={{ maxWidth: '700px' }}>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
        <div>
          <h2 style={{ fontWeight: '800', fontSize: '18px' }}>{interview.jobRole}</h2>
          <p style={{ color: '#64748b', fontSize: '12px' }}>{interview.category} Interview</p>
        </div>
        {recording && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', background: '#ef444420', border: '1px solid #ef444440', borderRadius: '99px', padding: '6px 14px' }}>
            <span className="recording-pulse"
              style={{ width: '8px', height: '8px', background: '#ef4444', borderRadius: '50%', display: 'block' }} />
            <span style={{ color: '#f87171', fontSize: '13px', fontWeight: '700' }}>{timer}s</span>
          </div>
        )}
      </div>

      <div style={{ borderRadius: '16px', overflow: 'hidden', background: '#111827', aspectRatio: '16/9', marginBottom: '14px', position: 'relative', border: '1px solid #1f2937' }}>
        <video ref={videoRef} autoPlay muted playsInline
          style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
        {!camReady && (
          <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
            <span style={{ fontSize: '36px' }}>🎙️</span>
            <p style={{ color: '#64748b', fontSize: '13px' }}>Speech-only mode (no camera)</p>
          </div>
        )}
      </div>

      <QuestionCard
        question={currentQuestion}
        current={currentIdx + 1}
        total={questions.length}
        category={interview.category}
      />

      <div style={{
        background: '#0d1117',
        border: `1px solid ${recording ? '#ef444450' : '#1f2937'}`,
        borderRadius: '12px', padding: '14px', minHeight: '90px',
        marginBottom: '16px', fontSize: '13px', lineHeight: '1.65',
        color: transcript ? '#e2e8f0' : '#475569', transition: 'border-color .3s',
      }}>
        {recording && !transcript
          ? <span style={{ color: '#ef4444' }}>🔴 Listening to your answer...</span>
          : transcript || 'Your spoken answer will appear here in real-time...'
        }
      </div>

      <div style={{ display: 'flex', gap: '10px' }}>
        {!recording ? (
          <button className="btn btn-danger" onClick={startRecording}
            style={{ flex: 1, padding: '15px', fontSize: '14px' }}>
            🔴 Start Recording
          </button>
        ) : (
          <button className="btn btn-secondary" onClick={stopRecording}
            style={{ flex: 1, padding: '15px', fontSize: '14px' }}>
            ⏹ Stop Recording
          </button>
        )}
        <button className="btn btn-primary" onClick={handleNext}
          disabled={loading || recording || !transcript.trim()}
          style={{ flex: 1, padding: '15px', fontSize: '14px' }}>
          {loading ? 'AI Analyzing...' : isLastQuestion ? 'Finish Interview ✓' : 'Next Question →'}
        </button>
      </div>

    </div>
  );
}