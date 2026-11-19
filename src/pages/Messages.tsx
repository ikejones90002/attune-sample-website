import { useEffect, useMemo, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Avatar } from '../components/Avatar';
import { DemoNote } from '../components/DemoNote';
import { EmptyState } from '../components/EmptyState';
import { VideoCallDialog } from '../components/VideoCallDialog';
import { SAMPLE_PROFILES } from '../data/profiles';
import { SAMPLE_REPLIES } from '../data/replies';
import { useAttune } from '../lib/api/AttuneApiProvider';
import {
  createDictation,
  dictationErrorNote,
  isDictationSupported,
  isReadAloudSupported,
  speakText,
  stopSpeaking,
} from '../lib/voice';
import type { VoiceRecognition } from '../lib/voice';
import type { ChatMessage, SampleProfile } from '../lib/types';
import './Messages.css';

type Profile = SampleProfile;

function lastMessage(messages: ChatMessage[] | undefined): ChatMessage | undefined {
  if (messages === undefined || messages.length === 0) return undefined;
  return messages[messages.length - 1];
}

function formatTime(iso: string): string {
  return new Date(iso).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
}

function ThreadList() {
  const [state] = useAttune();
  const navigate = useNavigate();

  const threads = state.matches
    .map((match) => SAMPLE_PROFILES.find((p) => p.id === match.profileId))
    .filter((p): p is Profile => p !== undefined);

  return (
    <div className="messages-page">
      <header className="page-header">
        <h1 className="page-title">Messages</h1>
      </header>
      {threads.length === 0 ? (
        <EmptyState
          title="No conversations yet"
          body="Match with someone to start chatting."
          actionLabel="Discover profiles"
          onAction={() => navigate('/swipe')}
        />
      ) : (
        <ul className="thread-list">
          {threads.map((profile) => {
            const last = lastMessage(state.messages[profile.id]);
            const preview =
              last === undefined
                ? 'Say hello to start chatting'
                : `${last.from === 'me' ? 'You' : profile.name}: ${last.text}`;
            return (
              <li key={profile.id}>
                <Link to={`/messages/${profile.id}`} className="thread-row">
                  <Avatar name={profile.name} gradient={profile.gradient} photo={profile.photo} size={56} />
                  <span className="thread-text">
                    <span className="thread-name">{profile.name}</span>
                    <span className="thread-preview">{preview}</span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

function ThreadView({ threadId }: { threadId: string }) {
  const [state, api] = useAttune();
  const navigate = useNavigate();
  const profile = SAMPLE_PROFILES.find((p) => p.id === threadId);
  const [draft, setDraft] = useState('');
  const [callOpen, setCallOpen] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);
  const replyTimer = useRef<number | undefined>(undefined);

  // Voice input (dictation) and read-aloud are feature-detected; the
  // controls are hidden when the browser does not support them.
  const dictationSupported = useMemo(() => isDictationSupported(), []);
  const readAloudSupported = useMemo(() => isReadAloudSupported(), []);
  const [listening, setListening] = useState(false);
  const [dictationNote, setDictationNote] = useState<string | null>(null);
  const recognitionRef = useRef<VoiceRecognition | null>(null);
  const draftBaseRef = useRef('');

  function stopDictation() {
    recognitionRef.current?.stop();
    recognitionRef.current = null;
    setListening(false);
  }

  function startDictation() {
    const recognition = createDictation();
    if (recognition === null) {
      setDictationNote('Voice input is not available in this browser — typing works the same.');
      return;
    }
    stopDictation();
    recognitionRef.current = recognition;
    recognition.continuous = false;
    recognition.interimResults = true;
    recognition.lang = navigator.language || 'en-US';
    draftBaseRef.current = draft.trim();
    let finalTranscript = '';
    recognition.onresult = (event) => {
      let interimTranscript = '';
      for (let i = event.resultIndex; i < event.results.length; i += 1) {
        const result = event.results[i];
        const alternative = result.item(0);
        const transcript = alternative === undefined ? '' : alternative.transcript;
        if (result.isFinal) {
          finalTranscript += transcript;
        } else {
          interimTranscript += transcript;
        }
      }
      const combined = `${finalTranscript}${interimTranscript}`.trim();
      const base = draftBaseRef.current;
      let next: string;
      if (combined === '') {
        next = base;
      } else if (base === '') {
        next = combined;
      } else {
        next = `${base} ${combined}`;
      }
      setDraft(next);
    };
    recognition.onerror = (event) => {
      setDictationNote(dictationErrorNote(event.error));
      recognitionRef.current = null;
      setListening(false);
    };
    recognition.onend = () => {
      recognitionRef.current = null;
      setListening(false);
    };
    try {
      recognition.start();
    } catch {
      setDictationNote('Voice input could not start — typing works the same.');
      recognitionRef.current = null;
      return;
    }
    setDictationNote(null);
    setListening(true);
  }

  // Stop any active dictation or speech when leaving the thread.
  useEffect(() => {
    return () => {
      recognitionRef.current?.stop();
      recognitionRef.current = null;
      stopSpeaking();
    };
  }, [threadId]);

  const messages = state.messages[threadId] ?? [];

  useEffect(() => {
    const el = listRef.current;
    if (el !== null) {
      el.scrollTop = el.scrollHeight;
    }
  }, [messages.length]);

  useEffect(() => {
    replyTimer.current = undefined;
    return () => {
      window.clearTimeout(replyTimer.current);
    };
  }, [threadId]);

  if (profile === undefined) {
    return (
      <div className="messages-page">
        <EmptyState title="Conversation not found" body="This conversation does not exist." />
        <p>
          <Link to="/messages" className="back-link">
            ← All conversations
          </Link>
        </p>
      </div>
    );
  }

  // Chatting is match-first: a thread only opens for someone the user has
  // matched with. A direct URL to anyone else's thread lands here instead
  // of opening a conversation.
  const isMatched = state.matches.some((match) => match.profileId === threadId);
  if (!isMatched) {
    return (
      <div className="messages-page">
        <EmptyState
          title={`You haven't matched with ${profile.name} yet`}
          body="You can only message people you've matched with. When you and someone like each other, they'll appear in your matches and you can start chatting."
          actionLabel="See your matches"
          onAction={() => navigate('/matches')}
        />
        <p>
          <Link to="/swipe" className="back-link">
            ← Discover profiles
          </Link>
        </p>
      </div>
    );
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    const trimmed = draft.trim();
    if (trimmed === '') return;
    stopDictation();
    void api.sendMessage(threadId, trimmed, 'me');
    setDraft('');
    window.clearTimeout(replyTimer.current);
    replyTimer.current = window.setTimeout(async () => {
      const bank = SAMPLE_REPLIES[threadId] ?? [];
      if (bank.length === 0) return;
      const fresh = await api.getState();
      const theirCount = (fresh.messages[threadId] ?? []).filter((m) => m.from === 'them').length;
      await api.sendMessage(threadId, bank[theirCount % bank.length], 'them');
    }, 1200);
  }

  return (
    <div className="messages-page">
      <header className="chat-header">
        <Link to="/messages" className="back-link">
          ← All conversations
        </Link>
        <Avatar name={profile.name} gradient={profile.gradient} photo={profile.photo} size={48} />
        <h1 className="page-title">{profile.name}</h1>
        <button
          type="button"
          className="btn-secondary video-call-button"
          aria-label={`Start a simulated video call with ${profile.name}`}
          onClick={() => setCallOpen(true)}
        >
          <span aria-hidden="true">📹</span> Video call
        </button>
      </header>
      <DemoNote text="Demo preview — conversations are simulated in your browser; nothing is sent anywhere." />
      <div
        ref={listRef}
        className="chat-window"
        role="log"
        aria-live="polite"
        aria-label={`Conversation with ${profile.name}`}
      >
        {messages.length === 0 ? (
          <p className="chat-empty">Say hello to start chatting.</p>
        ) : (
          <ol className="chat-list">
            {messages.map((message) => (
              <li
                key={message.id}
                className={message.from === 'me' ? 'msg msg-me' : 'msg msg-them'}
              >
                <span className="visually-hidden">
                  {message.from === 'me' ? 'You said' : `${profile.name} said`}:
                </span>
                <span className="msg-body">
                  <span>{message.text}</span>
                  {message.from === 'them' && readAloudSupported && (
                    <button
                      type="button"
                      className="msg-speak"
                      aria-label={`Read ${profile.name}’s message aloud`}
                      onClick={() => speakText(message.text)}
                    >
                      <span aria-hidden="true">🔊</span>
                    </button>
                  )}
                </span>
                <time className="msg-time" dateTime={message.at}>
                  {formatTime(message.at)}
                </time>
              </li>
            ))}
          </ol>
        )}
      </div>
      <form className="composer" onSubmit={handleSubmit}>
        <input
          type="text"
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          aria-label={`Message ${profile.name}`}
          placeholder={`Message ${profile.name}…`}
        />
        {dictationSupported && (
          <button
            type="button"
            className={`dictation-button ${listening ? 'btn-primary' : 'btn-secondary'}`}
            aria-pressed={listening}
            aria-label={
              listening
                ? 'Stop voice input'
                : `Dictate a message to ${profile.name} using your microphone`
            }
            onClick={listening ? stopDictation : startDictation}
          >
            <span aria-hidden="true">{listening ? '■' : '🎙'}</span>
          </button>
        )}
        <button type="submit" className="btn-primary">
          Send
        </button>
      </form>
      {dictationNote !== null && (
        <p className="dictation-note" role="status">
          {dictationNote}
        </p>
      )}
      {callOpen && (
        <VideoCallDialog
          profile={profile}
          selfName={state.profile?.name ?? ''}
          onClose={() => setCallOpen(false)}
        />
      )}
    </div>
  );
}

export function Messages() {
  const { id } = useParams();
  return id === undefined ? <ThreadList /> : <ThreadView threadId={id} />;
}
