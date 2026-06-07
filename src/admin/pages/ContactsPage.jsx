import { useState } from 'react';
import { Mail, MailOpen, Trash2, Search, RefreshCw, ChevronDown, ChevronUp } from 'lucide-react';
import ConfirmDialog from '../components/ConfirmDialog.jsx';
import { useContacts, useMarkRead, useMarkUnread, useDeleteContact } from '../hooks/useContacts';

function formatDate(dateStr) {
  if (!dateStr) return '—';
  return new Date(dateStr).toLocaleString('en-GB', {
    day: '2-digit', month: 'short', year: 'numeric',
    hour: '2-digit', minute: '2-digit',
  });
}

export default function ContactsPage() {
  const [filter, setFilter]         = useState('all');   // 'all' | 'unread' | 'read'
  const [search, setSearch]         = useState('');
  const [expandedId, setExpandedId] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const params = filter === 'unread' ? { is_read: false }
               : filter === 'read'   ? { is_read: true }
               : {};

  const { data, isLoading, refetch, isFetching } = useContacts(params);
  const markReadMut   = useMarkRead();
  const markUnreadMut = useMarkUnread();
  const deleteMut     = useDeleteContact();

  const raw = data ? (Array.isArray(data) ? data : data.results || []) : [];

  const messages = raw.filter((m) => {
    if (!search.trim()) return true;
    const q = search.toLowerCase();
    return (
      m.name?.toLowerCase().includes(q) ||
      m.email?.toLowerCase().includes(q) ||
      m.program?.toLowerCase().includes(q) ||
      m.message?.toLowerCase().includes(q)
    );
  });

  const unreadCount = raw.filter((m) => !m.is_read).length;

  const toggleExpand = (msg) => {
    setExpandedId((prev) => (prev === msg.id ? null : msg.id));
    if (!msg.is_read) {
      markReadMut.mutate(msg.id);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header row */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-3">
        {/* Filter tabs */}
        <div className="flex gap-1 p-1 rounded-xl bg-slate-100 text-sm font-medium">
          {[
            { key: 'all',    label: 'All' },
            { key: 'unread', label: `Unread${unreadCount ? ` (${unreadCount})` : ''}` },
            { key: 'read',   label: 'Read' },
          ].map(({ key, label }) => (
            <button
              key={key}
              onClick={() => setFilter(key)}
              className="px-4 py-1.5 rounded-lg transition-colors"
              style={
                filter === key
                  ? { background: 'var(--primary)', color: 'var(--accent)' }
                  : { color: 'var(--text-muted)' }
              }
            >
              {label}
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="relative flex-1 max-w-xs">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search messages…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-8 pr-3 py-2 text-sm border border-slate-200 rounded-lg bg-white focus:outline-none focus:border-slate-400"
          />
        </div>

        <button
          onClick={() => refetch()}
          disabled={isFetching}
          className="flex items-center gap-2 px-3 py-2 text-sm rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-600 transition-colors disabled:opacity-50 ml-auto"
        >
          <RefreshCw size={14} className={isFetching ? 'animate-spin' : ''} />
          Refresh
        </button>
      </div>

      {/* Message list */}
      <div className="bg-white rounded-2xl overflow-hidden" style={{ border: '1px solid var(--border)', boxShadow: 'var(--shadow-sm)' }}>
        {isLoading ? (
          <div className="py-16 text-center text-slate-400 text-sm">Loading messages…</div>
        ) : messages.length === 0 ? (
          <div className="py-16 text-center">
            <Mail size={36} className="mx-auto mb-3 text-slate-300" />
            <p className="text-slate-400 text-sm">No messages found.</p>
          </div>
        ) : (
          <ul className="divide-y divide-slate-100">
            {messages.map((msg) => {
              const isExpanded = expandedId === msg.id;
              return (
                <li
                  key={msg.id}
                  className={`transition-colors ${!msg.is_read ? 'bg-blue-50/50' : 'bg-white'}`}
                >
                  {/* Summary row */}
                  <div
                    className="flex items-start gap-4 px-5 py-4 cursor-pointer hover:bg-slate-50"
                    onClick={() => toggleExpand(msg)}
                  >
                    {/* Read indicator */}
                    <div className="mt-0.5 flex-shrink-0">
                      {msg.is_read
                        ? <MailOpen size={18} className="text-slate-300" />
                        : <Mail size={18} style={{ color: 'var(--primary)' }} />
                      }
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className={`text-sm font-semibold truncate ${msg.is_read ? 'text-slate-600' : 'text-slate-900'}`}>
                          {msg.name}
                        </span>
                        {!msg.is_read && (
                          <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full uppercase tracking-wide" style={{ background: 'rgba(8,55,80,0.1)', color: 'var(--primary)' }}>
                            New
                          </span>
                        )}
                        {msg.program && (
                          <span className="text-[11px] px-2 py-0.5 rounded-full bg-slate-100 text-slate-500 truncate max-w-[200px]">
                            {msg.program}
                          </span>
                        )}
                      </div>
                      <div className="text-xs text-slate-400 mt-0.5">{msg.email}{msg.phone ? ` · ${msg.phone}` : ''}</div>
                      {!isExpanded && (
                        <p className="text-xs text-slate-500 mt-1 truncate">{msg.message}</p>
                      )}
                    </div>

                    {/* Date + chevron */}
                    <div className="flex items-center gap-3 flex-shrink-0">
                      <span className="text-xs text-slate-400 hidden sm:block">{formatDate(msg.submitted_at)}</span>
                      {isExpanded ? <ChevronUp size={14} className="text-slate-400" /> : <ChevronDown size={14} className="text-slate-400" />}
                    </div>
                  </div>

                  {/* Expanded body */}
                  {isExpanded && (
                    <div className="px-5 pb-5 ml-10">
                      <div className="p-4 rounded-xl text-sm leading-relaxed whitespace-pre-wrap" style={{ background: 'var(--bg)', border: '1px solid var(--border)', color: 'var(--text-muted)' }}>
                        {msg.message}
                      </div>
                      <div className="mt-3 flex flex-wrap gap-2">
                        <a
                          href={`mailto:${msg.email}`}
                          className="text-xs px-3 py-1.5 rounded-lg font-medium transition-colors"
                          style={{ background: 'var(--primary)', color: 'var(--accent)' }}
                        >
                          Reply via Email
                        </a>
                        {msg.is_read ? (
                          <button
                            onClick={(e) => { e.stopPropagation(); markUnreadMut.mutate(msg.id); }}
                            disabled={markUnreadMut.isPending}
                            className="text-xs px-3 py-1.5 rounded-lg font-medium border border-slate-200 text-slate-600 hover:bg-slate-50 transition-colors disabled:opacity-50"
                          >
                            Mark Unread
                          </button>
                        ) : (
                          <button
                            onClick={(e) => { e.stopPropagation(); markReadMut.mutate(msg.id); }}
                            disabled={markReadMut.isPending}
                            className="text-xs px-3 py-1.5 rounded-lg font-medium border border-slate-200 text-slate-600 hover:bg-slate-50 transition-colors disabled:opacity-50"
                          >
                            Mark Read
                          </button>
                        )}
                        <button
                          onClick={(e) => { e.stopPropagation(); setDeleteTarget(msg); }}
                          className="text-xs px-3 py-1.5 rounded-lg font-medium border border-red-200 text-red-600 hover:bg-red-50 transition-colors ml-auto"
                        >
                          <Trash2 size={12} className="inline mr-1" />
                          Delete
                        </button>
                      </div>
                      <p className="mt-2 text-xs text-slate-400">Received {formatDate(msg.submitted_at)}</p>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </div>

      <ConfirmDialog
        open={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => deleteMut.mutate(deleteTarget.id, { onSuccess: () => { setDeleteTarget(null); setExpandedId(null); } })}
        isPending={deleteMut.isPending}
        title="Delete Message"
        message={`Delete message from "${deleteTarget?.name}"? This cannot be undone.`}
      />
    </div>
  );
}
