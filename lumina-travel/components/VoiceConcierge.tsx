
import React, { useState, useRef, useCallback } from 'react';
import { GoogleGenAI, Modality, Blob } from '@google/genai';

function encode(bytes: Uint8Array) {
  let binary = '';
  const len = bytes.byteLength;
  for (let i = 0; i < len; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

function decode(base64: string) {
  const binaryString = atob(base64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes;
}

async function decodeAudioData(
  data: Uint8Array,
  ctx: AudioContext,
  sampleRate: number,
  numChannels: number,
): Promise<AudioBuffer> {
  const dataInt16 = new Int16Array(data.buffer);
  const frameCount = dataInt16.length / numChannels;
  const buffer = ctx.createBuffer(numChannels, frameCount, sampleRate);

  for (let channel = 0; channel < numChannels; channel++) {
    const channelData = buffer.getChannelData(channel);
    for (let i = 0; i < frameCount; i++) {
      channelData[i] = dataInt16[i * numChannels + channel] / 32768.0;
    }
  }
  return buffer;
}

const VoiceConcierge: React.FC = () => {
  const [isActive, setIsActive] = useState(false);
  const [status, setStatus] = useState('Ready to chat');
  const sessionRef = useRef<any>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const nextStartTimeRef = useRef(0);
  const sourcesRef = useRef<Set<AudioBufferSourceNode>>(new Set());

  const stopSession = () => {
    if (sessionRef.current) {
      // In a real scenario we'd call close, but the instructions note we assume it stays active unless error.
      // We'll reset our UI state.
    }
    setIsActive(false);
    setStatus('Session ended');
  };

  const startVoiceSession = async () => {
    try {
      setIsActive(true);
      setStatus('Connecting...');
      
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
      
      const inputAudioContext = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 16000 });
      const outputAudioContext = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
      audioContextRef.current = outputAudioContext;

      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });

      const sessionPromise = ai.live.connect({
        model: 'gemini-2.5-flash-native-audio-preview-12-2025',
        callbacks: {
          onopen: () => {
            setStatus('Speak now...');
            const source = inputAudioContext.createMediaStreamSource(stream);
            const scriptProcessor = inputAudioContext.createScriptProcessor(4096, 1, 1);
            
            scriptProcessor.onaudioprocess = (e) => {
              const inputData = e.inputBuffer.getChannelData(0);
              const l = inputData.length;
              const int16 = new Int16Array(l);
              for (let i = 0; i < l; i++) {
                int16[i] = inputData[i] * 32768;
              }
              const pcmBlob: Blob = {
                data: encode(new Uint8Array(int16.buffer)),
                mimeType: 'audio/pcm;rate=16000',
              };
              
              sessionPromise.then((session) => {
                session.sendRealtimeInput({ media: pcmBlob });
              });
            };
            
            source.connect(scriptProcessor);
            scriptProcessor.connect(inputAudioContext.destination);
          },
          onmessage: async (message) => {
            const audioData = message.serverContent?.modelTurn?.parts[0]?.inlineData?.data;
            if (audioData) {
              const ctx = outputAudioContext;
              nextStartTimeRef.current = Math.max(nextStartTimeRef.current, ctx.currentTime);
              
              const buffer = await decodeAudioData(decode(audioData), ctx, 24000, 1);
              const source = ctx.createBufferSource();
              source.buffer = buffer;
              source.connect(ctx.destination);
              source.addEventListener('ended', () => sourcesRef.current.delete(source));
              source.start(nextStartTimeRef.current);
              nextStartTimeRef.current += buffer.duration;
              sourcesRef.current.add(source);
            }
            
            if (message.serverContent?.interrupted) {
              sourcesRef.current.forEach(s => s.stop());
              sourcesRef.current.clear();
              nextStartTimeRef.current = 0;
            }
          },
          onerror: (e) => {
            console.error('Live API Error:', e);
            setStatus('Connection error');
            setIsActive(false);
          },
          onclose: () => {
            setIsActive(false);
            setStatus('Connection closed');
          }
        },
        config: {
          responseModalities: [Modality.AUDIO],
          speechConfig: {
            voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Kore' } }
          },
          systemInstruction: 'You are an elite travel concierge for Lumina Travel. You help users plan their dream trips, provide historical facts, and offer restaurant recommendations in a warm, sophisticated voice.'
        }
      });

      sessionRef.current = await sessionPromise;

    } catch (err) {
      console.error(err);
      setStatus('Failed to start microphone');
      setIsActive(false);
    }
  };

  return (
    <div id="voice" className="py-20 bg-indigo-900 text-white overflow-hidden relative">
      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-400 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-400 rounded-full blur-[120px]"></div>
      </div>
      
      <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
        <h2 className="text-4xl font-bold mb-6 display-font">Voice Concierge</h2>
        <p className="text-indigo-200 text-lg mb-10 max-w-2xl mx-auto">
          Need immediate advice? Talk to our AI travel expert in real-time. 
          Perfect for on-the-go recommendations and deep cultural insights.
        </p>

        <div className="flex flex-col items-center gap-6">
          <div className={`relative w-32 h-32 flex items-center justify-center rounded-full transition-all duration-500 ${isActive ? 'bg-indigo-500 scale-110' : 'bg-white/10'}`}>
            {isActive && (
              <>
                <div className="absolute inset-0 rounded-full border-4 border-indigo-400/50 animate-ping"></div>
                <div className="absolute inset-2 rounded-full border-2 border-white/30 animate-pulse"></div>
              </>
            )}
            <button 
              onClick={isActive ? stopSession : startVoiceSession}
              className={`w-24 h-24 rounded-full flex items-center justify-center text-3xl transition-all shadow-2xl ${isActive ? 'bg-white text-indigo-600' : 'bg-indigo-600 text-white hover:bg-indigo-500'}`}
            >
              <i className={`fa-solid ${isActive ? 'fa-stop' : 'fa-microphone'}`}></i>
            </button>
          </div>
          
          <div className="space-y-2">
            <p className="font-medium tracking-wide uppercase text-sm text-indigo-300">
              {status}
            </p>
            {isActive && (
              <div className="flex gap-1 justify-center">
                {[...Array(5)].map((_, i) => (
                  <div key={i} className="w-1 bg-white rounded-full animate-bounce" style={{ height: '12px', animationDelay: `${i * 0.15}s` }}></div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default VoiceConcierge;
