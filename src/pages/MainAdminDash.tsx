import React, { useState } from 'react';
import {
  Container, Row, Col, Nav, Navbar, Card, Button, Form, ListGroup, Badge,
  ProgressBar, Dropdown, Modal, Pagination, InputGroup
} from 'react-bootstrap';
import { BarChart2, Users, FileText, Settings, Bell, User, Search, Plus, BookOpen, Mail, Send, PanelLeft, Bot } from 'lucide-react';
import 'bootstrap/dist/css/bootstrap.min.css';
import './MainAdminDash.css';
import BlogPost from '../Components/BlogPost';
import { useBlog } from '../context/BlogContext';
import { BlogPost as BlogPostType } from '../types/blog';
import BlogForm from '../Components/BlogForm';
import NewsletterAdmin from '../Components/NewsletterAdmin';
import CustomDigestAdmin from '../Components/CustomDigestAdmin';
import LiveDeskAdmin from '../Components/LiveDeskAdmin';
import { DEFAULT_ADMIN_SECRET } from '../config/adminDefaults';

/** Same key as CustomDigestAdmin — paste secret there or set REACT_APP_ADMIN_SECRET at build time. */
const DIGEST_ADMIN_SECRET_KEY = 'cc_digest_admin_secret';

function getDigestAdminSecret(): string {
  try {
    return (
      (sessionStorage.getItem(DIGEST_ADMIN_SECRET_KEY) || process.env.REACT_APP_ADMIN_SECRET || '').trim() ||
      DEFAULT_ADMIN_SECRET
    );
  } catch {
    return (process.env.REACT_APP_ADMIN_SECRET || '').trim() || DEFAULT_ADMIN_SECRET;
  }
}

// Prefer same-origin /backend → camify (vercel.json rewrite). Avoid stale Vercel c-back.
const API_BASE_URL: string =
  (process.env.REACT_APP_API_BASE_URL || '').trim() ||
  (typeof window !== 'undefined' ? `${window.location.origin}/backend` : 'https://www.coinsclarity.com/backend');
const getAdminApiBases = (): string[] => {
  const bases: string[] = [];
  if (API_BASE_URL) bases.push(API_BASE_URL);
  if (typeof window !== 'undefined') {
    bases.push(`${window.location.origin}/backend`);
    bases.push(window.location.origin);
  }
  bases.push('https://camify.fun.coinsclarity.com');
  bases.push('https://www.coinsclarity.com/backend');
  bases.push('http://localhost:5000');
  return Array.from(new Set(bases.filter(Boolean)));
};
const fetchJson = async (path: string, init?: RequestInit): Promise<any> => {
  let lastErr: any;
  for (const base of getAdminApiBases()) {
    try {
      const url = `${base.replace(/\/$/, '')}${path.startsWith('/') ? path : `/${path}`}`;
      const res = await fetch(url, init);
      const data = await safeJson(res);
      try { (window as any).__adminOkBase = base; } catch {}
      return data;
    } catch (e) {
      lastErr = e;
    }
  }
  throw lastErr;
};
// Shared JSON helper
const safeJson = async <T = any>(res: Response): Promise<T> => {
  const contentType = res.headers.get('content-type') || '';
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`HTTP ${res.status}: ${text.slice(0, 200)}`);
  }
  if (!contentType.includes('application/json')) {
    const text = await res.text();
    throw new Error(`Expected JSON, got: ${text.slice(0, 160)}`);
  }
  return res.json();
};
// Inline admin notifications to avoid module resolution issues
const AdminNotifications: React.FC = () => {
  const [items, setItems] = React.useState<Array<{ _id: string; type: string; email?: string; ip?: string; country?: string; createdAt: string; seen: boolean }>>([]);
  const [unseen, setUnseen] = React.useState(0);
  const [loading, setLoading] = React.useState(false);
  const fetchNotifications = async () => {
    try {
      setLoading(true);
      const data = await fetchJson(`/admin/user-events?limit=50`);
      if (data?.success) {
        const onlyAuth = (data.data || []).filter((e: any) => e.type === 'user_registered' || e.type === 'user_login');
        setItems(onlyAuth);
        try {
          const key = 'admin_bell_last_open';
          const last = localStorage.getItem(key);
          if (last) {
            const lastTs = new Date(last).getTime();
            const count = onlyAuth.filter((e: any) => new Date(e.createdAt).getTime() > lastTs).length;
            setUnseen(count);
          } else {
            setUnseen(onlyAuth.length);
          }
        } catch {}
      }
    } catch (_) {
      // no-op
    } finally {
      setLoading(false);
    }
  };

  const markSeen = () => {
    try { localStorage.setItem('admin_bell_last_open', new Date().toISOString()); } catch {}
    setUnseen(0);
  };

  React.useEffect(() => {
    fetchNotifications();
    const id = setInterval(fetchNotifications, 30000);
    return () => clearInterval(id);
  }, []);

  return (
    <Dropdown align="end" onToggle={(isOpen) => {
      if (isOpen) {
        fetchNotifications();
        markSeen();
      }
    }}>
      <Dropdown.Toggle variant="light" id="admin-notifications">
        <div style={{ position: 'relative', display: 'inline-block' }}>
          <Bell size={20} />
          {unseen > 0 && (
            <Badge bg="danger" pill style={{ position: 'absolute', top: -6, right: -6, fontSize: 10 }}>
              {unseen}
            </Badge>
          )}
        </div>
      </Dropdown.Toggle>
      <Dropdown.Menu style={{ minWidth: 320 }}>
        <div className="px-3 py-2 d-flex justify-content-between align-items-center">
          <strong>Notifications</strong>
          {loading && <span className="spinner-border spinner-border-sm" role="status" />}
        </div>
        <Dropdown.Divider />
        {items.length === 0 ? (
          <div className="px-3 py-2 text-muted">No notifications</div>
        ) : (
          items.slice(0, 10).map((n) => (
            <Dropdown.Item key={n._id} className="py-2">
              {n.type === 'user_registered' ? (
                <div>
                  <div><strong>New user</strong> {n.email}</div>
                  <div className="text-muted" style={{ fontSize: 12 }}>{new Date(n.createdAt).toLocaleString()}</div>
                  {(n.ip || n.country) && <div className="text-muted" style={{ fontSize: 12 }}>IP: {n.ip || '-'}{n.country ? ` · ${n.country}` : ''}</div>}
                </div>
              ) : n.type === 'user_login' ? (
                <div>
                  <div><strong>User login</strong> {n.email}</div>
                  <div className="text-muted" style={{ fontSize: 12 }}>{new Date(n.createdAt).toLocaleString()}</div>
                  {(n.ip || n.country) && <div className="text-muted" style={{ fontSize: 12 }}>IP: {n.ip || '-'}{n.country ? ` · ${n.country}` : ''}</div>}
                </div>
              ) : (
                <div>
                  <div>{n.type}</div>
                  <div className="text-muted" style={{ fontSize: 12 }}>{new Date(n.createdAt).toLocaleString()}</div>
                  {(n.ip || n.country) && <div className="text-muted" style={{ fontSize: 12 }}>IP: {n.ip || '-'}{n.country ? ` · ${n.country}` : ''}</div>}
                </div>
              )}
            </Dropdown.Item>
          ))
        )}
      </Dropdown.Menu>
    </Dropdown>
  );
};

const MainDashboard: React.FC = () => {
  const { posts, addPost, updatePost, deletePost } = useBlog();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeSection, setActiveSection] = useState('dashboard');
  const [showModal, setShowModal] = useState(false);
  const [editingPost, setEditingPost] = useState<BlogPostType | null>(null);

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

  const handleSubmit = async (formData: Omit<BlogPostType, 'id'>) => {
    try {
      if (editingPost) {
        await updatePost({ ...editingPost, ...formData } as BlogPostType);
      } else {
        await addPost({ ...formData, date: new Date().toISOString() });
      }
      setShowModal(false);
      setEditingPost(null);
    } catch (err) {
      console.error('Error saving post:', err);
    }
  };

  const handleEdit = (post: BlogPostType) => {
    setEditingPost(post);
    setShowModal(true);
  };

  const handleCancel = () => {
    setShowModal(false);
    setEditingPost(null);
  };

  const handleCreateNewPost = () => {
    setEditingPost(null);
    setShowModal(true);
  };
  // Social posting section
  const SocialSection: React.FC = () => {
    const [text, setText] = React.useState('');
    const [imageUrl, setImageUrl] = React.useState('');
    const [toX, setToX] = React.useState(true);
    const [toIG, setToIG] = React.useState(false);
    const [loading, setLoading] = React.useState(false);
    const [result, setResult] = React.useState<any>(null);
    const [error, setError] = React.useState<string | null>(null);
    const [showPreview, setShowPreview] = React.useState(false);
    const [validImage, setValidImage] = React.useState<boolean | null>(null);

    const postSocial = async () => {
      const payload = { text, imageUrl, platforms: { x: toX, instagram: toIG } };
      return fetchJson(`/admin/social/post`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
    };

    // Restore and persist platform selections
    React.useEffect(() => {
      try {
        const saved = JSON.parse(localStorage.getItem('social_prefs') || 'null');
        if (saved && typeof saved === 'object') {
          if (typeof saved.toX === 'boolean') setToX(saved.toX);
          if (typeof saved.toIG === 'boolean') setToIG(saved.toIG);
        }
      } catch {}
    }, []);
    React.useEffect(() => {
      try { localStorage.setItem('social_prefs', JSON.stringify({ toX, toIG })); } catch {}
    }, [toX, toIG]);

    // Validate image URL format for preview/IG
    React.useEffect(() => {
      if (!imageUrl) { setValidImage(null); return; }
      try {
        const u = new URL(imageUrl);
        setValidImage(/^https?:$/i.test(u.protocol));
      } catch { setValidImage(false); }
    }, [imageUrl]);

    const handleSubmit = async (e: React.FormEvent) => {
      e.preventDefault();
      setError(null);
      setResult(null);
      if (!text.trim()) { setError('Post text is required'); return; }
      if (!toX && !toIG) { setError('Select at least one platform'); return; }
      if (toIG && !imageUrl.trim()) { setError('Instagram requires an image URL'); return; }
      if (toIG && validImage === false) { setError('Provide a valid image URL (http/https) for Instagram'); return; }
      try {
        setLoading(true);
        const data = await postSocial();
        if (!data?.success) throw new Error(data?.message || 'Failed to post');
        setResult(data.results);
        setText('');
        setImageUrl('');
      } catch (err: any) {
        const msg = String(err?.message || '').toLowerCase();
        if (msg.includes('twitter') || msg.includes('instagram') || msg.includes('credential')) {
          setError('Posting failed. Check backend Twitter/Instagram credentials.');
        } else {
          setError(err.message || 'Failed to post');
        }
      } finally {
        setLoading(false);
      }
    };

    const chars = text.length;
    const xWarn = chars > 280 && toX;

    return (
      <div className="p-3">
        <h4 className="mb-3">Social Posting</h4>
        {error && <div className="alert alert-danger">{error}</div>}
        {result && (
          <div className="alert alert-success">
            <div className="mb-1"><strong>Posted:</strong></div>
            <div className="small">X: {result?.x?.success ? `ok (id: ${result?.x?.id || 'n/a'})` : `fail (${result?.x?.error || 'n/a'})`}</div>
            <div className="small">Instagram: {result?.instagram?.success ? `ok (id: ${result?.instagram?.id || 'n/a'})` : `fail (${result?.instagram?.error || 'n/a'})`}</div>
          </div>
        )}
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Post Text</label>
            <textarea className="form-control" rows={4} value={text} onChange={(e) => setText(e.target.value)} placeholder="What's happening?" />
            <div className="form-text">Chars: {chars}{xWarn ? ' (X may truncate)' : ''}</div>
          </div>
          <div className="mb-3">
            <label className="form-label">Image URL (optional, required for Instagram)</label>
            <div className="d-flex gap-2 align-items-center">
              <input className="form-control" value={imageUrl} onChange={(e) => setImageUrl(e.target.value)} placeholder="https://..." />
              <button type="button" className="btn btn-outline-secondary" onClick={() => setShowPreview(p => !p)} disabled={!imageUrl.trim()}>{showPreview ? 'Hide' : 'Preview'}</button>
            </div>
            {validImage === false && <div className="form-text text-danger">Invalid image URL</div>}
            {showPreview && imageUrl && validImage !== false && (
              <div className="mt-2">
                <img src={imageUrl} alt="preview" style={{ maxWidth: '100%', maxHeight: 240, borderRadius: 6 }} onError={() => setValidImage(false)} />
              </div>
            )}
          </div>
          <div className="mb-3 d-flex gap-3 align-items-center">
            <div className="form-check">
              <input className="form-check-input" type="checkbox" id="post-x" checked={toX} onChange={(e) => setToX(e.target.checked)} />
              <label className="form-check-label" htmlFor="post-x">Post to X (Twitter)</label>
            </div>
            <div className="form-check">
              <input className="form-check-input" type="checkbox" id="post-ig" checked={toIG} onChange={(e) => setToIG(e.target.checked)} />
              <label className="form-check-label" htmlFor="post-ig">Post to Instagram</label>
            </div>
          </div>
          <button className="btn btn-primary" type="submit" disabled={loading}>
            {loading ? <span className="spinner-border spinner-border-sm me-2" role="status" /> : <Send size={16} className="me-2" />}Post
          </button>
        </form>
      </div>
    );
  };

  const UsersSection: React.FC = () => {
    const [loading, setLoading] = React.useState(false);
    const [error, setError] = React.useState<string | null>(null);
    const [stats, setStats] = React.useState<any>(null);
    const [users, setUsers] = React.useState<any[]>([]);
    const [events, setEvents] = React.useState<any[]>([]);
    const [search, setSearch] = React.useState('');
    const [country, setCountry] = React.useState('all');
    const [registeredOnly, setRegisteredOnly] = React.useState(false);
    const [minLogins, setMinLogins] = React.useState<string>('');
    const [minVisits, setMinVisits] = React.useState<string>('');
    const [dateFrom, setDateFrom] = React.useState<string>('');
    const [dateTo, setDateTo] = React.useState<string>('');
    const [sortKey, setSortKey] = React.useState<string>('lastSeen');
    const [sortDir, setSortDir] = React.useState<'asc' | 'desc'>('desc');
    const [page, setPage] = React.useState(1);
    const [pageSize, setPageSize] = React.useState(10);

    const [eventType, setEventType] = React.useState('all');
    const [eventSearch, setEventSearch] = React.useState('');
    const [eventPage, setEventPage] = React.useState(1);
    const [eventPageSize, setEventPageSize] = React.useState(10);

    type StatsRes = { success: boolean; data: any; message?: string };
    type UsersRes = { success: boolean; data: any[]; message?: string };
    type EventsRes = { success: boolean; data: Array<{ _id: string; type: string; email?: string; ip?: string; createdAt: string }>; message?: string };

    const fetchAll = async () => {
      try {
        setLoading(true);
        setError(null);
        const [s, u, e]: [StatsRes, UsersRes, EventsRes] = await Promise.all([
          fetchJson(`/admin/user-stats`),
          fetchJson(`/admin/users`),
          fetchJson(`/admin/user-events?limit=50`),
        ]);
        if (!s.success) throw new Error(s.message || 'Stats failed');
        if (!u.success) throw new Error(u.message || 'Users failed');
        if (!e.success) throw new Error(e.message || 'Events failed');
        setStats(s.data);
        setUsers(u.data);
        setEvents(e.data);
      } catch (err: any) {
        setError(err.message || 'Failed to load user analytics');
      } finally {
        setLoading(false);
      }
    };

    React.useEffect(() => {
      fetchAll();
    }, []);

    // Derived country options
    const countryOptions = React.useMemo(() => {
      const set = new Set<string>();
      users.forEach(u => { if (u.country) set.add(String(u.country)); });
      return Array.from(set).sort((a, b) => a.localeCompare(b));
    }, [users]);

    // Filtering and sorting
    const filteredUsers = React.useMemo(() => {
      let list = users.slice();
      const s = search.trim().toLowerCase();
      if (s) {
        list = list.filter(u => (u.email || '').toLowerCase().includes(s) || (u.name || '').toLowerCase().includes(s));
      }
      if (country !== 'all') {
        list = list.filter(u => String(u.country || '') === country);
      }
      if (registeredOnly) {
        list = list.filter(u => Number(u.registerCount || 0) > 0);
      }
      const minL = Number(minLogins);
      if (!Number.isNaN(minL) && minLogins !== '') list = list.filter(u => Number(u.loginCount || 0) >= minL);
      const minV = Number(minVisits);
      if (!Number.isNaN(minV) && minVisits !== '') list = list.filter(u => Number(u.visitCount || 0) >= minV);
      if (dateFrom) {
        const fromTs = new Date(dateFrom).getTime();
        list = list.filter(u => new Date(u.lastSeen).getTime() >= fromTs);
      }
      if (dateTo) {
        const toTs = new Date(dateTo).getTime();
        list = list.filter(u => new Date(u.lastSeen).getTime() <= toTs + 24*60*60*1000 - 1);
      }

      list.sort((a, b) => {
        const dir = sortDir === 'asc' ? 1 : -1;
        switch (sortKey) {
          case 'email': return String(a.email || '').localeCompare(String(b.email || '')) * dir;
          case 'name': return String(a.name || '').localeCompare(String(b.name || '')) * dir;
          case 'country': return String(a.country || '').localeCompare(String(b.country || '')) * dir;
          case 'loginCount': return (Number(a.loginCount || 0) - Number(b.loginCount || 0)) * dir;
          case 'registerCount': return (Number(a.registerCount || 0) - Number(b.registerCount || 0)) * dir;
          case 'visitCount': return (Number(a.visitCount || 0) - Number(b.visitCount || 0)) * dir;
          case 'lastSeen':
          default:
            return (new Date(a.lastSeen).getTime() - new Date(b.lastSeen).getTime()) * dir;
        }
      });
      return list;
    }, [users, search, country, registeredOnly, minLogins, minVisits, dateFrom, dateTo, sortKey, sortDir]);

    const totalPages = Math.max(1, Math.ceil(filteredUsers.length / pageSize));
    const currentPage = Math.min(page, totalPages);
    const pagedUsers = React.useMemo(() => {
      const start = (currentPage - 1) * pageSize;
      return filteredUsers.slice(start, start + pageSize);
    }, [filteredUsers, currentPage, pageSize]);

    const resetFilters = () => {
      setSearch('');
      setCountry('all');
      setRegisteredOnly(false);
      setMinLogins('');
      setMinVisits('');
      setDateFrom('');
      setDateTo('');
      setSortKey('lastSeen');
      setSortDir('desc');
      setPage(1);
    };

    const toggleSort = (key: string) => {
      if (sortKey === key) {
        setSortDir(sortDir === 'asc' ? 'desc' : 'asc');
      } else {
        setSortKey(key);
        setSortDir('asc');
      }
    };

    const exportCsv = () => {
      const headers = ['Email','Name','Country','Last Seen','Logins','Registered','Visits'];
      const rows = filteredUsers.map(u => [
        u.email || '-',
        u.name || '-',
        u.country || '-',
        new Date(u.lastSeen).toISOString(),
        String(u.loginCount ?? 0),
        String(u.registerCount ?? 0),
        String(u.visitCount ?? 0)
      ]);
      const csv = [headers, ...rows].map(r => r.map(v => `"${String(v).replace(/"/g, '""')}"`).join(',')).join('\n');
      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `users_${Date.now()}.csv`;
      a.click();
      URL.revokeObjectURL(url);
    };

    const filteredEvents = React.useMemo(() => {
      const s = eventSearch.trim().toLowerCase();
      return events.filter(ev => (
        (eventType === 'all' || ev.type === eventType) &&
        (!s || (String(ev.email || '').toLowerCase().includes(s) || String(ev.type || '').toLowerCase().includes(s)))
      ));
    }, [events, eventType, eventSearch]);

    const totalEventPages = Math.max(1, Math.ceil(filteredEvents.length / eventPageSize));
    const currentEventPage = Math.min(eventPage, totalEventPages);
    const pagedEvents = React.useMemo(() => {
      const start = (currentEventPage - 1) * eventPageSize;
      return filteredEvents.slice(start, start + eventPageSize);
    }, [filteredEvents, currentEventPage, eventPageSize]);

    return (
      <div className="p-3">
        <h4 className="mb-3">User Analytics</h4>
        {error && <div className="alert alert-danger">{error}</div>}
        {/* Filters */}
        <div className="card mb-3">
          <div className="card-body">
            <div className="row g-3 align-items-end">
              <div className="col-md-3">
                <label className="form-label">Search</label>
                <Form.Control placeholder="email or name" value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }} />
              </div>
              <div className="col-md-2">
                <label className="form-label">Country</label>
                <Form.Select value={country} onChange={(e) => { setCountry(e.target.value); setPage(1); }}>
                  <option value="all">All</option>
                  {countryOptions.map(c => (<option key={c} value={c}>{c}</option>))}
                </Form.Select>
              </div>
              <div className="col-md-2">
                <label className="form-label">Min Logins</label>
                <Form.Control type="number" min={0} value={minLogins} onChange={(e) => { setMinLogins(e.target.value); setPage(1); }} />
              </div>
              <div className="col-md-2">
                <label className="form-label">Min Visits</label>
                <Form.Control type="number" min={0} value={minVisits} onChange={(e) => { setMinVisits(e.target.value); setPage(1); }} />
              </div>
              <div className="col-md-3">
                <div className="form-check mt-4">
                  <input className="form-check-input" type="checkbox" id="registered-only" checked={registeredOnly} onChange={(e) => { setRegisteredOnly(e.target.checked); setPage(1); }} />
                  <label className="form-check-label" htmlFor="registered-only">Registered users only</label>
                </div>
              </div>
              <div className="col-md-2">
                <label className="form-label">From</label>
                <Form.Control type="date" value={dateFrom} onChange={(e) => { setDateFrom(e.target.value); setPage(1); }} />
              </div>
              <div className="col-md-2">
                <label className="form-label">To</label>
                <Form.Control type="date" value={dateTo} onChange={(e) => { setDateTo(e.target.value); setPage(1); }} />
              </div>
              <div className="col-md-2">
                <label className="form-label">Page Size</label>
                <Form.Select value={pageSize} onChange={(e) => { setPageSize(Number(e.target.value)); setPage(1); }}>
                  {[10, 25, 50, 100].map(n => (<option key={n} value={n}>{n}</option>))}
                </Form.Select>
              </div>
              <div className="col-md-6 text-end">
                <Button variant="outline-secondary" className="me-2" onClick={resetFilters}>Clear</Button>
                <Button variant="outline-primary" className="me-2" onClick={fetchAll} disabled={loading}>{loading ? 'Refreshing…' : 'Refresh'}</Button>
                <Button variant="outline-success" onClick={exportCsv}>Export CSV</Button>
              </div>
            </div>
          </div>
        </div>
        <div className="row g-3 mb-3">
          <div className="col-md-3"><div className="card"><div className="card-body"><div className="text-muted">Total Visits</div><div className="h4 mb-0">{stats?.totalVisits ?? '-'}</div></div></div></div>
          <div className="col-md-3"><div className="card"><div className="card-body"><div className="text-muted">Visits (24h)</div><div className="h4 mb-0">{stats?.visits24h ?? '-'}</div></div></div></div>
          <div className="col-md-3"><div className="card"><div className="card-body"><div className="text-muted">Logins</div><div className="h4 mb-0">{stats?.totalLogins ?? '-'}</div></div></div></div>
          <div className="col-md-3"><div className="card"><div className="card-body"><div className="text-muted">Registered</div><div className="h4 mb-0">{stats?.totalRegistered ?? '-'}</div></div></div></div>
        </div>
        <div className="row g-3">
          <div className="col-lg-7">
            <div className="card h-100">
              <div className="card-header d-flex justify-content-between align-items-center"><strong>Users</strong><div className="small text-muted">{filteredUsers.length} results</div></div>
              <div className="card-body p-0">
                <div className="table-responsive">
                  <table className="table mb-0">
                    <thead>
                      <tr>
                        <th role="button" onClick={() => toggleSort('email')}>Email {sortKey==='email' ? (sortDir==='asc'?'▲':'▼') : ''}</th>
                        <th role="button" onClick={() => toggleSort('name')}>Name {sortKey==='name' ? (sortDir==='asc'?'▲':'▼') : ''}</th>
                        <th role="button" onClick={() => toggleSort('country')}>Country {sortKey==='country' ? (sortDir==='asc'?'▲':'▼') : ''}</th>
                        <th role="button" onClick={() => toggleSort('lastSeen')}>Last Seen {sortKey==='lastSeen' ? (sortDir==='asc'?'▲':'▼') : ''}</th>
                        <th role="button" onClick={() => toggleSort('loginCount')}>Logins {sortKey==='loginCount' ? (sortDir==='asc'?'▲':'▼') : ''}</th>
                        <th role="button" onClick={() => toggleSort('registerCount')}>Registered {sortKey==='registerCount' ? (sortDir==='asc'?'▲':'▼') : ''}</th>
                        <th role="button" onClick={() => toggleSort('visitCount')}>Visits {sortKey==='visitCount' ? (sortDir==='asc'?'▲':'▼') : ''}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {pagedUsers.map(u => (
                        <tr key={`${u.uid || ''}-${u.email || ''}`}>
                          <td>{u.email || '-'}</td>
                          <td>{u.name || '-'}</td>
                          <td>{u.country || '-'}</td>
                          <td>{new Date(u.lastSeen).toLocaleString()}</td>
                          <td>{u.loginCount}</td>
                          <td>{u.registerCount}</td>
                          <td>{u.visitCount}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div className="d-flex justify-content-between align-items-center p-2">
                  <div className="text-muted small">Page {currentPage} of {totalPages}</div>
                  <Pagination className="mb-0">
                    <Pagination.First onClick={() => setPage(1)} disabled={currentPage===1} />
                    <Pagination.Prev onClick={() => setPage(Math.max(1, currentPage-1))} disabled={currentPage===1} />
                    <Pagination.Item active>{currentPage}</Pagination.Item>
                    <Pagination.Next onClick={() => setPage(Math.min(totalPages, currentPage+1))} disabled={currentPage===totalPages} />
                    <Pagination.Last onClick={() => setPage(totalPages)} disabled={currentPage===totalPages} />
                  </Pagination>
                </div>
              </div>
            </div>
          </div>
          <div className="col-lg-5">
            <div className="card h-100">
              <div className="card-header">
                <div className="d-flex justify-content-between align-items-center">
                  <strong>Recent Events</strong>
                  <div className="d-flex gap-2">
                    <Form.Select size="sm" value={eventType} onChange={(e) => setEventType(e.target.value)}>
                      <option value="all">All</option>
                      <option value="user_registered">user_registered</option>
                      <option value="user_login">user_login</option>
                      <option value="visit">visit</option>
                    </Form.Select>
                    <Form.Control size="sm" placeholder="Search" value={eventSearch} onChange={(e) => { setEventSearch(e.target.value); setEventPage(1); }} />
                    <Form.Select size="sm" value={eventPageSize} onChange={(e) => { setEventPageSize(Number(e.target.value)); setEventPage(1); }}>
                      {[10, 25, 50].map(n => (<option key={n} value={n}>{n}/page</option>))}
                    </Form.Select>
                  </div>
                </div>
              </div>
              <div className="card-body p-0">
                <div className="list-group list-group-flush">
                  {pagedEvents.map(ev => (
                    <div key={ev._id} className="list-group-item">
                      <div className="d-flex justify-content-between">
                        <div><strong>{ev.type}</strong> {ev.email || ''}</div>
                        <div className="text-muted" style={{ fontSize: 12 }}>{new Date(ev.createdAt).toLocaleString()}</div>
                      </div>
                      <div className="text-muted" style={{ fontSize: 12 }}>{ev.path || ''}{ev.ip ? ` · IP: ${ev.ip}` : ''}</div>
                    </div>
                  ))}
                </div>
                <div className="d-flex justify-content-between align-items-center p-2">
                  <div className="text-muted small">Page {currentEventPage} of {totalEventPages}</div>
                  <Pagination className="mb-0">
                    <Pagination.First onClick={() => setEventPage(1)} disabled={currentEventPage===1} />
                    <Pagination.Prev onClick={() => setEventPage(Math.max(1, currentEventPage-1))} disabled={currentEventPage===1} />
                    <Pagination.Item active>{currentEventPage}</Pagination.Item>
                    <Pagination.Next onClick={() => setEventPage(Math.min(totalEventPages, currentEventPage+1))} disabled={currentEventPage===totalEventPages} />
                    <Pagination.Last onClick={() => setEventPage(totalEventPages)} disabled={currentEventPage===totalEventPages} />
                  </Pagination>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };
  const AiBloggerSection: React.FC = () => {
    const [status, setStatus] = React.useState<any>(null);
    const [loadingStatus, setLoadingStatus] = React.useState(false);
    const [publishing, setPublishing] = React.useState(false);
    const [forceOverwriteDesk, setForceOverwriteDesk] = React.useState(false);
    const [result, setResult] = React.useState<any>(null);
    const [error, setError] = React.useState<string | null>(null);

    const fetchStatus = async () => {
      setLoadingStatus(true);
      try {
        const data = await fetchJson('/api/digest/status');
        setStatus(data);
      } catch (e: any) {
        setError(e.message || 'Failed to fetch status');
      } finally {
        setLoadingStatus(false);
      }
    };

    const publishNow = async () => {
      setError(null);
      setResult(null);
      setPublishing(true);
      try {
        const res = await fetch(
          `${(API_BASE_URL || '').replace(/\/$/, '')}/api/digest/admin/publish-ai-desk-now`,
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'x-admin-secret': getDigestAdminSecret(),
            },
            body: JSON.stringify({ force: forceOverwriteDesk }),
          }
        );
        const data = await res.json();
        if (!res.ok) throw new Error(data?.error || `HTTP ${res.status}`);
        setResult(data);
        await fetchStatus();
      } catch (e: any) {
        setError(e.message || 'Failed to publish');
      } finally {
        setPublishing(false);
      }
    };

    React.useEffect(() => { fetchStatus(); }, []);

    const lastRun = status?.lastRun;

    return (
      <div className="p-3">
        <div className="d-flex align-items-center justify-content-between mb-3">
          <h4 className="mb-0">AI Blogger</h4>
          <Button variant="outline-secondary" size="sm" onClick={fetchStatus} disabled={loadingStatus}>
            {loadingStatus ? <span className="spinner-border spinner-border-sm" /> : 'Refresh'}
          </Button>
        </div>

        {/* Schedule info */}
        <div className="card mb-3">
          <div className="card-body">
            <div className="row g-3">
              <div className="col-sm-4">
                <div className="text-muted small">Daily Schedule</div>
                <div className="fw-semibold">{status?.scheduled || '0 12 * * *'} ({status?.timezone || 'Asia/Kolkata'})</div>
              </div>
              <div className="col-sm-4">
                <div className="text-muted small">Last AI Desk Post</div>
                <div className="fw-semibold">
                  {lastRun?.aiDeskBlogPostId
                    ? <span className="text-success">Published ✓ ({lastRun.aiDeskBlogPostId.slice(-6)})</span>
                    : lastRun
                      ? <span className="text-danger">Not published last run</span>
                      : <span className="text-muted">No run recorded</span>}
                </div>
              </div>
              <div className="col-sm-4">
                <div className="text-muted small">Last Run At</div>
                <div className="fw-semibold">
                  {lastRun?.startedAt ? new Date(lastRun.startedAt).toLocaleString() : '—'}
                </div>
              </div>
            </div>
          </div>
        </div>

        {error && <div className="alert alert-danger">{error}</div>}

        {result && (
          <div className="alert alert-success">
            <strong>
              {result.skipped
                ? result.aiDeskBlogPostId
                  ? `Existing post (no changes): ${result.slug || 'desk-ai-…'} — enable “Force overwrite” to regenerate.`
                  : `Nothing new written for ${result.slug || 'desk-ai-…'}. Check HF token / server logs, or use “Force overwrite” if the slug already exists.`
                : 'AI desk post published!'}
            </strong>
            {result.slug && <div className="small mt-1">Slug: <code>{result.slug}</code> (RSS desk — not the same as Trending Desk <code>trending-desk-YYYY-MM-DD</code>)</div>}
            {result.aiDeskBlogPostId && <div className="small mt-1">Post ID: {result.aiDeskBlogPostId}</div>}
            {result.stories?.length > 0 && (
              <ul className="mb-0 mt-2">
                {result.stories.map((s: any, i: number) => (
                  <li key={i} className="small">{s.title}</li>
                ))}
              </ul>
            )}
          </div>
        )}

        <Form.Check
          type="checkbox"
          id="force-desk-ai"
          className="mb-2"
          label="Force overwrite today’s desk-ai post (deletes existing slug for today, then regenerates)"
          checked={forceOverwriteDesk}
          onChange={(e) => setForceOverwriteDesk(e.target.checked)}
        />
        <Button variant="primary" onClick={publishNow} disabled={publishing}>
          {publishing
            ? <><span className="spinner-border spinner-border-sm me-2" />Generating AI post…</>
            : <><Bot size={16} className="me-2" />Publish AI Post Now</>}
        </Button>
        <div className="text-muted small mt-2">
          Creates <code>desk-ai-YYYY-MM-DD</code> from RSS + HF — not <code>trending-desk-*</code> (use Trending Desk below).
          Uses the same secret as Custom Digest: session key <code>{DIGEST_ADMIN_SECRET_KEY}</code>, or{' '}
          <code>REACT_APP_ADMIN_SECRET</code> at build time, or default from <code>adminDefaults</code> — must match backend{' '}
          <code>ADMIN_SECRET</code>.
        </div>

        {lastRun && (
          <div className="card mt-4">
            <div className="card-header small fw-semibold">Last run details</div>
            <div className="card-body p-0">
              <pre className="p-3 mb-0 small" style={{ overflowX: 'auto', background: '#f8f9fa', maxHeight: 280 }}>
                {JSON.stringify(lastRun, null, 2)}
              </pre>
            </div>
          </div>
        )}
      </div>
    );
  };

  const TrendingDeskSection: React.FC = () => {
    const [tdStatus, setTdStatus] = React.useState<any>(null);
    const [tdDate, setTdDate] = React.useState(() => new Date().toISOString().slice(0, 10));
    const [tdForce, setTdForce] = React.useState(false);
    const [tdLoading, setTdLoading] = React.useState(false);
    const [tdRes, setTdRes] = React.useState<any>(null);
    const [tdErr, setTdErr] = React.useState<string | null>(null);

    const refreshTd = async () => {
      try {
        const d = await fetchJson('/api/trending-desk/status');
        setTdStatus(d);
      } catch (e: any) {
        setTdErr(e.message || 'status failed');
      }
    };

    React.useEffect(() => {
      refreshTd();
    }, []);

    const runTd = async () => {
      setTdErr(null);
      setTdRes(null);
      setTdLoading(true);
      try {
        const res = await fetch(
          `${(API_BASE_URL || '').replace(/\/$/, '')}/api/trending-desk/run-now`,
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'x-admin-secret': getDigestAdminSecret(),
            },
            body: JSON.stringify({ date: tdDate, force: tdForce }),
          }
        );
        const data = await res.json();
        if (!res.ok) throw new Error(data?.error || `HTTP ${res.status}`);
        if (data.success === false && !data.skipped) {
          throw new Error(data.error || 'Trending desk run failed');
        }
        setTdRes(data);
      } catch (e: any) {
        setTdErr(e.message || 'failed');
      } finally {
        setTdLoading(false);
      }
    };

    return (
      <div className="p-3 border-top mt-4">
        <h4 className="mb-3">Trending Desk</h4>
        <p className="text-muted small mb-2">
          Publishes <code>trending-desk-YYYY-MM-DD</code> about a CoinGecko trending coin (AI column). Google Trends only enriches when the search names that coin. Skips if CoinGecko trending is empty. Example:{' '}
          <a href="https://www.coinsclarity.com/blog/trending-desk-2026-05-09" target="_blank" rel="noopener noreferrer">
            trending-desk-2026-05-09
          </a>
        </p>
        {tdStatus && (
          <div className="small text-muted mb-2">
            Cron: <code>{tdStatus.scheduled}</code> ({tdStatus.timezone}) — HF: {tdStatus.enabled ? 'on' : 'off'}
          </div>
        )}
        {tdErr && <div className="alert alert-danger py-2">{tdErr}</div>}
        {tdRes && (
          <div className={`alert ${tdRes.skipped ? 'alert-warning' : 'alert-success'} py-2`}>
            <strong>{tdRes.skipped ? 'Skipped (slug already exists for that date)' : 'Done'}</strong>
            {tdRes.slug && (
              <div className="small mt-1">
                Slug: <code>{tdRes.slug}</code>
              </div>
            )}
            {tdRes.postId && <div className="small">postId: {tdRes.postId}</div>}
            {tdRes.error && <div className="small text-danger">{tdRes.error}</div>}
          </div>
        )}
        <Form.Group className="mb-2">
          <Form.Label className="small">Article date (UTC day in slug)</Form.Label>
          <Form.Control type="date" value={tdDate} onChange={(e) => setTdDate(e.target.value)} />
        </Form.Group>
        <Form.Check
          type="checkbox"
          className="mb-2"
          checked={tdForce}
          onChange={(e) => setTdForce(e.target.checked)}
          label="Force: delete existing post for that slug, then regenerate"
        />
        <Button variant="dark" size="sm" onClick={runTd} disabled={tdLoading}>
          {tdLoading ? 'Running…' : 'Run Trending Desk'}
        </Button>
        <Button variant="outline-secondary" size="sm" className="ms-2" onClick={refreshTd}>
          Refresh status
        </Button>
      </div>
    );
  };

  const KeywordMinerSection: React.FC = () => {
    const [status, setStatus] = React.useState<any>(null);
    const [rows, setRows] = React.useState<any[]>([]);
    const [playbook, setPlaybook] = React.useState<any>(null);
    const [loading, setLoading] = React.useState(false);
    const [mining, setMining] = React.useState(false);
    const [msg, setMsg] = React.useState<string | null>(null);
    const [err, setErr] = React.useState<string | null>(null);
    const headers = {
      'Content-Type': 'application/json',
      'x-admin-secret': getDigestAdminSecret(),
    };

    const minerFetch = async (path: string, init?: RequestInit) => {
      let lastErr: any;
      for (const b of getAdminApiBases()) {
        try {
          const res = await fetch(`${b.replace(/\/$/, '')}${path}`, init);
          const data = await res.json().catch(() => ({}));
          if (!res.ok && res.status === 404) {
            lastErr = new Error(`404 on ${b}`);
            continue;
          }
          return { res, data, base: b };
        } catch (e) {
          lastErr = e;
        }
      }
      throw lastErr || new Error('Failed to fetch');
    };

    const refresh = async () => {
      setLoading(true);
      setErr(null);
      try {
        const st = await minerFetch('/api/keyword-miner/status');
        if (st.data?.success) setStatus(st.data);
        const q = await minerFetch('/api/keyword-miner/queue?status=open&limit=40', { headers });
        if (q.data?.success) setRows(Array.isArray(q.data.data) ? q.data.data : []);
        else if (q.data?.error) setErr(q.data.error);
        const pb = await minerFetch('/api/keyword-miner/playbook', { headers });
        if (pb.data?.success) setPlaybook(pb.data);
      } catch (e: any) {
        setErr(e.message || 'Failed to load keyword miner');
      } finally {
        setLoading(false);
      }
    };

    React.useEffect(() => {
      refresh();
    }, []);

    const mineNow = async () => {
      setMining(true);
      setMsg(null);
      setErr(null);
      try {
        const { res, data } = await minerFetch('/api/keyword-miner/mine-now', {
          method: 'POST',
          headers,
          body: JSON.stringify({ includeSeed: true }),
        });
        if (!res.ok || !data?.success) throw new Error(data?.error || `HTTP ${res.status}`);
        setMsg(
          `Mined GSC rows=${data.gscRows || 0} upserted=${data.upserted || 0} seeded=${data.seeded || 0} open=${data.openQueue || 0}` +
            (data.gscOk ? '' : ` (GSC: ${data.gscError || 'offline — seeds only'})`)
        );
        await refresh();
      } catch (e: any) {
        setErr(e.message || 'Mine failed');
      } finally {
        setMining(false);
      }
    };

    const act = async (id: string, kind: 'approve' | 'reject' | 'junk') => {
      setErr(null);
      try {
        const { res, data } = await minerFetch(`/api/keyword-miner/${kind}/${id}`, {
          method: 'POST',
          headers,
          body: JSON.stringify({}),
        });
        if (!res.ok || data?.success === false) throw new Error(data?.error || `HTTP ${res.status}`);
        setMsg(
          kind === 'approve'
            ? `Live: ${data.publishedPath || data.url || id}`
            : `${kind} ok`
        );
        await refresh();
      } catch (e: any) {
        setErr(e.message || `${kind} failed`);
      }
    };

    return (
      <div className="p-3 mt-4 border-top">
        <div className="d-flex align-items-center justify-content-between mb-3 flex-wrap gap-2">
          <div>
            <h4 className="mb-0">GSC AI playbook</h4>
            <div className="text-muted small">
              Live Search Console queries → tool pages (gas, honeypot, unlocks, P2P, tax). Mine now, then do this week&apos;s 7 plays.
            </div>
          </div>
          <div className="d-flex gap-2">
            <Button variant="outline-secondary" size="sm" onClick={refresh} disabled={loading}>
              {loading ? '…' : 'Refresh'}
            </Button>
            <Button variant="dark" size="sm" onClick={mineNow} disabled={mining}>
              {mining ? 'Mining…' : 'Mine now'}
            </Button>
          </div>
        </div>

        <div className="card mb-3">
          <div className="card-body py-2">
            <div className="row g-2 small">
              <div className="col-auto">Cron: <strong>{status?.scheduled || '30 7 * * *'}</strong> ({status?.timezone || 'Asia/Kolkata'})</div>
              <div className="col-auto">Open: <strong>{status?.counts?.open ?? '—'}</strong></div>
              <div className="col-auto">Live: <strong>{status?.counts?.live ?? '—'}</strong></div>
              <div className="col-auto">Junk: <strong>{status?.counts?.junk ?? '—'}</strong></div>
            </div>
          </div>
        </div>

        {msg && <div className="alert alert-success py-2 small">{msg}</div>}
        {err && <div className="alert alert-danger py-2 small">{err}</div>}

        {playbook?.thisWeek?.length > 0 && (
          <div className="card mb-3">
            <div className="card-body py-3">
              <div className="fw-semibold mb-2">This week (from GSC)</div>
              <ol className="small mb-3 ps-3">
                {playbook.thisWeek.map((p: any) => (
                  <li key={p.query} className="mb-2">
                    <strong>{p.query}</strong>
                    {' · '}
                    pos {p.position ? Number(p.position).toFixed(1) : '—'} · {p.impressions || 0} imp
                    <div className="text-muted">{p.do}</div>
                  </li>
                ))}
              </ol>
              {playbook.inspectUrls?.length > 0 && (
                <div className="small mb-2">
                  Inspect in GSC:{' '}
                  {playbook.inspectUrls.map((u: string) => (
                    <code key={u} className="me-2">
                      {u}
                    </code>
                  ))}
                </div>
              )}
              {Array.isArray(playbook.googleConsoleAi) && (
                <ul className="small text-muted mb-0 ps-3">
                  {playbook.googleConsoleAi.map((t: string) => (
                    <li key={t.slice(0, 48)}>{t}</li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        )}

        <div className="table-responsive">
          <table className="table table-sm align-middle">
            <thead>
              <tr>
                <th>Query</th>
                <th>Bucket</th>
                <th>Action</th>
                <th>Path</th>
                <th>Imp</th>
                <th>Pos</th>
                <th>Score</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {rows.length === 0 ? (
                <tr>
                  <td colSpan={8} className="text-muted">
                    Queue empty — hit Mine now (needs GSC SA on EC2 + seeds).
                  </td>
                </tr>
              ) : (
                rows.map((r) => (
                  <tr key={r._id}>
                    <td style={{ maxWidth: 220 }}>
                      <div className="fw-semibold text-truncate" title={r.query}>{r.query}</div>
                      <div className="text-muted" style={{ fontSize: 11 }}>{r.source}</div>
                    </td>
                    <td><Badge bg={r.bucket === 'ctr_leak' ? 'danger' : r.bucket === 'strike_zone' ? 'info' : 'secondary'}>{r.bucket || '—'}</Badge></td>
                    <td><Badge bg={r.action === 'create_blog' ? 'warning' : 'secondary'}>{r.action}</Badge></td>
                    <td className="small text-truncate" style={{ maxWidth: 160 }}>{r.suggestedPath || '—'}</td>
                    <td>{r.impressions ?? 0}</td>
                    <td>{r.position ? Number(r.position).toFixed(1) : '—'}</td>
                    <td>{r.score ?? 0}</td>
                    <td className="text-nowrap">
                      <Button size="sm" variant="success" className="me-1" onClick={() => act(r._id, 'approve')}>Approve</Button>
                      <Button size="sm" variant="outline-secondary" className="me-1" onClick={() => act(r._id, 'reject')}>Reject</Button>
                      <Button size="sm" variant="outline-danger" onClick={() => act(r._id, 'junk')}>Junk</Button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    );
  };

  const renderContent = () => {
    switch (activeSection) {
      case 'gsc':
        return <KeywordMinerSection />;
      case 'ai-blogger':
        return (
          <>
            <AiBloggerSection />
            <TrendingDeskSection />
            <div className="mt-4">
              <LiveDeskAdmin />
            </div>
          </>
        );
      case 'social':
        return <SocialSection />;
      case 'users':
        return <UsersSection />;
      case 'newsletter':
        return (
          <>
            <CustomDigestAdmin fetchJson={fetchJson} />
            <NewsletterAdmin />
          </>
        );
      case 'blog':
        return (
          <>
            <Button 
              variant="dark"
              onClick={handleCreateNewPost} 
              style={{ position: 'absolute', top: '10px', right: '10px', color: 'white' }}
            >
              Create New Post
            </Button>

            <Row xs={1} md={2} lg={3} className="g-4">
              {posts.map((post, index) => (
                <Col key={post._id || index}>
                  <Card style={{ height: '100%' }}>
                    <Card.Body>
                      <BlogPost 
                        post={post} 
                        isAdmin={true}
                        onEdit={async (post: BlogPostType) => {
                          handleEdit(post);
                          return { success: true, message: 'Edit mode activated' };
                        }}
                        onDelete={async (id: string) => {
                          if (post._id) {
                            console.log('Attempting to delete post with ID:', post._id);
                            try {
                              const result = await deletePost(post._id);
                              return result;
                            } catch (error) {
                              return { success: false, message: 'Failed to delete post' };
                            }
                          } else {
                            console.error('Post ID is undefined for post:', post);
                            return { success: false, message: 'Post ID not found' };
                          }
                        }}
                      />
                    </Card.Body>
                  </Card>
                </Col>
              ))}
            </Row>

            <Modal show={showModal} onHide={handleCancel} size="lg">
              <Modal.Header closeButton>
                <Modal.Title>{editingPost ? 'Edit Post' : 'Create New Post'}</Modal.Title>
              </Modal.Header>
              <Modal.Body>
                {/* Assuming you have a BlogForm component for creating/editing posts */}
                <BlogForm 
                  post={editingPost || undefined} 
                  onSubmit={handleSubmit} 
                  onCancel={handleCancel}
                />
              </Modal.Body>
            </Modal>
          </>
        );
      default:
        return (
          <>
            <Row className="mb-4">
              <Col md={3}>
                <Card className="shadow-sm">
                  <Card.Body>
                    <h5 className="mb-2">Total Users</h5>
                    <h2>1,234</h2>
                    <ProgressBar now={70} label={`${70}%`} className="mt-2" />
                  </Card.Body>
                </Card>
              </Col>
              <Col md={3}>
                <Card className="shadow-sm">
                  <Card.Body>
                    <h5 className="mb-2">Total Posts</h5>
                    <h2>567</h2>
                    <ProgressBar now={50} label={`${50}%`} className="mt-2" />
                  </Card.Body>
                </Card>
              </Col>
              <Col md={3}>
                <Card className="shadow-sm">
                  <Card.Body>
                    <h5 className="mb-2">Comments</h5>
                    <h2>2,345</h2>
                    <ProgressBar now={80} label={`${80}%`} className="mt-2" />
                  </Card.Body>
                </Card>
              </Col>
              <Col md={3}>
                <Card className="shadow-sm">
                  <Card.Body>
                    <h5 className="mb-2">Page Views</h5>
                    <h2>10,234</h2>
                    <ProgressBar now={60} label={`${60}%`} className="mt-2" />
                  </Card.Body>
                </Card>
              </Col>
            </Row>

            <Row>
              <Col md={8}>
                <Card className="shadow-sm mb-4">
                  <Card.Body>
                    <h5 className="mb-3">Recent Activity</h5>
                    <ListGroup>
                      <ListGroup.Item className="d-flex justify-content-between align-items-center">
                        New user registered
                        <Badge bg="primary" pill>
                          Just now
                        </Badge>
                      </ListGroup.Item>
                      <ListGroup.Item className="d-flex justify-content-between align-items-center">
                        New post published
                        <Badge bg="primary" pill>
                          2 hours ago
                        </Badge>
                      </ListGroup.Item>
                      <ListGroup.Item className="d-flex justify-content-between align-items-center">
                        Comment approved
                        <Badge bg="primary" pill>
                          3 hours ago
                        </Badge>
                      </ListGroup.Item>
                      <ListGroup.Item className="d-flex justify-content-between align-items-center">
                        New page created
                        <Badge bg="primary" pill>
                          5 hours ago
                        </Badge>
                      </ListGroup.Item>
                    </ListGroup>
                  </Card.Body>
                </Card>
              </Col>
              <Col md={4}>
                <Card className="shadow-sm mb-4">
                  <Card.Body>
                    <h5 className="mb-3">Quick Post</h5>
                    <Form>
                      <Form.Group className="mb-3" controlId="formBasicEmail">
                        <Form.Control type="text" placeholder="Post Title" />
                      </Form.Group>
                      <Form.Group className="mb-3" controlId="formBasicPassword">
                        <Form.Control as="textarea" rows={3} placeholder="Post Content" />
                      </Form.Group>
                      <Button variant="primary" type="submit">
                        <Plus size={20} className="me-2" /> Create Post
                      </Button>
                    </Form>
                  </Card.Body>
                </Card>
              </Col>
            </Row>
          </>
        );
    }
  };

  return (
    <div className="d-flex cms-admin">
      <Nav
        className={`flex-column cms-admin__sidebar ${sidebarOpen ? '' : 'cms-admin__sidebar--collapsed'}`}
        role="navigation"
        aria-label="CMS sections"
      >
        <div className="cms-admin__sidebar-brand">
          <span className="cms-admin__brand-mark" aria-hidden="true">
            CC
          </span>
          <span className="cms-admin__brand-full">CoinsClarity</span>
          <small className="cms-admin__brand-sub">CMS</small>
        </div>
        <Nav.Link
          className={`cms-admin__nav-link ${activeSection === 'dashboard' ? 'active' : ''}`}
          onClick={() => setActiveSection('dashboard')}
        >
          <BarChart2 size={20} aria-hidden /> <span className="cms-admin__nav-label">Dashboard</span>
        </Nav.Link>
        <Nav.Link
          className={`cms-admin__nav-link ${activeSection === 'users' ? 'active' : ''}`}
          onClick={() => setActiveSection('users')}
        >
          <Users size={20} aria-hidden /> <span className="cms-admin__nav-label">Users</span>
        </Nav.Link>
        <Nav.Link
          className={`cms-admin__nav-link ${activeSection === 'content' ? 'active' : ''}`}
          onClick={() => setActiveSection('content')}
        >
          <FileText size={20} aria-hidden /> <span className="cms-admin__nav-label">Content</span>
        </Nav.Link>
        <Nav.Link
          className={`cms-admin__nav-link ${activeSection === 'blog' ? 'active' : ''}`}
          onClick={() => setActiveSection('blog')}
        >
          <BookOpen size={20} aria-hidden /> <span className="cms-admin__nav-label">Blog</span>
        </Nav.Link>
        <Nav.Link
          className={`cms-admin__nav-link ${activeSection === 'gsc' ? 'active' : ''}`}
          onClick={() => setActiveSection('gsc')}
        >
          <Search size={20} aria-hidden /> <span className="cms-admin__nav-label">GSC / Mine</span>
        </Nav.Link>
        <Nav.Link
          className={`cms-admin__nav-link ${activeSection === 'ai-blogger' ? 'active' : ''}`}
          onClick={() => setActiveSection('ai-blogger')}
        >
          <Bot size={20} aria-hidden /> <span className="cms-admin__nav-label">AI Blogger</span>
        </Nav.Link>
        <Nav.Link
          className={`cms-admin__nav-link ${activeSection === 'newsletter' ? 'active' : ''}`}
          onClick={() => setActiveSection('newsletter')}
        >
          <Mail size={20} aria-hidden /> <span className="cms-admin__nav-label">Newsletter</span>
        </Nav.Link>
        <Nav.Link
          className={`cms-admin__nav-link ${activeSection === 'social' ? 'active' : ''}`}
          onClick={() => setActiveSection('social')}
        >
          <Send size={20} aria-hidden /> <span className="cms-admin__nav-label">Social</span>
        </Nav.Link>
        <Nav.Link
          className={`cms-admin__nav-link ${activeSection === 'settings' ? 'active' : ''}`}
          onClick={() => setActiveSection('settings')}
        >
          <Settings size={20} aria-hidden /> <span className="cms-admin__nav-label">Settings</span>
        </Nav.Link>
      </Nav>

      <div className="cms-admin__main d-flex flex-column flex-grow-1">
        <Navbar expand={false} className="cms-admin__header mb-0">
          <Container fluid className="d-flex flex-wrap align-items-center gap-2 py-1">
            <Button
              type="button"
              variant="outline-secondary"
              className="cms-admin__menu-btn"
              onClick={toggleSidebar}
              aria-label={sidebarOpen ? 'Collapse sidebar' : 'Expand sidebar'}
            >
              <PanelLeft size={20} />
            </Button>
            <Form className="cms-admin__search flex-grow-1 mx-md-auto my-2 my-md-0">
              <InputGroup>
                <Form.Control type="search" placeholder="Search…" aria-label="Search" />
                <Button variant="outline-secondary" type="button" aria-label="Submit search">
                  <Search size={18} />
                </Button>
              </InputGroup>
            </Form>
            <div className="d-flex align-items-center gap-1 ms-md-auto">
              <AdminNotifications />
              <Dropdown align="end">
                <Dropdown.Toggle variant="light" id="dropdown-basic">
                  <User size={20} />
                </Dropdown.Toggle>
                <Dropdown.Menu>
                  <Dropdown.Item href="#/action-1">Profile</Dropdown.Item>
                  <Dropdown.Item href="#/action-2">Settings</Dropdown.Item>
                  <Dropdown.Item href="#/action-3">Logout</Dropdown.Item>
                </Dropdown.Menu>
              </Dropdown>
            </div>
          </Container>
        </Navbar>

        <Container fluid className="cms-admin__body flex-grow-1 px-3 px-lg-4 pt-4">
          {renderContent()}
        </Container>
      </div>
    </div>
  );
};

export default MainDashboard;