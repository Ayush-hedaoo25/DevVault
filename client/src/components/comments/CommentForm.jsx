import React, { useState } from 'react';
import { toast } from 'react-toastify';
import { useAuth } from '../../hooks/useAuth';
import Avatar from '../common/Avatar';
import Button from '../common/Button';
import api from '../../api/axios';

const CommentForm = ({ resourceId, resourceType, onSuccess }) => {
  const { user } = useAuth();
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    setLoading(true);
    try {
      await api.post('/comments', { content: text, resourceId, resourceType });
      toast.success('Comment posted!');
      setText('');
      onSuccess?.();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to post comment');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="comment-form">
      <div className="comment-form-header">
        <Avatar src={user?.avatar} name={user?.username || 'User'} size="sm" />
        <div className="comment-form-body">
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Share your thoughts..."
            className="form-textarea"
            rows={3}
            style={{ marginBottom: 'var(--space-2)' }}
          />
          <div className="comment-form-actions">
            <Button type="submit" size="sm" loading={loading} disabled={!text.trim()}>
              Post Comment
            </Button>
          </div>
        </div>
      </div>
    </form>
  );
};

export default CommentForm;
