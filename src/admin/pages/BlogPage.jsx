import { useState } from 'react';
import DataTable, { BadgeCell, BoolCell, TruncCell } from '../components/DataTable.jsx';
import Modal from '../components/Modal.jsx';
import ConfirmDialog from '../components/ConfirmDialog.jsx';
import FormField, { Input, Textarea, Select, Checkbox, FileInput } from '../components/FormField.jsx';
import MarkdownEditor from '../components/MarkdownEditor.jsx';
import { useBlogPosts, useBlogCategories, useCreateBlogPost, useUpdateBlogPost, useDeleteBlogPost } from '../hooks/useBlog';

const BLANK = { title: '', slug: '', category: '', excerpt: '', content: '', tags: '', is_published: false, is_featured: false };

export default function BlogPage() {
  const { data, isLoading } = useBlogPosts();
  const { data: cats } = useBlogCategories();
  const createMut = useCreateBlogPost();
  const updateMut = useUpdateBlogPost();
  const deleteMut = useDeleteBlogPost();

  const [modal, setModal] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [form, setForm] = useState(BLANK);
  const [image, setImage] = useState(null);

  const openCreate = () => { setForm(BLANK); setImage(null); setModal({ mode: 'create' }); };
  const openEdit = (row) => {
    setForm({ ...BLANK, ...row, category: row.category?.id ?? row.category ?? '', tags: Array.isArray(row.tags) ? row.tags.join(', ') : row.tags ?? '' });
    setImage(null);
    setModal({ mode: 'edit', row });
  };
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }));

  const save = () => {
    const fd = new FormData();
    Object.entries(form).forEach(([k, v]) => { if (v !== null && v !== undefined) fd.append(k, v); });
    if (image) fd.append('featured_image', image);
    if (modal.mode === 'create') createMut.mutate(fd, { onSuccess: () => setModal(null) });
    else updateMut.mutate({ id: modal.row.id, data: fd }, { onSuccess: () => setModal(null) });
  };

  const catList = Array.isArray(cats?.results) ? cats.results : Array.isArray(cats) ? cats : [];
  const isWorking = createMut.isPending || updateMut.isPending;

  const cols = [
    { key: 'title', label: 'Title', searchKey: 'title', render: (r) => <span className="font-medium text-slate-800">{r.title}</span> },
    { key: 'category', label: 'Category', render: (r) => r.category?.name ?? '—' },
    { key: 'excerpt', label: 'Excerpt', render: (r) => <TruncCell value={r.excerpt} max={60} /> },
    { key: 'like_count', label: 'Likes', width: '70px' },
    { key: 'is_published', label: 'Published', render: (r) => <BoolCell value={r.is_published} /> },
    { key: 'is_featured', label: 'Featured', render: (r) => <BoolCell value={r.is_featured} /> },
  ];

  return (
    <div className="space-y-6">
      <DataTable columns={cols} data={data} loading={isLoading} onAdd={openCreate} onEdit={openEdit} onDelete={setDeleteTarget} addLabel="Add Post" emptyMessage="No blog posts yet." />

      <Modal open={!!modal} onClose={() => setModal(null)} title={modal?.mode === 'edit' ? 'Edit Blog Post' : 'New Blog Post'} size="xl"
        footer={<>
          <button onClick={() => setModal(null)} className="px-4 py-2 text-sm font-medium rounded-lg hover:bg-slate-100" style={{ color: 'var(--text-muted)' }}>Cancel</button>
          <button onClick={save} disabled={isWorking} className="px-5 py-2 text-sm font-semibold rounded-lg disabled:opacity-60" style={{ background: 'var(--primary)', color: 'var(--accent)' }}>
            {isWorking ? 'Saving…' : 'Save Post'}
          </button>
        </>}
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FormField label="Title" required className="sm:col-span-2"><Input value={form.title} onChange={set('title')} placeholder="Post title" /></FormField>
          <FormField label="Slug"><Input value={form.slug} onChange={set('slug')} placeholder="post-slug" /></FormField>
          <FormField label="Category">
            <Select value={form.category} onChange={set('category')}>
              <option value="">— None —</option>
              {catList.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
            </Select>
          </FormField>
          <FormField label="Tags" hint="Comma-separated" className="sm:col-span-2"><Input value={form.tags} onChange={set('tags')} placeholder="technology, education, career" /></FormField>
          <FormField label="Featured Image" className="sm:col-span-2"><FileInput accept="image/*" onChange={(e) => setImage(e.target.files[0])} /></FormField>
          <div className="sm:col-span-2"><FormField label="Excerpt"><Textarea value={form.excerpt} onChange={set('excerpt')} rows={2} placeholder="Brief summary shown on the blog listing page…" /></FormField></div>
          <div className="sm:col-span-2">
            <FormField label="Content" hint="Supports Markdown — live preview on the right">
              <MarkdownEditor
                value={form.content}
                onChange={(v) => setForm((f) => ({ ...f, content: v ?? '' }))}
                height={360}
                placeholder="Write the full post content here using Markdown…"
              />
            </FormField>
          </div>
          <div className="flex gap-6">
            <Checkbox label="Published" checked={!!form.is_published} onChange={set('is_published')} />
            <Checkbox label="Featured" checked={!!form.is_featured} onChange={set('is_featured')} />
          </div>
        </div>
      </Modal>

      <ConfirmDialog open={!!deleteTarget} onClose={() => setDeleteTarget(null)} onConfirm={() => deleteMut.mutate(deleteTarget.id, { onSuccess: () => setDeleteTarget(null) })} isPending={deleteMut.isPending} title="Delete Post" message={`Delete "${deleteTarget?.title}"?`} />
    </div>
  );
}
