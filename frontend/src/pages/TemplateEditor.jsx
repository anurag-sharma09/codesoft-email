import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { createTemplate, updateTemplate, getTemplate } from '../api';
import { useToast } from '../context';
import { TEMPLATE_TYPES, generateHtml, DEFAULT_VARS } from '../emailTemplates';

export default function TemplateEditor() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();
  const { addToast } = useToast();
  const iframeRef = useRef(null);

  // ── Template type & form state ────────────────────────────────────────────
  const [templateType, setTemplateType] = useState('contract');
  const [formState, setFormState] = useState({
    name:     '',
    subject:  '',
    status:   'draft',
    category: 'General',
  });
  const [vars, setVars] = useState(DEFAULT_VARS['contract']);
  const [htmlContent, setHtmlContent] = useState('');
  const [useCustomHtml, setUseCustomHtml] = useState(false);
  const [customHtml, setCustomHtml] = useState('');

  // ── Preview state ─────────────────────────────────────────────────────────
  const [device, setDevice] = useState('desktop'); // 'desktop' | 'mobile'
  const [saving, setSaving] = useState(false);
  const [loadingTemplate, setLoadingTemplate] = useState(isEdit);

  // ── Load existing template for edit ──────────────────────────────────────
  useEffect(() => {
    if (!isEdit) return;
    getTemplate(id)
      .then(({ data }) => {
        setFormState({
          name:     data.name,
          subject:  data.subject || '',
          status:   data.status || 'draft',
          category: data.category || 'General',
        });
        setCustomHtml(data.htmlContent);
        setUseCustomHtml(true);
      })
      .catch(() => addToast('Could not load template.', 'error'))
      .finally(() => setLoadingTemplate(false));
  }, [id]);

  // ── Live preview generation ───────────────────────────────────────────────
  useEffect(() => {
    const html = useCustomHtml ? customHtml : generateHtml(templateType, vars);
    setHtmlContent(html);
    if (iframeRef.current) {
      iframeRef.current.srcdoc = html;
    }
  }, [templateType, vars, useCustomHtml, customHtml]);

  // ── Field helpers ─────────────────────────────────────────────────────────
  const setForm = (key, val) => setFormState(f => ({ ...f, [key]: val }));
  const setVar  = (key, val) => setVars(v => ({ ...v, [key]: val }));

  const handleTypeChange = (type) => {
    setTemplateType(type);
    setVars(DEFAULT_VARS[type]);
  };

  // ── Save / Update ─────────────────────────────────────────────────────────
  const handleSave = async () => {
    if (!formState.name) return addToast('Template name is required.', 'error');
    setSaving(true);
    const payload = {
      ...formState,
      htmlContent,
      designState: { templateType, vars },
    };
    try {
      if (isEdit) {
        await updateTemplate(id, payload);
        addToast('Template updated! ✅', 'success');
      } else {
        await createTemplate(payload);
        addToast('Template created! 🎉', 'success');
        navigate('/dashboard');
      }
    } catch (err) {
      addToast(err.response?.data?.message || 'Save failed.', 'error');
    } finally {
      setSaving(false);
    }
  };

  if (loadingTemplate) {
    return <div className="page-loader"><span className="spinner" /> Loading template...</div>;
  }

  // ── Variable field definitions for each template type ────────────────────
  const VAR_FIELDS = {
    contract: [
      { key: 'recipientName',   label: 'Recipient Name',    placeholder: '{{RecipientName}}' },
      { key: 'contractAddress', label: 'Contract Address',  placeholder: '0x...' },
      { key: 'network',         label: 'Network',           placeholder: 'Ethereum Mainnet' },
      { key: 'timestamp',       label: 'Timestamp (UTC)',   placeholder: new Date().toUTCString() },
      { key: 'ctaUrl',          label: 'Explorer URL',      placeholder: 'https://etherscan.io/...' },
      { key: 'companyName',     label: 'Company Name',      placeholder: 'Nexus Platform' },
    ],
    github: [
      { key: 'recipientName', label: 'Recipient Name', placeholder: '{{RecipientName}}' },
      { key: 'repoName',      label: 'Repository',     placeholder: 'user/repo' },
      { key: 'branch',        label: 'Branch',         placeholder: 'main' },
      { key: 'commitHash',    label: 'Commit Hash',    placeholder: 'a1b2c3d' },
      { key: 'ctaUrl',        label: 'GitHub URL',     placeholder: 'https://github.com/...' },
      { key: 'companyName',   label: 'Company Name',   placeholder: 'Nexus Platform' },
    ],
    marketing: [
      { key: 'heroTitle',    label: 'Hero Title',     placeholder: 'The Future of Dev is Here.' },
      { key: 'heroSubtitle', label: 'Hero Subtitle',  placeholder: 'Tagline...' },
      { key: 'bodyText',     label: 'Body Text',      placeholder: 'Main paragraph...' },
      { key: 'ctaText',      label: 'CTA Label',      placeholder: 'Get Started →' },
      { key: 'ctaUrl',       label: 'CTA URL',        placeholder: 'https://...' },
      { key: 'category',     label: 'Category Badge', placeholder: 'Announcement' },
      { key: 'companyName',  label: 'Company Name',   placeholder: 'Nexus Platform' },
    ],
  };

  const previewWidth = device === 'mobile' ? '375px' : '100%';

  return (
    <div className="editor-page">
      {/* ── Page Header ── */}
      <div className="page-header">
        <div>
          <h1 className="page-title">{isEdit ? 'Edit Template' : 'New Template'}</h1>
          <p className="page-subtitle">Design, preview, and publish in one place.</p>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <button className="btn btn-ghost" onClick={() => navigate('/dashboard')}>
            ← Back
          </button>
          <button className="btn btn-primary" onClick={handleSave} disabled={saving}>
            {saving
              ? <><span className="spinner" style={{ width: 14, height: 14 }} /> Saving...</>
              : isEdit ? '💾 Update' : '✅ Save & Publish'}
          </button>
        </div>
      </div>

      <div className="editor-layout">
        {/* ══ LEFT PANEL — Controls ══════════════════════════════════════════ */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>

          {/* Template Info */}
          <div className="editor-panel">
            <div className="panel-title">📋 Template Info</div>

            <div className="form-group">
              <label className="form-label">Template Name *</label>
              <input className="form-control" placeholder="e.g. Contract Deploy Alert"
                value={formState.name} onChange={e => setForm('name', e.target.value)} />
            </div>

            <div className="form-group">
              <label className="form-label">Email Subject</label>
              <input className="form-control" placeholder="e.g. Your contract is live!"
                value={formState.subject} onChange={e => setForm('subject', e.target.value)} />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label">Status</label>
                <select className="form-control" value={formState.status}
                  onChange={e => setForm('status', e.target.value)}>
                  <option value="draft">Draft</option>
                  <option value="published">Published</option>
                </select>
              </div>
              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label">Category</label>
                <input className="form-control" placeholder="General"
                  value={formState.category} onChange={e => setForm('category', e.target.value)} />
              </div>
            </div>
          </div>

          {/* Template Builder */}
          {!useCustomHtml && (
            <div className="editor-panel">
              <div className="panel-title">🎨 Template Type</div>

              <div className="template-tabs">
                {TEMPLATE_TYPES.map(t => (
                  <button key={t.id}
                    className={`template-tab ${templateType === t.id ? 'active' : ''}`}
                    onClick={() => handleTypeChange(t.id)}>
                    {t.label}
                  </button>
                ))}
              </div>

              <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 16 }}>
                {TEMPLATE_TYPES.find(t => t.id === templateType)?.description}
              </div>

              {/* Dynamic variable fields */}
              {VAR_FIELDS[templateType].map(field => (
                <div className="form-group" key={field.key}
                  style={{ marginBottom: 12 }}>
                  <label className="form-label">{field.label}</label>
                  <input className="form-control" placeholder={field.placeholder}
                    value={vars[field.key] || ''}
                    onChange={e => setVar(field.key, e.target.value)} />
                </div>
              ))}
            </div>
          )}

          {/* Custom HTML toggle */}
          <div className="editor-panel">
            <div className="panel-title">⌨️ Custom HTML</div>
            <label style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer',
              fontSize: 14, color: 'var(--text-secondary)', marginBottom: useCustomHtml ? 16 : 0 }}>
              <input type="checkbox" checked={useCustomHtml}
                onChange={e => setUseCustomHtml(e.target.checked)}
                style={{ accentColor: 'var(--primary)', width: 16, height: 16 }} />
              Use raw HTML (custom code)
            </label>
            {useCustomHtml && (
              <textarea className="form-control"
                style={{ minHeight: 280, fontSize: 12 }}
                placeholder="Paste your complete email HTML here..."
                value={customHtml}
                onChange={e => setCustomHtml(e.target.value)} />
            )}
          </div>
        </div>

        {/* ══ RIGHT PANEL — Live Preview ════════════════════════════════════ */}
        <div className="preview-panel">
          <div className="preview-toolbar">
            <span className="preview-toolbar-title">🖥 Live Preview</span>
            <div className="device-toggle">
              <button className={`device-btn ${device === 'desktop' ? 'active' : ''}`}
                onClick={() => setDevice('desktop')}>Desktop</button>
              <button className={`device-btn ${device === 'mobile' ? 'active' : ''}`}
                onClick={() => setDevice('mobile')}>Mobile</button>
            </div>
          </div>

          <div className="preview-frame-wrapper"
            style={{ justifyContent: device === 'mobile' ? 'center' : 'stretch' }}>
            <iframe
              ref={iframeRef}
              className="preview-iframe"
              title="Email Preview"
              srcDoc={htmlContent}
              style={{
                width: previewWidth,
                height: 700,
                maxWidth: '100%',
              }}
              sandbox="allow-same-origin"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
