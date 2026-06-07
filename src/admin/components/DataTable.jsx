import { useState } from 'react';
import { Search, Plus, Edit2, Trash2, ChevronLeft, ChevronRight } from 'lucide-react';

export default function DataTable({
  columns,
  data,
  loading,
  onAdd,
  onEdit,
  onDelete,
  addLabel = 'Add New',
  searchable = true,
  pagination,
  rowKey = 'id',
  emptyMessage = 'No items found.',
}) {
  const [search, setSearch] = useState('');

  const rows = Array.isArray(data?.results) ? data.results
    : Array.isArray(data) ? data
    : [];

  const filtered = searchable
    ? rows.filter((r) =>
        columns.some((c) => {
          const val = c.searchKey ? r[c.searchKey] : r[c.key];
          return String(val ?? '').toLowerCase().includes(search.toLowerCase());
        })
      )
    : rows;

  const skeletonRows = 5;

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
      {/* Toolbar */}
      <div className="flex items-center gap-3 px-5 py-4 border-b border-slate-200 flex-wrap">
        {searchable && (
          <div className="relative flex-1 min-w-48">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        )}
        <div className="flex items-center gap-2 ml-auto">
          {pagination && (
            <span className="text-xs text-slate-500">
              {data?.count ?? filtered.length} total
            </span>
          )}
          {onAdd && (
            <button
              onClick={onAdd}
              className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-colors"
              style={{ background: 'var(--primary)', color: 'var(--accent)' }}
            >
              <Plus size={15} />
              {addLabel}
            </button>
          )}
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 border-b border-slate-200">
            <tr>
              {columns.map((c) => (
                <th
                  key={c.key}
                  className="text-left px-5 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider whitespace-nowrap"
                  style={c.width ? { width: c.width } : {}}
                >
                  {c.label}
                </th>
              ))}
              {(onEdit || onDelete) && (
                <th className="px-5 py-3 text-right text-xs font-semibold text-slate-500 uppercase tracking-wider w-24">
                  Actions
                </th>
              )}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {loading ? (
              Array.from({ length: skeletonRows }).map((_, i) => (
                <tr key={i}>
                  {columns.map((c) => (
                    <td key={c.key} className="px-5 py-3">
                      <div className="h-4 bg-slate-100 rounded animate-pulse" style={{ width: c.skelW || '80%' }} />
                    </td>
                  ))}
                  {(onEdit || onDelete) && (
                    <td className="px-5 py-3">
                      <div className="h-4 bg-slate-100 rounded animate-pulse w-16 ml-auto" />
                    </td>
                  )}
                </tr>
              ))
            ) : filtered.length === 0 ? (
              <tr>
                <td
                  colSpan={columns.length + (onEdit || onDelete ? 1 : 0)}
                  className="px-5 py-12 text-center text-slate-400 text-sm"
                >
                  {emptyMessage}
                </td>
              </tr>
            ) : (
              filtered.map((row) => (
                <tr key={row[rowKey]} className="hover:bg-slate-50 transition-colors">
                  {columns.map((c) => (
                    <td key={c.key} className="px-5 py-3 text-slate-700 align-middle">
                      {c.render ? c.render(row) : row[c.key] ?? '—'}
                    </td>
                  ))}
                  {(onEdit || onDelete) && (
                    <td className="px-5 py-3">
                      <div className="flex items-center justify-end gap-1">
                        {onEdit && (
                          <button
                            onClick={() => onEdit(row)}
                            className="p-1.5 rounded-lg text-slate-500 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                            title="Edit"
                          >
                            <Edit2 size={14} />
                          </button>
                        )}
                        {onDelete && (
                          <button
                            onClick={() => onDelete(row)}
                            className="p-1.5 rounded-lg text-slate-500 hover:bg-red-50 hover:text-red-600 transition-colors"
                            title="Delete"
                          >
                            <Trash2 size={14} />
                          </button>
                        )}
                      </div>
                    </td>
                  )}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {pagination && data?.count > 0 && (
        <div className="flex items-center justify-between px-5 py-3 border-t border-slate-200 bg-slate-50">
          <p className="text-xs text-slate-500">
            Showing {filtered.length} of {data.count}
          </p>
          <div className="flex items-center gap-1">
            <button
              onClick={() => pagination.onPrev?.()}
              disabled={!data?.previous}
              className="p-1.5 rounded-lg disabled:opacity-40 hover:bg-slate-200 transition-colors"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              onClick={() => pagination.onNext?.()}
              disabled={!data?.next}
              className="p-1.5 rounded-lg disabled:opacity-40 hover:bg-slate-200 transition-colors"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// Reusable cell renderers
export function BadgeCell({ value, map, defaultClass = 'bg-slate-100 text-slate-600' }) {
  const cfg = map?.[value];
  return (
    <span className={`inline-flex px-2 py-0.5 rounded-full text-xs font-semibold ${cfg?.class || defaultClass}`}>
      {cfg?.label || value || '—'}
    </span>
  );
}

export function BoolCell({ value }) {
  return value
    ? <span className="inline-flex items-center gap-1 text-green-600 text-xs font-medium"><span className="w-1.5 h-1.5 rounded-full bg-green-500 inline-block" />Yes</span>
    : <span className="inline-flex items-center gap-1 text-slate-400 text-xs"><span className="w-1.5 h-1.5 rounded-full bg-slate-300 inline-block" />No</span>;
}

export function AvatarCell({ src, name }) {
  const initial = name?.[0]?.toUpperCase() || '?';
  return (
    <div className="flex items-center gap-2">
      {src ? (
        <img src={src} alt={name} className="w-8 h-8 rounded-full object-cover flex-shrink-0" />
      ) : (
        <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center text-xs font-bold flex-shrink-0">
          {initial}
        </div>
      )}
      <span className="font-medium text-slate-800 truncate max-w-32">{name}</span>
    </div>
  );
}

export function TruncCell({ value, max = 60 }) {
  if (!value) return '—';
  return value.length > max ? `${value.slice(0, max)}…` : value;
}
