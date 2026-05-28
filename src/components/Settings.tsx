import React, { useState } from 'react';
import { Save, Folder, Key, ShieldCheck, RefreshCw } from 'lucide-react';

interface Config {
  websitePath: string;
  deepseekKey: string;
  openaiKey?: string;
  automationIntervalMinutes: number;
  isAutomationActive: boolean;
}

interface SettingsProps {
  config: Config;
  onUpdateConfig: (newConfig: Partial<Config>) => Promise<void>;
}

export const Settings: React.FC<SettingsProps> = ({ config, onUpdateConfig }) => {
  const [pathInput, setPathInput] = useState(config.websitePath);
  const [keyInput, setKeyInput] = useState(config.deepseekKey || config.openaiKey || '');
  const [automationInput, setAutomationInput] = useState(config.isAutomationActive || false);
  const [isSaving, setIsSaving] = useState(false);
  const [saveStatus, setSaveStatus] = useState<string | null>(null);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    setSaveStatus(null);
    try {
      await onUpdateConfig({
        websitePath: pathInput,
        deepseekKey: keyInput,
        isAutomationActive: automationInput
      });
      setSaveStatus('Settings updated successfully!');
      setTimeout(() => setSaveStatus(null), 3000);
    } catch (err: any) {
      setSaveStatus('Error saving settings: ' + err.message);
    } finally {
      setIsSaving(false);
    }
  };

  const getMaskedKey = (key: string) => {
    if (!key) return 'Not set';
    if (key.length <= 10) return 'Invalid Key';
    return `${key.slice(0, 5)}...${key.slice(-4)}`;
  };

  return (
    <div className="animate-fade-in" style={styles.container}>
      <div style={styles.card} className="glass-panel">
        <h2 style={styles.header}>
          <ShieldCheck size={22} style={{ color: 'var(--primary)' }} />
          AI Virtual Company Config
        </h2>
        
        <form onSubmit={handleSave} style={styles.form}>
          <div style={styles.formGroup}>
            <label style={styles.label}>
              <Key size={14} /> Deepseek API Key
            </label>
            <input
              type="password"
              style={styles.input}
              value={keyInput}
              onChange={(e) => setKeyInput(e.target.value)}
              placeholder="sk-d98..."
            />
            <small style={styles.help}>
              Currently configured key: <strong style={{ color: 'var(--primary)' }}>{getMaskedKey(config.deepseekKey || config.openaiKey || '')}</strong>. 
              This key is used locally by the backend to trigger Deepseek Chat (deepseek-chat) operations.
            </small>
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>
              <Folder size={14} /> Local Website Path
            </label>
            <input
              type="text"
              style={styles.input}
              value={pathInput}
              onChange={(e) => setPathInput(e.target.value)}
              placeholder="e.g. F:/Codes/web-app/quantum-qbit"
              required
            />
            <small style={styles.help}>
              Absolute folder location containing the <code>quantum-qbit</code> project. 
              The DevOps agent will run builds and write blog JSON database changes here.
            </small>
          </div>
          <div style={styles.formGroupCheck}>
            <label style={styles.labelCheck}>
              <input
                type="checkbox"
                checked={automationInput}
                onChange={(e) => setAutomationInput(e.target.checked)}
                style={styles.checkbox}
              />
              Enable Autonomous Background Loop (No Presence Mode)
            </label>
            <small style={styles.help}>
              When enabled, the agents will automatically run cycles every 2 minutes. If idle, Marketing will occasionally brainstorm new blog articles to improve Google keywords without your presence.
            </small>
          </div>

          {saveStatus && (
            <div style={{
              ...styles.alert,
              background: saveStatus.includes('Error') ? 'rgba(239, 68, 110, 0.1)' : 'rgba(16, 185, 129, 0.1)',
              borderColor: saveStatus.includes('Error') ? 'var(--danger)' : 'var(--success)',
              color: saveStatus.includes('Error') ? '#fca5a5' : '#a7f3d0'
            }}>
              {saveStatus}
            </div>
          )}

          <button type="submit" className="btn btn-primary" disabled={isSaving} style={{ alignSelf: 'flex-start' }}>
            {isSaving ? <RefreshCw size={16} className="spin" /> : <Save size={16} />}
            {isSaving ? 'Saving Configurations...' : 'Save Settings'}
          </button>
        </form>
      </div>

      <div style={styles.card} className="glass-panel">
        <h3 style={{ ...styles.header, fontSize: '1.2rem', marginBottom: '15px' }}>Hostinger Deployment Reference</h3>
        <p style={styles.text}>
          Your production website <strong>quantumqbit.in</strong> is hosted on Hostinger. 
          The backend is configured to publish updates directly to your local workspace, which syncs to Hostinger via Git or FTP.
        </p>
        <div style={styles.systemBox}>
          <div style={styles.systemLine}><strong>Website Domain:</strong> <a href="https://quantumqbit.in" target="_blank" rel="noreferrer" style={{ color: 'var(--primary)', textDecoration: 'none' }}>quantumqbit.in</a></div>
          <div style={styles.systemLine}><strong>Blog Database File:</strong> <code>{pathInput}/public/api/data/blogs.json</code></div>
          <div style={styles.systemLine}><strong>Local Dev server:</strong> <code>http://localhost:5173</code></div>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '30px',
  },
  card: {
    padding: '30px',
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '20px',
  },
  header: {
    fontSize: '1.5rem',
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    borderBottom: '1px solid var(--border-glass)',
    paddingBottom: '15px',
  },
  form: {
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '20px',
  },
  formGroup: {
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '8px',
  },
  label: {
    fontSize: '0.9rem',
    fontWeight: 600,
    color: 'var(--text-primary)',
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
  },
  formGroupCheck: {
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '6px',
    marginTop: '8px',
    marginBottom: '10px',
  },
  labelCheck: {
    fontSize: '0.92rem',
    fontWeight: 600,
    color: 'var(--text-primary)',
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    cursor: 'pointer',
  },
  checkbox: {
    width: '18px',
    height: '18px',
    cursor: 'pointer',
    accentColor: 'var(--primary)',
  },
  input: {
    background: 'rgba(0,0,0,0.2)',
    border: '1px solid var(--border-glass)',
    padding: '12px 16px',
    borderRadius: 'var(--radius-sm)',
    color: '#fff',
    fontSize: '0.95rem',
    outline: 'none',
    fontFamily: 'var(--font-sans)',
  },
  help: {
    fontSize: '0.8rem',
    color: 'var(--text-secondary)',
    lineHeight: '1.4',
  },
  alert: {
    padding: '12px 16px',
    borderRadius: 'var(--radius-sm)',
    border: '1px solid',
    fontSize: '0.9rem',
  },
  text: {
    color: 'var(--text-secondary)',
    fontSize: '0.95rem',
    lineHeight: '1.6',
  },
  systemBox: {
    background: 'rgba(0,0,0,0.15)',
    border: '1px solid var(--border-glass)',
    borderRadius: 'var(--radius-sm)',
    padding: '16px',
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '10px',
    fontSize: '0.85rem',
  },
  systemLine: {
    color: 'var(--text-secondary)',
    code: {
      background: 'rgba(255,255,255,0.06)',
      padding: '2px 6px',
      borderRadius: '4px',
      color: 'var(--primary)',
    }
  }
};
