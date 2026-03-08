import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import { FiX } from 'react-icons/fi';
import Button from '../common/Button';
import api from '../../api/axios';

const LANGUAGES = [
  'javascript', 'typescript', 'python', 'rust', 'go', 'java', 'cpp', 'c',
  'css', 'html', 'shell', 'bash', 'sql', 'php', 'ruby', 'swift', 'kotlin',
  'dart', 'r', 'scala', 'yaml', 'json', 'xml', 'markdown', 'plaintext',
];

const SnippetForm = ({ snippet, onSuccess, onCancel }) => {
  const [form, setForm] = useState({
    title: '',
    description: '',
    language: 'javascript',
    code: '',
    tags: [],
    isPublic: true,
  });
  const [tagInput, setTagInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (snippet) {
      setForm({
        title: snippet.title || '',
        description: snippet.description || '',
        language: snippet.language || 'javascript',
        code: snippet.code || '',
        tags: snippet.tags || [],
        isPublic: snippet.isPublic !== false,
      });
    }
  }, [snippet]);

  const validate = () => {
    const newErrors = {};
    if (!form.title.trim()) newErrors.title = 'Title is required';
    if (!form.code.trim()) newErrors.code = 'Code is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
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
      if (snippet?._id) {
        await api.put(`/snippets/${snippet._id}`, form);
        toast.success('Snippet updated successfully!');
      } else {
        await api.post('/snippets', form);
        toast.success('Snippet created successfully!');
      }
      onSuccess?.();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to save snippet');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
      <div className="form-group">
        <label className="form-label">Title <span className="required">*</span></label>
        <input
          type="text"
          name="title"
          value={form.title}
          onChange={handleChange}
          placeholder="Enter a descriptive title"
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
          placeholder="Briefly describe what this snippet does"
          className="form-textarea"
          rows={2}
        />
      </div>

      <div className="form-group">
        <label className="form-label">Language <span className="required">*</span></label>
        <select
          name="language"
          value={form.language}
          onChange={handleChange}
          className="form-select"
        >
          {LANGUAGES.map(lang => (
            <option key={lang} value={lang}>{lang.charAt(0).toUpperCase() + lang.slice(1)}</option>
          ))}
        </select>
      </div>

      <div className="form-group">
        <label className="form-label">Code <span className="required">*</span></label>
        <textarea
          name="code"
          value={form.code}
          onChange={handleChange}
          placeholder="Paste your code here..."
          className={`form-textarea code-textarea ${errors.code ? 'error' : ''}`}
          rows={10}
          spellCheck={false}
        />
        {errors.code && <span className="form-error">{errors.code}</span>}
      </div>

      <div className="form-group">
        <label className="form-label">Tags <span className="form-hint">(press Enter or comma to add)</span></label>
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

      <div className="checkbox-group">
        <input
          type="checkbox"
          id="isPublic"
          name="isPublic"
          checked={form.isPublic}
          onChange={handleChange}
          className="form-checkbox"
        />
        <label htmlFor="isPublic" className="form-label" style={{ margin: 0 }}>
          Make this snippet public
        </label>
      </div>

      <div style={{ display: 'flex', gap: 'var(--space-3)', justifyContent: 'flex-end', marginTop: 'var(--space-2)' }}>
        {onCancel && (
          <Button variant="secondary" onClick={onCancel} type="button">
            Cancel
          </Button>
        )}
        <Button type="submit" loading={loading}>
          {snippet?._id ? 'Update Snippet' : 'Create Snippet'}
        </Button>
      </div>
    </form>
  );
};

export default SnippetForm;
