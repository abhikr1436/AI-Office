import React, { useState } from 'react';
import { Send, Sparkles, AlertCircle, RefreshCw } from 'lucide-react';

interface BoardroomProps {
  onSendDirective: (text: string) => Promise<void>;
  isProcessing: boolean;
  agents: any[];
}

export const Boardroom: React.FC<BoardroomProps> = ({ onSendDirective, isProcessing, agents }) => {
  const [directiveText, setDirectiveText] = useState('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!directiveText.trim()) return;
    setErrorMessage(null);
    try {
      await onSendDirective(directiveText);
      setDirectiveText('');
    } catch (err: any) {
      setErrorMessage(err.message || 'Failed to submit directive.');
    }
  };

  const templates = [
    {
      title: "📝 Write Superposition Blog",
      text: "Write a detailed blog post explaining quantum superposition in simple terms for quantumqbit.in. Optimize it for SEO keywords."
    },
    {
      title: "🐦 Twitter Thread Promo",
      text: "Draft a Twitter thread promoting our offline-first PDF Compressor utility. Highlight user data safety."
    },
    {
      title: "🔍 Page SEO Review",
      text: "Audit the on-page SEO factors of our landing page. Check image alt tags and headings."
    },
    {
      title: "💼 Hire React Developer Job",
      text: "Draft a job description for a remote Frontend Developer specializing in React and WebAssembly to expand our utility tools."
    }
  ];

  return (
    <div className="animate-fade-in" style={styles.container}>
      <div style={styles.grid}>
        
        {/* Mandate Board */}
        <div style={styles.leftCol} className="glass-panel">
          <div style={styles.header}>
            <Sparkles size={20} style={{ color: 'var(--primary)' }} />
            <h2 style={{ fontSize: '1.4rem' }}>Board of Directors boardroom</h2>
          </div>
          
          <p style={styles.text}>
            You sit at the head of the boardroom. Submit directives here to command the AI company. 
            <strong> Sophia (CEO)</strong> and <strong>Alex (Manager)</strong> will parse your objectives, 
            delegate task items to departments, and automate execution.
          </p>

          <form onSubmit={handleSubmit} style={styles.form}>
            <textarea
              style={styles.textarea}
              value={directiveText}
              onChange={(e) => setDirectiveText(e.target.value)}
              placeholder="e.g. Write an educational blog article on the benefits of local image studio converters, and post it to our blogs page..."
              required
            />

            {errorMessage && (
              <div style={styles.errorBox}>
                <AlertCircle size={16} />
                <span>{errorMessage}</span>
              </div>
            )}

            <button type="submit" className="btn btn-primary" disabled={isProcessing} style={{ alignSelf: 'flex-start' }}>
              {isProcessing ? (
                <>
                  <RefreshCw className="spin" size={16} />
                  Manager Parsing Directive...
                </>
              ) : (
                <>
                  <Send size={16} />
                  Issue Board Directive
                </>
              )}
            </button>
          </form>

          <div style={styles.templatesGroup}>
            <h4 style={styles.subHeader}>Quick Directive Presets</h4>
            <div style={styles.presetsList}>
              {templates.map((t, idx) => (
                <div
                  key={idx}
                  onClick={() => setDirectiveText(t.text)}
                  style={styles.presetCard}
                  className="glass-panel-hover"
                >
                  <strong>{t.title}</strong>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Listening Agents Hologram */}
        <div style={styles.rightCol} className="glass-panel">
          <h3 style={styles.sidebarHeader}>Boardroom Attendance</h3>
          <div style={styles.agentsAttendees}>
            {agents.map((a) => (
              <div key={a.name} style={styles.attendeeRow}>
                <span style={styles.attendeeAvatar}>{a.avatar}</span>
                <div>
                  <div style={styles.attendeeName}>{a.name}</div>
                  <div style={styles.attendeeRole}>{a.role}</div>
                </div>
                <span style={{
                  ...styles.attendeeStatusBadge,
                  color: a.status !== 'Idle' ? 'var(--primary)' : 'var(--text-muted)'
                }}>
                  {a.status !== 'Idle' ? 'Listening...' : 'Ready'}
                </span>
              </div>
            ))}
          </div>
          <div style={styles.holoBar}></div>
        </div>

      </div>
    </div>
  );
};

// Help helper

const styles = {
  container: {
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '30px',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: '1fr 340px',
    gap: '30px',
  },
  leftCol: {
    padding: '30px',
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '20px',
  },
  header: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    borderBottom: '1px solid var(--border-glass)',
    paddingBottom: '15px',
  },
  text: {
    fontSize: '0.95rem',
    color: 'var(--text-secondary)',
    lineHeight: '1.6',
  },
  form: {
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '15px',
  },
  textarea: {
    width: '100%',
    height: '140px',
    background: 'rgba(0,0,0,0.2)',
    border: '1px solid var(--border-glass)',
    borderRadius: 'var(--radius-sm)',
    padding: '16px',
    color: '#fff',
    fontSize: '0.95rem',
    outline: 'none',
    resize: 'none' as const,
    fontFamily: 'var(--font-sans)',
    lineHeight: '1.5',
    '&:focus': {
      borderColor: 'var(--primary)',
    }
  },
  errorBox: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    padding: '12px 16px',
    background: 'rgba(239, 68, 68, 0.1)',
    border: '1px solid var(--danger)',
    borderRadius: 'var(--radius-sm)',
    color: '#fecaca',
    fontSize: '0.88rem',
  },
  templatesGroup: {
    marginTop: '10px',
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '12px',
  },
  subHeader: {
    fontSize: '0.9rem',
    fontWeight: 600,
    color: 'var(--text-primary)',
  },
  presetsList: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '12px',
  },
  presetCard: {
    padding: '12px 16px',
    background: 'rgba(255,255,255,0.02)',
    border: '1px solid var(--border-glass)',
    borderRadius: 'var(--radius-sm)',
    cursor: 'pointer',
    fontSize: '0.82rem',
    color: 'var(--text-secondary)',
    textAlign: 'center' as const,
    transition: 'var(--trans-fast)',
  },
  rightCol: {
    padding: '24px',
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '20px',
    position: 'relative' as const,
    overflow: 'hidden',
  },
  sidebarHeader: {
    fontSize: '1.1rem',
    borderBottom: '1px solid var(--border-glass)',
    paddingBottom: '12px',
  },
  agentsAttendees: {
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '16px',
    zIndex: 2,
  },
  attendeeRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    fontSize: '0.85rem',
  },
  attendeeAvatar: {
    fontSize: '1.3rem',
    background: 'rgba(255, 255, 255, 0.03)',
    width: '32px',
    height: '32px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    border: '1px solid var(--border-glass)',
  },
  attendeeName: {
    fontWeight: 600,
    color: 'var(--text-primary)',
  },
  attendeeRole: {
    fontSize: '0.75rem',
    color: 'var(--text-muted)',
  },
  attendeeStatusBadge: {
    marginLeft: 'auto',
    fontSize: '0.75rem',
    fontWeight: 500,
  },
  holoBar: {
    position: 'absolute' as const,
    bottom: 0,
    left: 0,
    right: 0,
    height: '4px',
    background: 'linear-gradient(90deg, transparent, var(--primary), transparent)',
    boxShadow: '0 0 12px var(--primary)',
    animation: 'pulseGlow 2s infinite',
  }
};
