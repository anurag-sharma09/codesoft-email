import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getTemplates, getStats, deleteTemplate } from '../api';
import { useAuth, useToast } from '../context';
import SendEmailModal from '../components/SendEmailModal';

export default function Dashboard() {
  const { user } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();

  const [templates, setTemplates] = useState([]);
  const [stats, setStats] = useState({ total: 0, drafts: 0, published: 0, totalSent: 0 });
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');
  const [sendingTemplate, setSendingTemplate] = useState(null);
  const [deleting, setDeleting] = useState(null);

  const fetchAll = async () => {
    try {
      const [tmplRes, statsRes] = await Promise.all([getTemplates(), getStats()]);
      setTemplates(tmplRes.data);
      setStats(statsRes.data);
    } catch {
      addToast('Failed to load templates.', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchAll(); }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this template permanently?')) return;
    setDeleting(id);
    try {
      await deleteTemplate(id);
      addToast('Template deleted.', 'success');
      fetchAll();
    } catch {
      addToast('Failed to delete template.', 'error');
    } finally {
      setDeleting(null);
    }
  };

  const filtered = templates.filter((t) => {
    const matchSearch =
      t.name.toLowerCase().includes(search.toLowerCase()) ||
      (t.subject || '').toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === 'all' || t.status === filter;
    return matchSearch && matchFilter;
  });

  const StatCard = ({ icon, label, value, color }) => (
    <div className="stat-card">
      <div className={`stat-icon ${color}`}>{icon}</div>
      <div className="stat-info">
        <div className="stat-label">{label}</div>
        <div className="stat-value">{value}</div>
      </div>
    </div>
  );

  return (
    <div>
      {/* ── Page Header ── */}
      <div className="page-header">
        <div>
          <h1 className="page-title">Good {greeting()}, {user?.name?.split(' ')[0]} 👋</h1>
          <p className="page-subtitle">Manage and send your email campaigns from one place.</p>
        </div>
        <button className="btn btn-primary" onClick={() => navigate('/editor')}>
          + New Template
        </button>
      </div>

      {/* ── Stats ── */}
      <div className="stats-grid">
        <StatCard icon="📋" label="Total Templates" value={stats.total}    color="blue"   />
        <StatCard icon="✅" label="Published"       value={stats.published} color="green"  />
        <StatCard icon="📝" label="Drafts"          value={stats.drafts}   color="yellow" />
        <StatCard icon="📤" label="Emails Sent"     value={stats.totalSent} color="purple" />
      </div>

      {/* ── Filter Bar ── */}
      <div className="filter-bar">
        <div className="search-wrapper">
          <span className="search-icon">🔍</span>
          <input
            className="search-input form-control"
            placeholder="Search templates..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ paddingLeft: 38 }}
          />
        </div>
        <select
          className="form-control"
          style={{ width: 'auto', minWidth: 130 }}
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="all">All Status</option>
          <option value="draft">Draft</option>
          <option value="published">Published</option>
        </select>
      </div>

      {/* ── Template Grid ── */}
      {loading ? (
        <div className="page-loader">
          <span className="spinner" /> Loading templates...
        </div>
      ) : filtered.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">📭</div>
          <h3>{templates.length === 0 ? 'No templates yet' : 'No results found'}</h3>
          <p>
            {templates.length === 0
              ? 'Create your first professional email template.'
              : 'Try a different search term or filter.'}
          </p>
          {templates.length === 0 && (
            <button className="btn btn-primary" onClick={() => navigate('/editor')}>
              Create Template
            </button>
          )}
        </div>
      ) : (
        <div className="templates-grid">
          {filtered.map((t) => (
            <TemplateCard
              key={t._id}
              template={t}
              onEdit={() => navigate(`/editor/${t._id}`)}
              onSend={() => setSendingTemplate(t)}
              onDelete={() => handleDelete(t._id)}
              deleting={deleting === t._id}
            />
          ))}
        </div>
      )}

      {/* ── Send Modal ── */}
      {sendingTemplate && (
        <SendEmailModal
          template={sendingTemplate}
          onClose={() => { setSendingTemplate(null); fetchAll(); }}
        />
      )}
    </div>
  );
}

/* ── Inline Template Card ─────────────────────────────────────────────────── */
function TemplateCard({ template, onEdit, onSend, onDelete, deleting }) {
  const date = new Date(template.createdAt).toLocaleDateString('en-IN', {
    day: '2-digit', month: 'short', year: 'numeric'
  });

  return (
    <div className="template-card">
      {/* Mini Preview */}
      <div className="card-preview">
        <iframe
          srcDoc={template.htmlContent}
          title={template.name}
          sandbox="allow-same-origin"
          scrolling="no"
        />
        <div className="card-preview-overlay" />
      </div>

      <div className="card-body">
        <div className="card-name" title={template.name}>{template.name}</div>
        <div className="card-subject">{template.subject || 'No subject'}</div>
        <div className="card-meta">
          <span className={`badge badge-${template.status}`}>
            {template.status === 'published' ? '● Published' : '○ Draft'}
          </span>
          <span className="card-date">{date}</span>
        </div>
      </div>

      <div className="card-actions">
        <button className="btn btn-ghost btn-sm" style={{ flex: 1 }} onClick={onEdit}>
          ✏️ Edit
        </button>
        <button className="btn btn-success btn-sm" style={{ flex: 1 }} onClick={onSend}>
          📤 Send
        </button>
        <button
          className="btn btn-danger btn-sm"
          onClick={onDelete}
          disabled={deleting}
          style={{ flex: '0 0 36px', padding: '5px' }}
        >
          {deleting ? <span className="spinner" style={{ width: 12, height: 12 }} /> : '🗑'}
        </button>
      </div>
    </div>
  );
}

function greeting() {
  const h = new Date().getHours();
  if (h < 12) return 'morning';
  if (h < 17) return 'afternoon';
  return 'evening';
}
