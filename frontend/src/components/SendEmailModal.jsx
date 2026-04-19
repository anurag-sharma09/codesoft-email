import React, { useState } from 'react';
import { sendEmail } from '../api';
import { useToast } from '../context';

export default function SendEmailModal({ template, onClose }) {
  const { addToast } = useToast();
  const [form, setForm] = useState({ recipientEmail: '', recipientName: '' });
  const [loading, setLoading] = useState(false);

  const handleSend = async () => {
    if (!form.recipientEmail) return addToast('Recipient email is required.', 'error');
    setLoading(true);
    try {
      await sendEmail({ templateId: template._id, ...form });
      addToast(`Email sent to ${form.recipientEmail}!`, 'success');
      onClose();
    } catch (err) {
      addToast(err.response?.data?.message || 'Failed to send email.', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div className="modal-header">
          <div>
            <div className="modal-title">Send Email</div>
            <div style={{ fontSize: '13px', color: 'var(--text-secondary)', marginTop: 2 }}>
              Template: <strong>{template.name}</strong>
            </div>
          </div>
          <button className="modal-close" onClick={onClose}>×</button>
        </div>

        <div className="modal-body">
          <div className="form-group">
            <label className="form-label">Recipient Name</label>
            <input
              className="form-control"
              placeholder="e.g. Alex Johnson"
              value={form.recipientName}
              onChange={e => setForm(f => ({ ...f, recipientName: e.target.value }))}
            />
            <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: 4 }}>
              Replaces <code style={{ color: 'var(--primary)' }}>{'{{RecipientName}}'}</code> in the template
            </div>
          </div>

          <div className="form-group" style={{ marginBottom: 0 }}>
            <label className="form-label">Recipient Email <span style={{ color: 'var(--danger)' }}>*</span></label>
            <input
              className="form-control"
              type="email"
              placeholder="e.g. alex@example.com"
              value={form.recipientEmail}
              onChange={e => setForm(f => ({ ...f, recipientEmail: e.target.value }))}
            />
          </div>
        </div>

        <div className="modal-footer">
          <button className="btn btn-ghost" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary" onClick={handleSend} disabled={loading}>
            {loading ? <><span className="spinner" style={{ width: 14, height: 14 }} /> Sending...</> : '📤 Send Email'}
          </button>
        </div>
      </div>
    </div>
  );
}
