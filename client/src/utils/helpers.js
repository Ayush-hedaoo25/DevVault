export const formatDate = (date) => {
  return new Date(date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
};

export const timeAgo = (date) => {
  const seconds = Math.floor((new Date() - new Date(date)) / 1000);
  const intervals = [
    { label: 'year', seconds: 31536000 },
    { label: 'month', seconds: 2592000 },
    { label: 'week', seconds: 604800 },
    { label: 'day', seconds: 86400 },
    { label: 'hour', seconds: 3600 },
    { label: 'minute', seconds: 60 },
  ];
  for (const interval of intervals) {
    const count = Math.floor(seconds / interval.seconds);
    if (count >= 1) return `${count} ${interval.label}${count !== 1 ? 's' : ''} ago`;
  }
  return 'just now';
};

export const truncate = (str, length = 150) => {
  if (!str) return '';
  return str.length > length ? str.substring(0, length) + '...' : str;
};

export const calculateReadingTime = (content) => {
  if (!content) return '1 min read';
  const words = content.trim().split(/\s+/).length;
  const minutes = Math.ceil(words / 200);
  return `${minutes} min read`;
};

export const copyToClipboard = async (text) => {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
};

export const getLanguageColor = (language) => {
  const colors = {
    javascript: '#f7df1e',
    typescript: '#3178c6',
    python: '#3776ab',
    rust: '#ce412b',
    go: '#00add8',
    java: '#ed8b00',
    cpp: '#00599c',
    css: '#1572b6',
    html: '#e34f26',
    shell: '#4eaa25',
    bash: '#4eaa25',
    sql: '#336791',
    php: '#777bb4',
    ruby: '#cc342d',
    swift: '#fa7343',
    kotlin: '#7f52ff',
    default: '#06b6d4',
  };
  return colors[language?.toLowerCase()] || colors.default;
};
