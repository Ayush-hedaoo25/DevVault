import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import { FiX } from 'react-icons/fi';
import Button from '../common/Button';
import api from '../../api/axios';

const CATEGORIES = ['Tutorial', 'Opinion', 'News', 'Reference', 'Showcase'];

const ArticleForm = ({ article, onSuccess, onCancel }) => {
  const [form, setForm] = useState({
    title: '',
    content: '',
    coverImage: '',
    category: 'Tutorial',
    tags: [],
    isPublished: true,
  });
  const [tagInput, setTagInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (article) {
      setForm({
        title: article.title || '',
        content: article.content || '',
        coverImage: article.coverImage || '',
        category: article.category || 'Tutorial',
        tags: article.tags || [],
        isPublished: article.isPublished !== false,
      });
    }
  }, [article]);

  const validate = () => {
    const newErrors = {};
    if (!form.title.trim()) newErrors.title = 'Title is required';
    if (!form.content.trim()) newErrors.content = 'Content is required';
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
      if (article?._id) {
        await api.put(`/articles/${article._id}`, form);
        toast.success('Article updated successfully!');
      } else {
        await api.post('/articles', form);
        toast.success('Article published successfully!');
      }
      onSuccess?.();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to save article');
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
          placeholder="Article title"
          className={`form-input ${errors.title ? 'error' : ''}`}
        />
        {errors.title && <span className="form-error">{errors.title}</span>}
      </div>

      <div className="form-group">
        <label className="form-label">Cover Image URL</label>
        <input
          type="url"
          name="coverImage"
          value={form.coverImage}
          onChange={handleChange}
          placeholder="https://example.com/image.jpg"
          className="form-input"
        />
      </div>

      <div className="form-group">
        <label className="form-label">Category</label>
        <select name="category" value={form.category} onChange={handleChange} className="form-select">
          {CATEGORIES.map(cat => <option key={cat} value={cat}>{cat}</option>)}
        </select>
      </div>

      <div className="form-group">
        <label className="form-label">
          Content <span className="required">*</span>
          <span className="form-hint" style={{ marginLeft: 'var(--space-2)' }}>(Markdown supported)</span>
        </label>
        <textarea
          name="content"
          value={form.content}
          onChange={handleChange}
          placeholder="Write your article in Markdown..."
          className={`form-textarea ${errors.content ? 'error' : ''}`}
          rows={15}
        />
        {errors.content && <span className="form-error">{errors.content}</span>}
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
        {onCancel && (
          <Button variant="secondary" onClick={onCancel} type="button">Cancel</Button>
        )}
        <Button type="submit" loading={loading}>
          {article?._id ? 'Update Article' : 'Publish Article'}
        </Button>
      </div>
    </form>
  );
};

export default ArticleForm;
