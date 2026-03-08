import React, { useState } from 'react';
import { toast } from 'react-toastify';
import { FiX } from 'react-icons/fi';
import Button from '../common/Button';
import api from '../../api/axios';

const CATEGORIES = ['Article', 'Tool', 'Documentation', 'Tutorial', 'Video', 'Other'];

const BookmarkForm = ({ onSuccess, onCancel }) => {
  const [form, setForm] = useState({
    url: '',
    title: '',
    description: '',
    category: 'Article',
    tags: [],
  });
  const [tagInput, setTagInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    if (!form.url.trim()) newErrors.url = 'URL is required';
    else {
      try { new URL(form.url); } catch { newErrors.url = 'Invalid URL'; }
    }
    if (!form.title.trim()) newErrors.title = 'Title is required';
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
      await api.post('/bookmarks', form);
      toast.success('Bookmark saved!');
      onSuccess?.();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to save bookmark');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
      <div className="form-group">
        <label className="form-label">URL <span className="required">*</span></label>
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
        <label className="form-label">Title <span className="required">*</span></label>
        <input
          type="text"
          name="title"
          value={form.title}
          onChange={handleChange}
          placeholder="Bookmark title"
          className={`form-input ${errors.title ? 'error' : ''}`}
        />
        {errors.title && <span className="form-error">{errors.title}</span>}
      </div>

      <div className="form-group">
        <label className="form-label">Description</label>
        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          placeholder="What is this bookmark about?"
          className="form-textarea"
          rows={3}
        />
      </div>

      <div className="form-group">
        <label className="form-label">Category</label>
        <select name="category" value={form.category} onChange={handleChange} className="form-select">
          {CATEGORIES.map(cat => <option key={cat} value={cat}>{cat}</option>)}
        </select>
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
        <Button type="submit" loading={loading}>Save Bookmark</Button>
      </div>
    </form>
  );
};

export default BookmarkForm;
