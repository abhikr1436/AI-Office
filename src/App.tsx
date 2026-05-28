import { useState, useEffect } from 'react';
import { Users, MessageSquare, KanbanSquare, Sparkles, Search, Settings as SettingsIcon, RefreshCw, Layers } from 'lucide-react';
import { OrgChart } from './components/OrgChart';
import { WorkspaceChat } from './components/WorkspaceChat';
import { KanbanBoard } from './components/KanbanBoard';
import { Boardroom } from './components/Boardroom';
import { SeoDashboard } from './components/SeoDashboard';
import { Settings } from './components/Settings';

const API_BASE = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1' ? '' : 'http://localhost:3001';

export default function App() {
  const [activeTab, setActiveTab] = useState<'org' | 'chat' | 'tasks' | 'boardroom' | 'seo' | 'settings'>('boardroom');
  
  // Dashboard States
  const [config, setConfig] = useState<any>(null);
  const [agents, setAgents] = useState<any[]>([]);
  const [tasks, setTasks] = useState<any[]>([]);
  const [chatLogs, setChatLogs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Automation / execution load states
  const [runLoopLoading, setRunLoopLoading] = useState(false);
  const [boardroomProcessing, setBoardroomProcessing] = useState(false);
  const [selectedTaskId, setSelectedTaskId] = useState<string | null>(null);

  // Fetch full dashboard state
  const fetchDashboardData = async (showLoading = false) => {
    if (showLoading) setLoading(true);
    try {
      const response = await fetch(`${API_BASE}/api/dashboard`);
      if (response.ok) {
        const data = await response.json();
        setConfig(data.config || {});
        setAgents(data.agents || []);
        setTasks(data.tasks || []);
        setChatLogs(data.chatLogs || []);
        setErrorMsg(null);
      } else {
        setErrorMsg('Failed to read status data from AI Office server.');
      }
    } catch (err: any) {
      setErrorMsg('Cannot connect to local Express backend server (port 3001). Ensure backend server is running.');
    } finally {
      if (showLoading) setLoading(false);
    }
  };

  // Initial fetch + background syncing (every 4 seconds)
  useEffect(() => {
    fetchDashboardData(true);
    const interval = setInterval(() => {
      fetchDashboardData(false);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  // Update Settings
  const handleUpdateConfig = async (newConfig: any) => {
    try {
      const response = await fetch(`${API_BASE}/api/config`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newConfig)
      });
      if (response.ok) {
        await fetchDashboardData(false);
      } else {
        throw new Error('Failed to update config.');
      }
    } catch (err: any) {
      console.error(err);
      throw err;
    }
  };

  // Send workspace chat message
  const handleSendMessage = async (text: string) => {
    try {
      const response = await fetch(`${API_BASE}/api/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sender: 'Board',
          text
        })
      });
      if (response.ok) {
        await fetchDashboardData(false);
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Submit boardroom mandate directive
  const handleSendDirective = async (text: string) => {
    setBoardroomProcessing(true);
    try {
      const response = await fetch(`${API_BASE}/api/boardroom/submit`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ directive: text })
      });
      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.error || 'Failed to submit directive');
      }
      await fetchDashboardData(false);
    } catch (err: any) {
      console.error(err);
      throw err;
    } finally {
      setBoardroomProcessing(false);
    }
  };

  // Trigger next step of the agent state machine loop
  const handleTriggerAgentLoop = async () => {
    setRunLoopLoading(true);
    try {
      const response = await fetch(`${API_BASE}/api/agent-loop`, {
        method: 'POST'
      });
      if (response.ok) {
        await fetchDashboardData(false);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setRunLoopLoading(false);
    }
  };

  // Manually override/update task status
  const handleUpdateTaskStatus = async (id: string, newStatus: string) => {
    try {
      const response = await fetch(`${API_BASE}/api/tasks/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus })
      });
      if (response.ok) {
        await fetchDashboardData(false);
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Trigger SEO audit check
  const handleTriggerAudit = async () => {
    const response = await fetch(`${API_BASE}/api/seo-audit`);
    if (!response.ok) {
      const errData = await response.json();
      throw new Error(errData.error || 'SEO scan failed');
    }
    return response.json();
  };

  // Link view handler to auto-jump from chat to Kanban task card modal
  const handleViewTask = (id: string) => {
    setSelectedTaskId(id);
    setActiveTab('tasks');
  };

  const getActiveTaskCount = () => {
    return tasks.filter(t => t.status !== 'completed').length;
  };

  return (
    <div className="dashboard-layout">
      {/* Sidebar navigation */}
      <aside className="sidebar">
        <div className="sidebar-logo">
          <Layers style={{ color: 'var(--primary)' }} size={24} />
          <span className="logo-glow">Quantum Qbit</span>
        </div>

        <nav className="sidebar-menu">
          <div 
            onClick={() => setActiveTab('boardroom')} 
            className={`menu-item ${activeTab === 'boardroom' ? 'active' : ''}`}
          >
            <Sparkles size={16} />
            <span>Boardroom Table</span>
          </div>
          
          <div 
            onClick={() => setActiveTab('tasks')} 
            className={`menu-item ${activeTab === 'tasks' ? 'active' : ''}`}
          >
            <KanbanSquare size={16} />
            <span>Kanban Workflows</span>
            {getActiveTaskCount() > 0 && (
              <span style={{
                marginLeft: 'auto',
                background: 'rgba(0, 242, 254, 0.12)',
                color: 'var(--primary)',
                padding: '1px 6px',
                borderRadius: '10px',
                fontSize: '0.72rem',
                fontWeight: 600
              }}>
                {getActiveTaskCount()}
              </span>
            )}
          </div>

          <div 
            onClick={() => setActiveTab('chat')} 
            className={`menu-item ${activeTab === 'chat' ? 'active' : ''}`}
          >
            <MessageSquare size={16} />
            <span>Workspace Chat</span>
          </div>

          <div 
            onClick={() => setActiveTab('org')} 
            className={`menu-item ${activeTab === 'org' ? 'active' : ''}`}
          >
            <Users size={16} />
            <span>Company Staff</span>
          </div>

          <div 
            onClick={() => setActiveTab('seo')} 
            className={`menu-item ${activeTab === 'seo' ? 'active' : ''}`}
          >
            <Search size={16} />
            <span>Google & SEO</span>
          </div>

          <div 
            onClick={() => setActiveTab('settings')} 
            className={`menu-item ${activeTab === 'settings' ? 'active' : ''}`}
          >
            <SettingsIcon size={16} />
            <span>Settings</span>
          </div>
        </nav>

        {/* Global Agent loop status button at the footer */}
        <div style={{ marginTop: 'auto', borderTop: '1px solid var(--border-glass)', paddingTop: '20px' }}>
          <button 
            className="btn btn-secondary" 
            style={{ width: '100%', justifyContent: 'center', gap: '8px' }}
            onClick={handleTriggerAgentLoop}
            disabled={runLoopLoading}
          >
            <RefreshCw size={14} className={runLoopLoading ? 'spin' : ''} />
            {runLoopLoading ? 'Processing...' : 'Run Agent Cycle'}
          </button>
        </div>
      </aside>

      {/* Main dashboard viewport */}
      <main className="main-content">
        
        {/* Status Indicator banner */}
        <div className="status-banner">
          <div className="status-banner-text">
            <span className="live-indicator" />
            <span>
              <strong>Company Status:</strong>{' '}
              {agents.some(a => a.status !== 'Idle') ? (
                <span style={{ color: 'var(--primary)', fontWeight: 600 }}>
                  Agents actively executing tasks
                </span>
              ) : (
                <span style={{ color: 'var(--text-secondary)' }}>Ready for Board directives</span>
              )}
            </span>
          </div>

          <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            Domain: <strong style={{ color: 'var(--primary)' }}>quantumqbit.in</strong>
          </div>
        </div>

        {/* Display connection errors */}
        {errorMsg && (
          <div style={{
            background: 'rgba(239, 68, 68, 0.1)',
            border: '1px solid var(--danger)',
            padding: '16px 24px',
            borderRadius: 'var(--radius-sm)',
            color: '#fecaca',
            fontSize: '0.9rem',
          }}>
            {errorMsg}
          </div>
        )}

        {loading ? (
          <div style={{ display: 'flex', flex: 1, alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: '15px' }}>
            <RefreshCw size={32} className="spin" style={{ color: 'var(--primary)' }} />
            <span style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>Loading Office Assets...</span>
          </div>
        ) : (
          <>
            {activeTab === 'boardroom' && (
              <Boardroom 
                onSendDirective={handleSendDirective}
                isProcessing={boardroomProcessing}
                agents={agents}
              />
            )}
            
            {activeTab === 'tasks' && (
              <KanbanBoard 
                tasks={tasks}
                onUpdateTaskStatus={handleUpdateTaskStatus}
                onTriggerAgentLoop={handleTriggerAgentLoop}
                selectedTaskId={selectedTaskId}
                onClearSelectedTaskId={() => setSelectedTaskId(null)}
              />
            )}

            {activeTab === 'chat' && (
              <WorkspaceChat 
                chatLogs={chatLogs}
                onSendMessage={handleSendMessage}
                tasks={tasks}
                onViewTask={handleViewTask}
              />
            )}

            {activeTab === 'org' && (
              <OrgChart 
                agents={agents}
                tasks={tasks}
              />
            )}

            {activeTab === 'seo' && (
              <SeoDashboard 
                onTriggerAudit={handleTriggerAudit}
              />
            )}

            {activeTab === 'settings' && (
              <Settings 
                config={config}
                onUpdateConfig={handleUpdateConfig}
              />
            )}
          </>
        )}
      </main>
    </div>
  );
}
