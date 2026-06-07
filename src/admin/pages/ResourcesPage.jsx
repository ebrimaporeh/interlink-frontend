import { useState } from 'react';
import DataTable, { BadgeCell, BoolCell, TruncCell } from '../components/DataTable.jsx';
import Modal from '../components/Modal.jsx';
import ConfirmDialog from '../components/ConfirmDialog.jsx';
import FormField, { Input, Textarea, Select, Checkbox, FileInput } from '../components/FormField.jsx';
import { useResources, useResourceCategories, useCreateResource, useUpdateResource, useDeleteResource } from '../hooks/useResources';

const TYPE_MAP = {
  pdf:   { label: 'PDF',   class: 'bg-red-100 text-red-700' },
  doc:   { label: 'Word',  class: 'bg-blue-100 text-blue-700' },
  xlsx:  { label: 'Excel', class: 'bg-green-100 text-green-700' },
  pptx:  { label: 'PPT',   class: 'bg-orange-100 text-orange-700' },
  image: { label: 'Image', class: 'bg-cyan-100 text-cyan-700' },
  video: { label: 'Video', class: 'bg-purple-100 text-purple-700' },
  audio: { label: 'Audio', class: 'bg-pink-100 text-pink-700' },
  link:  { label: 'Link',  class: 'bg-slate-100 text-slate-700' },
};

const BLANK = { title: '', slug: '', category: '', description: '', file_type: 'pdf', link_url: '', tags: '', is_featured: false, is_active: true };

function extractErrors(mut) {
  const data = mut.error?.response?.data;
  if (!data || typeof data !== 'object' || Array.isArray(data)) return {};
  return data;
}

export default function ResourcesPage() {
  const { data, isLoading } = useResources();
  const { data: cats } = useResourceCategories();
  const createMut = useCreateResource();
  const updateMut = useUpdateResource();
  const deleteMut = useDeleteResource();

  const [modal, setModal] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [form, setForm] = useState(BLANK);
  const [file, setFile] = useState(null);

  const openCreate = () => { setForm(BLANK); setFile(null); setModal({ mode: 'create' }); };

  const openEdit = (row) => {
    setForm({
      title:       row.title       || '',
      slug:        row.slug        || '',
      category:    row.category?.id ?? row.category ?? '',
      description: row.description || '',
      file_type:   row.file_type   || 'pdf',
      link_url:    row.link_url    || '',
      tags:        Array.isArray(row.tags_list) ? row.tags_list.join(', ') : (Array.isArray(row.tags) ? row.tags.join(', ') : row.tags ?? ''),
      is_featured: row.is_featured ?? false,
      is_active:   row.is_active   ?? true,
    });
    setFile(null);
    setModal({ mode: 'edit', row });
  };

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }));

  const save = () => {
    const fd = new FormData();
    Object.entries(form).forEach(([k, v]) => { if (v !== null && v !== undefined) fd.append(k, v); });
    if (file) fd.append('file', file);
    const onSuccess = () => setModal(null);
    if (modal.mode === 'create') createMut.mutate(fd, { onSuccess });
    else updateMut.mutate({ id: modal.row.id, data: fd }, { onSuccess });
  };

  const catList = Array.isArray(cats?.results) ? cats.results : Array.isArray(cats) ? cats : [];
  const isWorking = createMut.isPending || updateMut.isPending;
  const errors = extractErrors(modal?.mode === 'create' ? createMut : updateMut);
  const nonFieldErrors = errors.non_field_errors || (typeof errors.detail === 'string' ? [errors.detail] : null);

  const cols = [
    { key: 'title', label: 'Title', searchKey: 'title', render: (r) => <span className="font-medium text-slate-800">{r.title}</span> },
    { key: 'category', label: 'Category', render: (r) => r.category?.name ?? r.category_name ?? '—' },
    { key: 'file_type', label: 'Type', render: (r) => <BadgeCell value={r.file_type} map={TYPE_MAP} /> },
    { key: 'downloads', label: 'Downloads', width: '90px' },
    { key: 'is_featured', label: 'Featured', render: (r) => <BoolCell value={r.is_featured} /> },
    { key: 'is_active', label: 'Active', render: (r) => <BoolCell value={r.is_active} /> },
  ];

  return (
    <div className="space-y-6">
      <DataTable columns={cols} data={data} loading={isLoading} onAdd={openCreate} onEdit={openEdit} onDelete={setDeleteTarget} addLabel="Add Resource" emptyMessage="No resources yet." />

      <Modal open={!!modal} onClose={() => setModal(null)} title={modal?.mode === 'edit' ? 'Edit Resource' : 'Add Resource'} size="lg"
        footer={<>
          <button onClick={() => setModal(null)} className="px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 rounded-lg">Cancel</button>
          <button onClick={save} disabled={isWorking} className="px-5 py-2 text-sm font-semibold rounded-lg disabled:opacity-60" style={{ background: "var(--primary)", color: "var(--accent)" }}>
            {isWorking ? 'Saving…' : 'Save Resource'}
          </button>
        </>}
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {nonFieldErrors && (
            <div className="sm:col-span-2 p-3 rounded-lg bg-red-50 border border-red-200 text-sm text-red-700">
              {nonFieldErrors.join(' ')}
            </div>
          )}

          <FormField label="Title" required error={errors.title?.[0]}><Input value={form.title} onChange={set('title')} placeholder="Study Guide: Python Basics" /></FormField>
          <FormField label="Slug" error={errors.slug?.[0]}><Input value={form.slug} onChange={set('slug')} placeholder="study-guide-python" /></FormField>
          <FormField label="Category" error={errors.category?.[0]}>
            <Select value={form.category} onChange={set('category')}>
              <option value="">— None —</option>
              {catList.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
            </Select>
          </FormField>
          <FormField label="Resource Type" error={errors.file_type?.[0]}>
            <Select value={form.file_type} onChange={set('file_type')}>
              {Object.entries(TYPE_MAP).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
            </Select>
          </FormField>
          <FormField label="Tags" hint="Comma-separated" error={errors.tags?.[0]} className="sm:col-span-2">
            <Input value={form.tags} onChange={set('tags')} placeholder="python, programming, beginner" />
          </FormField>
          {form.file_type === 'link'
            ? <FormField label="Link URL" error={errors.link_url?.[0]} className="sm:col-span-2"><Input type="url" value={form.link_url} onChange={set('link_url')} placeholder="https://…" /></FormField>
            : <FormField label="File Upload" error={errors.file?.[0]} className="sm:col-span-2"><FileInput onChange={(e) => setFile(e.target.files[0])} /></FormField>
          }
          <div className="sm:col-span-2"><FormField label="Description" error={errors.description?.[0]}><Textarea value={form.description} onChange={set('description')} rows={3} placeholder="What this resource covers…" /></FormField></div>
          <div className="flex gap-6">
            <Checkbox label="Featured" checked={!!form.is_featured} onChange={set('is_featured')} />
            <Checkbox label="Active" checked={!!form.is_active} onChange={set('is_active')} />
          </div>
        </div>
      </Modal>

      <ConfirmDialog open={!!deleteTarget} onClose={() => setDeleteTarget(null)} onConfirm={() => deleteMut.mutate(deleteTarget.id, { onSuccess: () => setDeleteTarget(null) })} isPending={deleteMut.isPending} title="Delete Resource" message={`Delete "${deleteTarget?.title}"?`} />
    </div>
  );
}
