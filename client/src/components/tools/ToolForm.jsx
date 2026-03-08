import React, { useState } from 'react';
import { toast } from 'react-toastify';
import { FiX } from 'react-icons/fi';
import Button from '../common/Button';
import api from '../../api/axios';

const CATEGORIES = ['Editor', 'Framework', 'Library', 'Database', 'DevOps', 'Design', 'Testing', 'Security', 'Other'];
const PRICING_OPTIONS = ['Free', 'Paid', 'Freemium', 'Open Source'];

const ToolForm = ({ onSuccess, onCancel }) => {
  const [form, setForm] = useState({
    name: '',
    url: '',
    description: '',
    category: 'Other',
    pricing: 'Free',
    logo: '',
    tags: [],
  });
  const [tagInput, setTagInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    if (!form.name.trim()) newErrors.name = 'Name is required';
    if (!form.url.trim()) newErrors.url = 'URL is required';
    else {
      try { new URL(form.url); } catch { newErrors.url = 'Invalid URL'; }
    }
    if (!form.description.trim()) newErrors.description = 'Description is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const handleTagKeyDown = (e) => {
    if ((e.key === 'Enter' || e.key === ',') && tagInput.trim()) {
      e.preventDefault();
      const newTag = tagInput.trim().toLowerCase().replace(/,/g, '');
      if (newTag && !form.tags.includes(newTag) && form.tags.length < 10) {
        setForm(prev => ({ ...prev, tags: [...prev.tags, newTag] }));
      }
      setTagInput('');
    } else if (e.key === 'Backspace' && !tagInput && form.tags.length > 0) {
      setForm(prev => ({ ...prev, tags: prev.tags.slice(0, -1) }));
    }
  };

  const removeTag = (tag) => {
    setForm(prev => ({ ...prev, tags: prev.tags.filter(t => t !== tag) }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      await api.post('/tools', form);
      toast.success('Tool submitted successfully!');
      onSuccess?.();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to submit tool');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
      <div className="form-group">
        <label className="form-label">Tool Name <span className="required">*</span></label>
        <input
          type="text"
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="e.g. VS Code, Webpack, Docker"
          className={`form-input ${errors.name ? 'error' : ''}`}
        />
        {errors.name && <span className="form-error">{errors.name}</span>}
      </div>

      <div className="form-group">
        <label className="form-label">Website URL <span className="required">*</span></label>
        <input
          type="url"
          name="url"
          value={form.url}
          onChange={handleChange}
          placeholder="https://example.com"
          className={`form-input ${errors.url ? 'error' : ''}`}
        />
        {errors.url && <span className="form-error">{errors.url}</span>}
      </div>

      <div className="form-group">
        <label className="form-label">Logo URL</label>
        <input
          type="url"
          name="logo"
          value={form.logo}
          onChange={handleChange}
          placeholder="https://example.com/logo.png"
          className="form-input"
        />
      </div>

      <div className="grid-2" style={{ gap: 'var(--space-4)' }}>
        <div className="form-group" style={{ marginBottom: 0 }}>
          <label className="form-label">Category</label>
          <select name="category" value={form.category} onChange={handleChange} className="form-select">
            {CATEGORIES.map(cat => <option key={cat} value={cat}>{cat}</option>)}
          </select>
        </div>
        <div className="form-group" style={{ marginBottom: 0 }}>
          <label className="form-label">Pricing</label>
          <select name="pricing" value={form.pricing} onChange={handleChange} className="form-select">
            {PRICING_OPTIONS.map(p => <option key={p} value={p}>{p}</option>)}
          </select>
        </div>
      </div>

      <div className="form-group">
        <label className="form-label">Description <span className="required">*</span></label>
        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          placeholder="Describe what this tool does and why developers should use it"
          className={`form-textarea ${errors.description ? 'error' : ''}`}
          rows={4}
        />
        {errors.description && <span className="form-error">{errors.description}</span>}
      </div>

      <div className="form-group">
        <label className="form-label">Tags</label>
        <div className="tag-input-container">
          {form.tags.map(tag => (
            <span key={tag} className="tag-chip">
              #{tag}
              <button type="button" className="tag-chip-remove" onClick={() => removeTag(tag)}>
                <FiX size={10} />
              </button>
            </span>
          ))}
          <input
            type="text"
            value={tagInput}
            onChange={(e) => setTagInput(e.target.value)}
            onKeyDown={handleTagKeyDown}
            placeholder={form.tags.length === 0 ? 'Add tags...' : ''}
            className="tag-input"
          />
        </div>
      </div>

      <div style={{ display: 'flex', gap: 'var(--space-3)', justifyContent: 'flex-end' }}>
        {onCancel && <Button variant="secondary" onClick={onCancel} type="button">Cancel</Button>}
        <Button type="submit" loading={loading}>Submit Tool</Button>
      </div>
    </form>
  );
};

export default ToolForm;
