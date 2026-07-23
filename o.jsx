import React, { useState, useEffect } from 'react';
import { 
  PlusCircle, 
  CheckCircle, 
  AlertCircle, 
  Clock, 
  User, 
  Users, 
  MessageSquare, 
  Search, 
  Filter, 
  ArrowRight, 
  Lock, 
  Unlock, 
  Ban, 
  TrendingUp, 
  BarChart2, 
  Check, 
  X,
  FileText,
  AlertTriangle
} from 'lucide-react';

// ==========================================
// PRE-SEEDED MOCK DATA
// ==========================================
const MOCK_AGENTS = [
  { id: 'agent-1', name: 'Sarah Miller', role: 'Senior Ops Agent' },
  { id: 'agent-2', name: 'John Doe', role: 'Facilities Specialist' },
  { id: 'agent-3', name: 'Alice Vance', role: 'IT Support Engineer' }
];

const INITIAL_REQUESTS = [
  {
    id: 'REQ-2026-001',
    title: 'WiFi connection dropping in Conference Room B',
    description: 'The WiFi connection drops every 5-10 minutes during video calls. It seems to affect all laptops in the room. This makes client meetings very difficult.',
    category: 'Facilities',
    urgency: 'Critical',
    status: 'Blocked',
    assignee: MOCK_AGENTS[1], // John Doe
    submittedBy: 'Michael Scott',
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(), // 3 days ago
    lastUpdatedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    blockerReason: 'Waiting for hardware vendor to deliver a replacement Access Point (ETA: Friday morning).',
    timeline: [
      {
        id: 't1',
        type: 'system',
        user: 'Michael Scott',
        action: 'submitted request',
        timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString()
      },
      {
        id: 't2',
        type: 'system',
        user: 'Elena Rostova (Manager)',
        action: 'assigned request to John Doe',
        timestamp: new Date(Date.now() - 2.8 * 24 * 60 * 60 * 1000).toISOString()
      },
      {
        id: 't3',
        type: 'comment',
        user: 'John Doe',
        text: 'I ran diagnostics on the router in Conference Room B. The unit is overheating and failing under load. I will need to order a replacement router.',
        timestamp: new Date(Date.now() - 2.5 * 24 * 60 * 60 * 1000).toISOString()
      },
      {
        id: 't4',
        type: 'blocker',
        user: 'John Doe',
        text: 'Flagged as BLOCKED: Waiting for hardware vendor to deliver a replacement Access Point (ETA: Friday morning).',
        timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString()
      }
    ]
  },
  {
    id: 'REQ-2026-002',
    title: 'Unable to access Figma workspace',
    description: 'I need access to the Product Design workspace in Figma to review the new mobile wireframes. Getting "Workspace access denied" error.',
    category: 'Software/Access',
    urgency: 'High',
    status: 'In Progress',
    assignee: MOCK_AGENTS[0], // Sarah Miller
    submittedBy: 'David Chen',
    createdAt: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString(), // 8 hours ago
    lastUpdatedAt: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
    timeline: [
      {
        id: 't1',
        type: 'system',
        user: 'David Chen',
        action: 'submitted request',
        timestamp: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString()
      },
      {
        id: 't2',
        type: 'system',
        user: 'Sarah Miller',
        action: 'claimed ownership of request',
        timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString()
      },
      {
        id: 't3',
        type: 'comment',
        user: 'Sarah Miller',
        text: 'Hi David! I have sent an invite link to your company email. Can you check your inbox or spam to see if you received it?',
        timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString()
      },
      {
        id: 't4',
        type: 'comment',
        user: 'David Chen',
        text: 'Just checked, I got the email notification but clicking it still shows the permissions error. It seems to be a license seat issue.',
        timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString()
      }
    ]
  },
  {
    id: 'REQ-2026-003',
    title: 'Reset GitHub MFA',
    description: 'I got a new phone and lost my authenticator app backup. I am locked out of my company GitHub account and need MFA reset.',
    category: 'IT/Hardware',
    urgency: 'Medium',
    status: 'Resolved',
    assignee: MOCK_AGENTS[2], // Alice Vance
    submittedBy: 'Alice Vance',
    createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(), // 24 hours ago
    lastUpdatedAt: new Date(Date.now() - 20 * 60 * 60 * 1000).toISOString(),
    resolutionDetails: 'Verified identity via video call. Temporarily removed MFA and assisted user with registering their new device authenticator.',
    timeline: [
      {
        id: 't1',
        type: 'system',
        user: 'Alice Vance',
        action: 'submitted request',
        timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString()
      },
      {
        id: 't2',
        type: 'system',
        user: 'Alice Vance',
        action: 'claimed ownership and moved status to In Progress',
        timestamp: new Date(Date.now() - 23 * 60 * 60 * 1000).toISOString()
      },
      {
        id: 't3',
        type: 'system',
        user: 'Alice Vance',
        action: 'marked request as RESOLVED: Verified identity via video call. Temporarily removed MFA and assisted user with registering their new device authenticator.',
        timestamp: new Date(Date.now() - 20 * 60 * 60 * 1000).toISOString()
      }
    ]
  },
  {
    id: 'REQ-2026-004',
    title: 'Onboarding hardware setup for new engineer',
    description: 'We have a new engineering hire starting next Monday. Need to prepare a 16" MacBook Pro, 27" monitor, keyboard, mouse, and Yubikey.',
    category: 'IT/Hardware',
    urgency: 'Medium',
    status: 'New',
    assignee: null,
    submittedBy: 'Elena Rostova',
    createdAt: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(), // 1 hour ago
    lastUpdatedAt: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(),
    timeline: [
      {
        id: 't1',
        type: 'system',
        user: 'Elena Rostova',
        action: 'submitted request',
        timestamp: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString()
      }
    ]
  },
  {
    id: 'REQ-2026-005',
    title: 'Stripe webhook failure alerts in staging',
    description: 'We are seeing multiple Stripe webhook retry failures in staging. It could be related to the recent middleware deployment.',
    category: 'Software/Access',
    urgency: 'High',
    status: 'New',
    assignee: null,
    submittedBy: 'Sarah Miller',
    createdAt: new Date(Date.now() - 36 * 60 * 60 * 1000).toISOString(), // 36 hours ago (Delayed!)
    lastUpdatedAt: new Date(Date.now() - 36 * 60 * 60 * 1000).toISOString(),
    timeline: [
      {
        id: 't1',
        type: 'system',
        user: 'Sarah Miller',
        action: 'submitted request',
        timestamp: new Date(Date.now() - 36 * 60 * 60 * 1000).toISOString()
      }
    ]
  }
];

// Helper to determine if a ticket is delayed based on urgency and last activity
const isTicketDelayed = (ticket) => {
  if (ticket.status === 'Resolved' || ticket.status === 'Cancelled') return false;
  
  const createdDate = new Date(ticket.createdAt);
  const diffHours = (Date.now() - createdDate.getTime()) / (1000 * 60 * 60);
  
  if (ticket.urgency === 'Critical' && diffHours > 4) return true;
  if (ticket.urgency === 'High' && diffHours > 24) return true;
  if ((ticket.urgency === 'Medium' || ticket.urgency === 'Low') && diffHours > 48) return true;
  
  return false;
};

export default function App() {
  // Navigation / Views: 'dashboard' | 'queue' | 'submit'
  const [activeTab, setActiveTab] = useState('queue');
  
  // Personas: 'employee' | 'agent' | 'manager'
  const [activePersona, setActivePersona] = useState('agent');
  
  // Request State
  const [requests, setRequests] = useState(() => {
    const saved = localStorage.getItem('opsdesk_requests');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse saved requests, resetting...', e);
      }
    }
    return INITIAL_REQUESTS;
  });

  // Save requests to LocalStorage
  useEffect(() => {
    localStorage.setItem('opsdesk_requests', JSON.stringify(requests));
  }, [requests]);

  // Selected Request
  const [selectedRequestId, setSelectedRequestId] = useState(INITIAL_REQUESTS[0].id);
  const selectedRequest = requests.find(r => r.id === selectedRequestId);

  // Filters & Search
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [urgencyFilter, setUrgencyFilter] = useState('All');
  const [assigneeFilter, setAssigneeFilter] = useState('All');

  // Interactive Form Inputs (Submit Ticket)
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState('IT/Hardware');
  const [newUrgency, setNewUrgency] = useState('Medium');
  const [newDescription, setNewDescription] = useState('');
  const [submitError, setSubmitError] = useState('');
  const [submitSuccess, setSubmitSuccess] = useState(false);

  // Comment Editor state
  const [commentText, setCommentText] = useState('');

  // Modals state
  const [showBlockModal, setShowBlockModal] = useState(false);
  const [blockerReason, setBlockerReason] = useState('');
  const [showResolveModal, setShowResolveModal] = useState(false);
  const [resolutionText, setResolutionText] = useState('');
  const [showReassignModal, setShowReassignModal] = useState(false);
  const [selectedAssigneeId, setSelectedAssigneeId] = useState('');

  // Persona User Names
  const getPersonaUser = () => {
    if (activePersona === 'employee') return 'David Chen (Employee)';
    if (activePersona === 'agent') return 'Sarah Miller (Ops Agent)';
    return 'Elena Rostova (Manager)';
  };

  // Submit a Request
  const handleSubmitRequest = (e) => {
    e.preventDefault();
    if (!newTitle.trim()) {
      setSubmitError('Please enter a descriptive request title.');
      return;
    }
    if (!newDescription.trim()) {
      setSubmitError('Please enter a brief explanation of the problem.');
      return;
    }

    const newId = `REQ-2026-${String(requests.length + 1).padStart(3, '0')}`;
    const newReq = {
      id: newId,
      title: newTitle.trim(),
      description: newDescription.trim(),
      category: newCategory,
      urgency: newUrgency,
      status: 'New',
      assignee: null,
      submittedBy: getPersonaUser(),
      createdAt: new Date().toISOString(),
      lastUpdatedAt: new Date().toISOString(),
      timeline: [
        {
          id: `t-${Date.now()}`,
          type: 'system',
          user: getPersonaUser(),
          action: 'submitted request',
          timestamp: new Date().toISOString()
        }
      ]
    };

    setRequests([newReq, ...requests]);
    setNewTitle('');
    setNewDescription('');
    setNewUrgency('Medium');
    setNewCategory('IT/Hardware');
    setSubmitError('');
    setSubmitSuccess(true);
    setSelectedRequestId(newId);
    
    setTimeout(() => {
      setSubmitSuccess(false);
      setActiveTab('queue');
    }, 1500);
  };

  // Handle status update
  const updateRequestStatus = (requestId, nextStatus, metaData = {}) => {
    setRequests(prev => prev.map(req => {
      if (req.id !== requestId) return req;

      const user = getPersonaUser();
      const timestamp = new Date().toISOString();
      const updatedTimeline = [...req.timeline];

      if (nextStatus === 'Blocked') {
        updatedTimeline.push({
          id: `t-${Date.now()}`,
          type: 'blocker',
          user: user,
          text: `Flagged as BLOCKED: ${metaData.reason}`,
          timestamp: timestamp
        });
      } else if (nextStatus === 'Resolved') {
        updatedTimeline.push({
          id: `t-${Date.now()}`,
          type: 'system',
          user: user,
          action: `marked request as RESOLVED: ${metaData.resolution}`,
          timestamp: timestamp
        });
      } else if (req.status === 'Blocked' && nextStatus !== 'Blocked') {
        updatedTimeline.push({
          id: `t-${Date.now()}`,
          type: 'system',
          user: user,
          action: `marked request as UNBLOCKED (moved to ${nextStatus})`,
          timestamp: timestamp
        });
      } else {
        updatedTimeline.push({
          id: `t-${Date.now()}`,
          type: 'system',
          user: user,
          action: `updated status to ${nextStatus}`,
          timestamp: timestamp
        });
      }

      return {
        ...req,
        status: nextStatus,
        lastUpdatedAt: timestamp,
        blockerReason: nextStatus === 'Blocked' ? metaData.reason : (nextStatus === 'Resolved' ? null : req.blockerReason),
        resolutionDetails: nextStatus === 'Resolved' ? metaData.resolution : req.resolutionDetails,
        timeline: updatedTimeline
      };
    }));
  };

  // Claim Request (Ops Agent / Manager claims ticket)
  const claimRequest = (requestId) => {
    const agent = MOCK_AGENTS.find(a => a.name === 'Sarah Miller') || MOCK_AGENTS[0];
    setRequests(prev => prev.map(req => {
      if (req.id !== requestId) return req;

      const user = getPersonaUser();
      const timestamp = new Date().toISOString();

      return {
        ...req,
        assignee: agent,
        status: req.status === 'New' ? 'Assigned' : req.status,
        lastUpdatedAt: timestamp,
        timeline: [
          ...req.timeline,
          {
            id: `t-${Date.now()}`,
            type: 'system',
            user: user,
            action: `claimed ownership of request (assigned to Sarah Miller)`,
            timestamp: timestamp
          }
        ]
      };
    }));
  };

  // Assign Request to someone specific
  const assignRequest = (requestId, agentId) => {
    const targetAgent = MOCK_AGENTS.find(a => a.id === agentId);
    if (!targetAgent) return;

    setRequests(prev => prev.map(req => {
      if (req.id !== requestId) return req;

      const user = getPersonaUser();
      const timestamp = new Date().toISOString();

      return {
        ...req,
        assignee: targetAgent,
        status: req.status === 'New' ? 'Assigned' : req.status,
        lastUpdatedAt: timestamp,
        timeline: [
          ...req.timeline,
          {
            id: `t-${Date.now()}`,
            type: 'system',
            user: user,
            action: `assigned request to ${targetAgent.name}`,
            timestamp: timestamp
          }
        ]
      };
    }));
    setShowReassignModal(false);
  };

  // Add Comment to ticket timeline
  const handleAddComment = (e) => {
    e.preventDefault();
    if (!commentText.trim() || !selectedRequest) return;

    const user = getPersonaUser();
    const timestamp = new Date().toISOString();

    setRequests(prev => prev.map(req => {
      if (req.id !== selectedRequest.id) return req;
      return {
        ...req,
        lastUpdatedAt: timestamp,
        timeline: [
          ...req.timeline,
          {
            id: `t-${Date.now()}`,
            type: 'comment',
            user: user,
            text: commentText.trim(),
            timestamp: timestamp
          }
        ]
      };
    }));
    setCommentText('');
  };

  // Filter requests
  const filteredRequests = requests.filter(req => {
    // 1. Search Query Match
    const matchesSearch = 
      req.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      req.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      req.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    // 2. Status Match
    const matchesStatus = statusFilter === 'All' || req.status === statusFilter;
    
    // 3. Category Match
    const matchesCategory = categoryFilter === 'All' || req.category === categoryFilter;

    // 4. Urgency Match
    const matchesUrgency = urgencyFilter === 'All' || req.urgency === urgencyFilter;

    // 5. Assignee Match
    let matchesAssignee = true;
    if (assigneeFilter !== 'All') {
      if (assigneeFilter === 'Unassigned') {
        matchesAssignee = req.assignee === null;
      } else if (assigneeFilter === 'Me') {
        matchesAssignee = req.assignee !== null && req.assignee.name === 'Sarah Miller';
      }
    }

    // 6. Role Scope (Employees only see their own tickets)
    const matchesRole = activePersona !== 'employee' || req.submittedBy.includes('Employee') || req.submittedBy === 'David Chen (Employee)';

    return matchesSearch && matchesStatus && matchesCategory && matchesUrgency && matchesAssignee && matchesRole;
  });

  // Calculate Dashboard Metrics
  const openRequestsCount = requests.filter(r => r.status !== 'Resolved' && r.status !== 'Cancelled').length;
  const blockedRequestsCount = requests.filter(r => r.status === 'Blocked').length;
  const delayedRequestsCount = requests.filter(isTicketDelayed).length;
  const resolvedCount = requests.filter(r => r.status === 'Resolved').length;

  const getStatusCount = (status) => requests.filter(r => r.status === status).length;
  const getCategoryCount = (cat) => requests.filter(r => r.category === cat).length;
  const getUrgencyCount = (urg) => requests.filter(r => r.urgency === urg).length;

  const totalTickets = requests.length;

  // Toggle views if a user is an employee (they shouldn't access dashboard)
  useEffect(() => {
    if (activePersona === 'employee' && activeTab === 'dashboard') {
      setActiveTab('queue');
    }
  }, [activePersona]);

  return (
    <div className="app-container">
      {/* APP TOP BAR */}
      <header className="app-header">
        <div className="brand-section">
          <div className="logo-icon">
            <TrendingUp size={18} />
          </div>
          <span className="app-title">OpsDesk</span>
          <span style={{ fontSize: '0.75rem', background: 'rgba(255,255,255,0.05)', color: 'var(--text-secondary)', padding: '2px 8px', borderRadius: '4px', border: '1px solid var(--border-color)', marginLeft: '10px' }}>v1.0.0</span>
        </div>

        {/* NAVIGATION TABS */}
        <nav className="nav-tabs">
          {activePersona !== 'employee' && (
            <button 
              className={`nav-tab ${activeTab === 'dashboard' ? 'active' : ''}`}
              onClick={() => setActiveTab('dashboard')}
            >
              <BarChart2 size={16} />
              Dashboard
            </button>
          )}
          <button 
            className={`nav-tab ${activeTab === 'queue' ? 'active' : ''}`}
            onClick={() => setActiveTab('queue')}
          >
            <FileText size={16} />
            Request Queue
          </button>
          <button 
            className={`nav-tab ${activeTab === 'submit' ? 'active' : ''}`}
            onClick={() => setActiveTab('submit')}
          >
            <PlusCircle size={16} />
            Submit Request
          </button>
        </nav>

        {/* PERSONA SWITCHER */}
        <div className="persona-switcher">
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', paddingLeft: '8px', paddingRight: '4px', fontWeight: '600' }}>Viewing as:</span>
          <button 
            className={`persona-btn ${activePersona === 'employee' ? 'active' : ''}`}
            onClick={() => setActivePersona('employee')}
          >
            Employee
          </button>
          <button 
            className={`persona-btn ${activePersona === 'agent' ? 'active' : ''}`}
            onClick={() => setActivePersona('agent')}
          >
            Agent
          </button>
          <button 
            className={`persona-btn ${activePersona === 'manager' ? 'active' : ''}`}
            onClick={() => setActivePersona('manager')}
          >
            Manager
          </button>
        </div>
      </header>

      {/* CORE WORKSPACE */}
      <main className="app-content">
        
        {/* ==========================================
            VIEW: DASHBOARD (Managers & Agents only)
           ========================================== */}
        {activeTab === 'dashboard' && activePersona !== 'employee' && (
          <div className="dashboard-view animate-fade">
            {/* KPI METRIC CARDS */}
            <div className="metrics-grid">
              <div className="glass-panel metric-card total">
                <div className="metric-header">
                  <span>Total Platform Tickets</span>
                  <FileText size={18} style={{ color: 'var(--accent-primary)' }} />
                </div>
                <div className="metric-value">{totalTickets}</div>
                <div className="metric-trend neutral">All historical entries</div>
              </div>
              <div className="glass-panel metric-card open">
                <div className="metric-header">
                  <span>Open & Active</span>
                  <Clock size={18} style={{ color: 'var(--info)' }} />
                </div>
                <div className="metric-value">{openRequestsCount}</div>
                <div className="metric-trend neutral">Needs resolution</div>
              </div>
              <div className="glass-panel metric-card blocked">
                <div className="metric-header">
                  <span>Blocked Work</span>
                  <Ban size={18} style={{ color: 'var(--danger)' }} />
                </div>
                <div className="metric-value" style={{ color: blockedRequestsCount > 0 ? '#fecaca' : 'inherit' }}>
                  {blockedRequestsCount}
                </div>
                <div className="metric-trend neutral">Requires manager action</div>
              </div>
              <div className="glass-panel metric-card delayed">
                <div className="metric-header">
                  <span>SLA Breaches / Delayed</span>
                  <AlertTriangle size={18} style={{ color: 'var(--warning)' }} />
                </div>
                <div className="metric-value" style={{ color: delayedRequestsCount > 0 ? '#fde68a' : 'inherit' }}>
                  {delayedRequestsCount}
                </div>
                <div className="metric-trendneutral" style={{ color: delayedRequestsCount > 0 ? 'var(--warning)' : 'inherit' }}>
                  {delayedRequestsCount > 0 ? 'Urgent attention required' : 'SLA targets met'}
                </div>
              </div>
              <div className="glass-panel metric-card resolved">
                <div className="metric-header">
                  <span>Resolved Requests</span>
                  <CheckCircle size={18} style={{ color: 'var(--success)' }} />
                </div>
                <div className="metric-value">{resolvedCount}</div>
                <div className="metric-trend neutral">Closed successfully</div>
              </div>
            </div>

            {/* DASHBOARD CHARTS */}
            <div className="charts-grid">
              {/* Ticket Status Breakdown */}
              <div className="glass-panel chart-card">
                <div className="chart-title">
                  <Clock size={16} style={{ color: 'var(--accent-primary)' }} />
                  <span>Requests by Status</span>
                </div>
                <div className="css-bar-chart">
                  {['New', 'Assigned', 'In Progress', 'Blocked', 'Resolved'].map(status => {
                    const count = getStatusCount(status);
                    const percent = totalTickets > 0 ? (count / totalTickets) * 100 : 0;
                    return (
                      <div className="css-bar-row" key={status}>
                        <span className="bar-label">{status}</span>
                        <div className="bar-track">
                          <div 
                            className="bar-fill" 
                            style={{ 
                              width: `${percent}%`, 
                              background: status === 'Blocked' ? 'var(--danger)' : 
                                          status === 'Resolved' ? 'var(--success)' : 
                                          status === 'In Progress' ? 'var(--info)' : 'var(--accent-primary)' 
                            }}
                          />
                        </div>
                        <span className="bar-value">{count}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Tickets by Urgency */}
              <div className="glass-panel chart-card">
                <div className="chart-title">
                  <AlertTriangle size={16} style={{ color: 'var(--warning)' }} />
                  <span>Priority & Urgency Distribution</span>
                </div>
                <div className="css-bar-chart">
                  {['Critical', 'High', 'Medium', 'Low'].map(urgency => {
                    const count = getUrgencyCount(urgency);
                    const percent = totalTickets > 0 ? (count / totalTickets) * 100 : 0;
                    return (
                      <div className="css-bar-row" key={urgency}>
                        <span className="bar-label">{urgency}</span>
                        <div className="bar-track">
                          <div 
                            className="bar-fill" 
                            style={{ 
                              width: `${percent}%`, 
                              background: urgency === 'Critical' ? 'var(--danger)' : 
                                          urgency === 'High' ? 'var(--warning)' : 
                                          urgency === 'Medium' ? 'var(--info)' : 'var(--success)' 
                            }}
                          />
                        </div>
                        <span className="bar-value">{count}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Tickets by Category */}
              <div className="glass-panel chart-card">
                <div className="chart-title">
                  <FileText size={16} style={{ color: 'var(--info)' }} />
                  <span>Volume by Request Category</span>
                </div>
                <div className="css-bar-chart">
                  {['IT/Hardware', 'Software/Access', 'Facilities', 'HR/Operations'].map(cat => {
                    const count = getCategoryCount(cat);
                    const percent = totalTickets > 0 ? (count / totalTickets) * 100 : 0;
                    return (
                      <div className="css-bar-row" key={cat}>
                        <span className="bar-label">{cat}</span>
                        <div className="bar-track">
                          <div className="bar-fill" style={{ width: `${percent}%` }} />
                        </div>
                        <span className="bar-value">{count}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* BLOCKER / DELAYED SUMMARY FOR MANAGERS */}
            {activePersona === 'manager' && (
              <div className="glass-panel" style={{ padding: '24px' }}>
                <h3 className="detail-section-title">
                  <AlertTriangle size={18} style={{ color: 'var(--danger)' }} />
                  Manager Urgent Attention Feed
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '12px' }}>
                  {requests.filter(r => r.status === 'Blocked' || isTicketDelayed(r)).length === 0 ? (
                    <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem', fontStyle: 'italic' }}>
                      No tickets are currently blocked or violating SLAs. Everything is operating normally.
                    </div>
                  ) : (
                    requests.filter(r => r.status === 'Blocked' || isTicketDelayed(r)).map(req => (
                      <div 
                        key={req.id} 
                        style={{ 
                          display: 'flex', 
                          justifyContent: 'space-between', 
                          alignItems: 'center', 
                          background: 'rgba(255,255,255,0.02)', 
                          padding: '12px 16px', 
                          borderRadius: '8px', 
                          border: '1px solid rgba(255, 255, 255, 0.05)',
                          borderLeft: req.status === 'Blocked' ? '4px solid var(--danger)' : '4px solid var(--warning)'
                        }}
                      >
                        <div>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <span style={{ fontFamily: 'monospace', fontSize: '0.8rem', color: 'var(--text-muted)' }}>{req.id}</span>
                            <span style={{ fontWeight: '600', fontSize: '0.9rem' }}>{req.title}</span>
                          </div>
                          <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '4px' }}>
                            Assigned to: <strong style={{ color: 'white' }}>{req.assignee ? req.assignee.name : 'Unassigned'}</strong> | 
                            Urgency: <strong style={{ color: 'white' }}>{req.urgency}</strong> | 
                            State: <strong style={{ color: 'white' }}>{req.status}</strong>
                          </div>
                          {req.status === 'Blocked' && (
                            <div style={{ fontSize: '0.8rem', color: '#fecaca', marginTop: '4px', background: 'rgba(239, 68, 68, 0.05)', padding: '6px', borderRadius: '4px', border: '1px solid rgba(239, 68, 68, 0.1)' }}>
                              <strong>Blocker:</strong> {req.blockerReason}
                            </div>
                          )}
                        </div>
                        <button 
                          className="btn btn-secondary" 
                          style={{ padding: '6px 12px', fontSize: '0.8rem' }}
                          onClick={() => {
                            setSelectedRequestId(req.id);
                            setActiveTab('queue');
                          }}
                        >
                          Investigate
                        </button>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>
        )}

        {/* ==========================================
            VIEW: REQUEST QUEUE (Main Workspace)
           ========================================== */}
        {activeTab === 'queue' && (
          <div className="workspace-view">
            
            {/* LEFT SIDEBAR: FILTERS AND QUEUE LIST */}
            <div className="queue-sidebar">
              <div className="queue-header">
                {/* Search */}
                <div className="search-box">
                  <Search size={16} />
                  <input 
                    type="text" 
                    placeholder="Search requests by ID, title, details..." 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>

                {/* Sorters / Filters */}
                <div className="filter-row">
                  <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
                    <option value="All">All Statuses</option>
                    <option value="New">New</option>
                    <option value="Assigned">Assigned</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Blocked">Blocked</option>
                    <option value="Resolved">Resolved</option>
                  </select>

                  <select value={urgencyFilter} onChange={(e) => setUrgencyFilter(e.target.value)}>
                    <option value="All">All Urgencies</option>
                    <option value="Critical">Critical</option>
                    <option value="High">High</option>
                    <option value="Medium">Medium</option>
                    <option value="Low">Low</option>
                  </select>
                </div>

                <div className="filter-row">
                  <select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)}>
                    <option value="All">All Categories</option>
                    <option value="IT/Hardware">IT/Hardware</option>
                    <option value="Software/Access">Software/Access</option>
                    <option value="Facilities">Facilities</option>
                    <option value="HR/Operations">HR/Operations</option>
                  </select>

                  {activePersona !== 'employee' && (
                    <select value={assigneeFilter} onChange={(e) => setAssigneeFilter(e.target.value)}>
                      <option value="All">All Assignees</option>
                      <option value="Me">Assigned to Me</option>
                      <option value="Unassigned">Unassigned</option>
                    </select>
                  )}
                </div>
              </div>

              {/* Active Filter Badges */}
              {(statusFilter !== 'All' || urgencyFilter !== 'All' || categoryFilter !== 'All' || assigneeFilter !== 'All' || searchQuery !== '') && (
                <div className="active-filters">
                  {statusFilter !== 'All' && (
                    <span className="filter-badge">
                      Status: {statusFilter}
                      <button onClick={() => setStatusFilter('All')}><X size={10} /></button>
                    </span>
                  )}
                  {urgencyFilter !== 'All' && (
                    <span className="filter-badge">
                      Urgency: {urgencyFilter}
                      <button onClick={() => setUrgencyFilter('All')}><X size={10} /></button>
                    </span>
                  )}
                  {categoryFilter !== 'All' && (
                    <span className="filter-badge">
                      Category: {categoryFilter}
                      <button onClick={() => setCategoryFilter('All')}><X size={10} /></button>
                    </span>
                  )}
                  {assigneeFilter !== 'All' && (
                    <span className="filter-badge">
                      Owner: {assigneeFilter}
                      <button onClick={() => setAssigneeFilter('All')}><X size={10} /></button>
                    </span>
                  )}
                  {searchQuery !== '' && (
                    <span className="filter-badge">
                      Query: "{searchQuery}"
                      <button onClick={() => setSearchQuery('')}><X size={10} /></button>
                    </span>
                  )}
                </div>
              )}

              {/* Queue Ticket Items */}
              <div className="ticket-list">
                {filteredRequests.length === 0 ? (
                  <div style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '40px 20px', fontSize: '0.9rem' }}>
                    No service requests match the active filters or search terms.
                  </div>
                ) : (
                  filteredRequests.map(req => {
                    const isSelected = req.id === selectedRequestId;
                    const delayed = isTicketDelayed(req);
                    return (
                      <div 
                        key={req.id}
                        className={`glass-panel ticket-item ${isSelected ? 'active' : ''}`}
                        onClick={() => setSelectedRequestId(req.id)}
                      >
                        {delayed && <div className="ticket-delayed-indicator" title="SLA breach / response delayed" />}
                        <div className="ticket-item-header">
                          <span className="ticket-id">{req.id}</span>
                          <span className={`badge status-${req.status.toLowerCase().replace(' ', '_')}`}>
                            {req.status}
                          </span>
                        </div>
                        <div className="ticket-title">{req.title}</div>
                        <div className="ticket-item-meta">
                          <span className="badge category">{req.category}</span>
                          <div className="meta-group">
                            <span className={`badge urgency-${req.urgency.toLowerCase()}`}>
                              {req.urgency}
                            </span>
                          </div>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '4px', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                          <span>Owner: {req.assignee ? req.assignee.name : 'Unassigned'}</span>
                          <span>{new Date(req.createdAt).toLocaleDateString()}</span>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>

            {/* RIGHT SIDEBAR: REQUEST DETAILS & DISCUSSION */}
            <div className="detail-panel">
              {selectedRequest ? (
                <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
                  <div className="detail-scroll">
                    
                    {/* Header Info */}
                    <div className="ticket-header-block">
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontFamily: 'monospace' }}>
                          Ticket ID: {selectedRequest.id}
                        </span>
                        <div style={{ display: 'flex', gap: '8px' }}>
                          <span className={`badge status-${selectedRequest.status.toLowerCase().replace(' ', '_')}`}>
                            Status: {selectedRequest.status}
                          </span>
                          <span className={`badge urgency-${selectedRequest.urgency.toLowerCase()}`}>
                            Urgency: {selectedRequest.urgency}
                          </span>
                        </div>
                      </div>
                      
                      <h2 className="ticket-title-large">{selectedRequest.title}</h2>
                      
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                        <span>Submitted by: <strong style={{ color: 'white' }}>{selectedRequest.submittedBy}</strong></span>
                        <span>•</span>
                        <span>Created: <strong style={{ color: 'white' }}>{new Date(selectedRequest.createdAt).toLocaleString()}</strong></span>
                        <span>•</span>
                        <span>Category: <strong style={{ color: 'white' }}>{selectedRequest.category}</strong></span>
                      </div>

                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginTop: '6px' }}>
                        <span className="owner-pill">
                          <User size={14} />
                          Assignee: {selectedRequest.assignee ? selectedRequest.assignee.name : 'Unassigned'}
                        </span>
                        {isTicketDelayed(selectedRequest) && (
                          <span className="badge urgency-critical" style={{ border: 'none', background: 'rgba(245, 158, 11, 0.1)', color: 'var(--warning)', gap: '4px' }}>
                            <Clock size={12} /> SLA Overdue
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Blocker alert if blocked */}
                    {selectedRequest.status === 'Blocked' && (
                      <div style={{
                        background: 'rgba(239, 68, 68, 0.05)',
                        border: '1px solid rgba(239, 68, 68, 0.2)',
                        borderRadius: '8px',
                        padding: '16px',
                        display: 'flex',
                        gap: '12px',
                        alignItems: 'flex-start'
                      }}>
                        <AlertCircle size={20} style={{ color: 'var(--danger)', flexShrink: 0, marginTop: '2px' }} />
                        <div>
                          <h4 style={{ color: '#fecaca', fontSize: '0.9rem', fontWeight: '600', marginBottom: '4px' }}>Work Item Blocked</h4>
                          <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', lineHeight: '1.4' }}>
                            {selectedRequest.blockerReason}
                          </p>
                        </div>
                      </div>
                    )}

                    {/* Description */}
                    <div>
                      <h3 className="detail-section-title">
                        <FileText size={16} /> Request Description
                      </h3>
                      <div style={{ 
                        background: 'rgba(255,255,255,0.01)', 
                        border: '1px solid var(--border-color)', 
                        padding: '16px', 
                        borderRadius: '8px', 
                        fontSize: '0.9rem', 
                        lineHeight: '1.6', 
                        color: '#cbd5e1',
                        whiteSpace: 'pre-wrap'
                      }}>
                        {selectedRequest.description}
                      </div>
                    </div>

                    {/* Resolution Details */}
                    {selectedRequest.status === 'Resolved' && selectedRequest.resolutionDetails && (
                      <div>
                        <h3 className="detail-section-title" style={{ color: 'var(--success)' }}>
                          <CheckCircle size={16} /> Resolution Information
                        </h3>
                        <div style={{ 
                          background: 'rgba(16, 185, 129, 0.03)', 
                          border: '1px solid rgba(16, 185, 129, 0.2)', 
                          padding: '16px', 
                          borderRadius: '8px', 
                          fontSize: '0.9rem', 
                          lineHeight: '1.6', 
                          color: '#a7f3d0'
                        }}>
                          {selectedRequest.resolutionDetails}
                        </div>
                      </div>
                    )}

                    {/* Activity Feed / Discussion Stream */}
                    <div>
                      <h3 className="detail-section-title">
                        <MessageSquare size={16} /> Timeline & Activity History
                      </h3>
                      <div className="timeline-stream" style={{ marginTop: '12px' }}>
                        {selectedRequest.timeline.map((item) => (
                          <div key={item.id} className={`timeline-item ${item.type}`}>
                            <div className={`timeline-avatar ${item.type === 'system' ? 'system' : ''}`}>
                              {item.user.charAt(0)}
                            </div>
                            <div className="timeline-content">
                              <div className="timeline-meta">
                                <span className="timeline-user">{item.user}</span>
                                <span>{new Date(item.timestamp).toLocaleString()}</span>
                              </div>
                              <div className="timeline-text">
                                {item.type === 'system' && (
                                  <span>{item.action}</span>
                                )}
                                {item.type === 'comment' && item.text}
                                {item.type === 'blocker' && item.text}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Add Comment Input */}
                    <div style={{ marginTop: '12px' }}>
                      <form onSubmit={handleAddComment} className="comment-editor">
                        <textarea 
                          placeholder="Type an internal comment or update... Keep side discussions visible here." 
                          value={commentText}
                          onChange={(e) => setCommentText(e.target.value)}
                        />
                        <button type="submit" className="btn btn-secondary" style={{ alignSelf: 'flex-end', padding: '6px 14px' }}>
                          Add Activity Post
                        </button>
                      </form>
                    </div>

                  </div>

                  {/* BOTTOM ACTION BAR */}
                  {activePersona !== 'employee' && (
                    <div className="actions-bar animate-slide-up">
                      
                      {/* Unassigned buttons */}
                      {!selectedRequest.assignee && (
                        <button className="btn btn-primary" onClick={() => claimRequest(selectedRequest.id)}>
                          Claim Request
                        </button>
                      )}

                      {/* Reassign button */}
                      {selectedRequest.status !== 'Resolved' && selectedRequest.status !== 'Cancelled' && (
                        <button className="btn btn-secondary" onClick={() => {
                          setSelectedAssigneeId(selectedRequest.assignee ? selectedRequest.assignee.id : '');
                          setShowReassignModal(true);
                        }}>
                          <Users size={14} /> Assign Owner
                        </button>
                      )}

                      {/* In Progress trigger */}
                      {selectedRequest.assignee && selectedRequest.status === 'Assigned' && (
                        <button className="btn btn-primary" onClick={() => updateRequestStatus(selectedRequest.id, 'In Progress')}>
                          Start Work (In Progress)
                        </button>
                      )}

                      {/* Block work toggle */}
                      {selectedRequest.status !== 'Blocked' && selectedRequest.status !== 'Resolved' && selectedRequest.status !== 'Cancelled' && (
                        <button className="btn btn-danger" onClick={() => {
                          setBlockerReason('');
                          setShowBlockModal(true);
                        }}>
                          <Lock size={14} /> Flag Blocker
                        </button>
                      )}

                      {/* Unblock work toggle */}
                      {selectedRequest.status === 'Blocked' && (
                        <button className="btn btn-success" onClick={() => updateRequestStatus(selectedRequest.id, 'In Progress')}>
                          <Unlock size={14} /> Resolve Blocker
                        </button>
                      )}

                      {/* Mark Resolved */}
                      {selectedRequest.status !== 'Resolved' && selectedRequest.status !== 'Cancelled' && (
                        <button className="btn btn-success" onClick={() => {
                          setResolutionText('');
                          setShowResolveModal(true);
                        }}>
                          <CheckCircle size={14} /> Mark Resolved
                        </button>
                      )}

                      {/* Cancel Ticket */}
                      {selectedRequest.status !== 'Resolved' && selectedRequest.status !== 'Cancelled' && (
                        <button className="btn btn-secondary" style={{ color: 'var(--text-muted)' }} onClick={() => updateRequestStatus(selectedRequest.id, 'Cancelled')}>
                          Cancel Request
                        </button>
                      )}
                    </div>
                  )}

                  {/* BOTTOM ACTION BAR FOR CREATOR EMPLOYEE */}
                  {activePersona === 'employee' && selectedRequest.status !== 'Resolved' && selectedRequest.status !== 'Cancelled' && (
                    <div className="actions-bar animate-slide-up">
                      <button className="btn btn-danger" style={{ flex: 1 }} onClick={() => updateRequestStatus(selectedRequest.id, 'Cancelled')}>
                        Cancel My Request
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <div className="empty-state">
                  <div className="empty-state-icon">
                    <FileText size={32} />
                  </div>
                  <h3>No Request Selected</h3>
                  <p>Choose a request from the left sidebar queue to view its description, assignee status, comments, and action history.</p>
                </div>
              )}
            </div>

          </div>
        )}

        {/* ==========================================
            VIEW: SUBMIT REQUEST FORM
           ========================================== */}
        {activeTab === 'submit' && (
          <div className="workspace-view" style={{ justifyContent: 'center', padding: '40px 24px', overflowY: 'auto' }}>
            <div className="glass-panel form-panel animate-slide-up" style={{ width: '100%', maxWidth: '640px', alignSelf: 'flex-start' }}>
              <div style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '16px' }}>
                <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 700 }}>Intake Service Request</h2>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginTop: '4px' }}>
                  Please fill out the details below. Requests are routed and tracked to guarantee ownership.
                </p>
              </div>

              {submitError && (
                <div style={{ background: 'rgba(239, 68, 68, 0.1)', color: 'var(--danger)', padding: '12px', borderRadius: '6px', fontSize: '0.85rem', border: '1px solid rgba(239, 68, 68, 0.2)' }}>
                  {submitError}
                </div>
              )}

              {submitSuccess && (
                <div style={{ background: 'rgba(16, 185, 129, 0.1)', color: 'var(--success)', padding: '12px', borderRadius: '6px', fontSize: '0.85rem', border: '1px solid rgba(16, 185, 129, 0.2)' }}>
                  Request successfully created! Opening request queue...
                </div>
              )}

              <form onSubmit={handleSubmitRequest} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <div className="form-group">
                  <label htmlFor="title">Request Summary / Title</label>
                  <input 
                    type="text" 
                    id="title"
                    placeholder="Briefly summarize your request (e.g. WiFi down, reset credentials)"
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    required
                  />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="category">Request Category</label>
                    <select 
                      id="category"
                      value={newCategory}
                      onChange={(e) => setNewCategory(e.target.value)}
                    >
                      <option value="IT/Hardware">IT/Hardware</option>
                      <option value="Software/Access">Software/Access</option>
                      <option value="Facilities">Facilities</option>
                      <option value="HR/Operations">HR/Operations</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label htmlFor="urgency">Urgency / Severity</label>
                    <select 
                      id="urgency"
                      value={newUrgency}
                      onChange={(e) => setNewUrgency(e.target.value)}
                    >
                      <option value="Low">Low (No business impact)</option>
                      <option value="Medium">Medium (Workaround available)</option>
                      <option value="High">High (Direct blocker to workflow)</option>
                      <option value="Critical">Critical (Immediate system/site outage)</option>
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="description">Detailed Description</label>
                  <textarea 
                    id="description"
                    placeholder="Include steps to reproduce, workspace names, error logs, or specific hardware details needed by the Ops team."
                    value={newDescription}
                    onChange={(e) => setNewDescription(e.target.value)}
                    required
                  />
                </div>

                <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end', marginTop: '10px' }}>
                  <button type="button" className="btn btn-secondary" onClick={() => setActiveTab('queue')}>
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-primary">
                    Submit Request to Queue
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

      </main>

      {/* ==========================================
          MODALS & DIALOGS (Portal Simulator)
         ========================================== */}
      
      {/* Blocker Reason Modal */}
      {showBlockModal && (
        <div className="modal-overlay animate-fade">
          <div className="glass-panel modal-content animate-slide-up">
            <div className="modal-header">
              <h3>Flag Blocker</h3>
              <button className="modal-close" onClick={() => setShowBlockModal(false)}>
                <X size={18} />
              </button>
            </div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
              Why is this ticket blocked? Please specify the dependency or reason so managers can help unblock it.
            </p>
            <div className="form-group">
              <label>Blocker Reason / Description</label>
              <textarea 
                placeholder="e.g. Waiting for vendor hardware dispatch, waiting on legal team approval..."
                value={blockerReason}
                onChange={(e) => setBlockerReason(e.target.value)}
              />
            </div>
            <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
              <button className="btn btn-secondary" onClick={() => setShowBlockModal(false)}>Cancel</button>
              <button 
                className="btn btn-primary" 
                style={{ background: 'var(--danger)' }}
                disabled={!blockerReason.trim()}
                onClick={() => {
                  updateRequestStatus(selectedRequest.id, 'Blocked', { reason: blockerReason.trim() });
                  setShowBlockModal(false);
                }}
              >
                Block Work Item
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Resolution Details Modal */}
      {showResolveModal && (
        <div className="modal-overlay animate-fade">
          <div className="glass-panel modal-content animate-slide-up">
            <div className="modal-header">
              <h3>Resolve Service Request</h3>
              <button className="modal-close" onClick={() => setShowResolveModal(false)}>
                <X size={18} />
              </button>
            </div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
              Provide the resolution steps or closing description to help document the fix.
            </p>
            <div className="form-group">
              <label>Resolution Action taken</label>
              <textarea 
                placeholder="e.g. Replaced client network card, reset credentials in server dashboard..."
                value={resolutionText}
                onChange={(e) => setResolutionText(e.target.value)}
              />
            </div>
            <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
              <button className="btn btn-secondary" onClick={() => setShowResolveModal(false)}>Cancel</button>
              <button 
                className="btn btn-primary" 
                style={{ background: 'var(--success)' }}
                disabled={!resolutionText.trim()}
                onClick={() => {
                  updateRequestStatus(selectedRequest.id, 'Resolved', { resolution: resolutionText.trim() });
                  setShowResolveModal(false);
                }}
              >
                Resolve Ticket
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Reassign/Owner Modal */}
      {showReassignModal && (
        <div className="modal-overlay animate-fade">
          <div className="glass-panel modal-content animate-slide-up">
            <div className="modal-header">
              <h3>Assign Request Owner</h3>
              <button className="modal-close" onClick={() => setShowReassignModal(false)}>
                <X size={18} />
              </button>
            </div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
              Select an agent to take ownership of this ticket.
            </p>
            <div className="form-group">
              <label>Available Team Members</label>
              <select 
                value={selectedAssigneeId} 
                onChange={(e) => setSelectedAssigneeId(e.target.value)}
              >
                <option value="">-- Select Assignee --</option>
                {MOCK_AGENTS.map(agent => (
                  <option key={agent.id} value={agent.id}>
                    {agent.name} ({agent.role})
                  </option>
                ))}
              </select>
            </div>
            <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
              <button className="btn btn-secondary" onClick={() => setShowReassignModal(false)}>Cancel</button>
              <button 
                className="btn btn-primary"
                disabled={!selectedAssigneeId}
                onClick={() => assignRequest(selectedRequest.id, selectedAssigneeId)}
              >
                Save Assignment
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
