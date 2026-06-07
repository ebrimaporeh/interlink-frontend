import { useState } from 'react';
import DataTable, { BadgeCell, BoolCell } from '../components/DataTable.jsx';
import Modal from '../components/Modal.jsx';
import ConfirmDialog from '../components/ConfirmDialog.jsx';
import FormField, { Input, Select, Checkbox, FileInput } from '../components/FormField.jsx';
import { useGalleryItems, useGalleryCategories, useCreateGalleryItem, useUpdateGalleryItem, useDeleteGalleryItem } from '../hooks/useContent';

const TYPE_MAP = {
  image: { label: 'Image', class: 'bg-blue-100 text-blue-700' },
  video: { label: 'Video', class: 'bg-purple-100 text-purple-700' },
};

const BLANK = { title: '', caption: '', sub: '', category: '', media_type: 'image', video_url: '', order: 0, is_featured: false };

export default function GalleryPage() {
  const { data, isLoading } = useGalleryItems();
  const { data: cats } = useGalleryCategories();
  const createMut = useCreateGalleryItem();
  const updateMut = useUpdateGalleryItem();
  const deleteMut = useDeleteGalleryItem();

  const [modal, setModal] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [form, setForm] = useState(BLANK);
  const [imageFile, setImageFile] = useState(null);

  const openCreate = () => { setForm(BLANK); setImageFile(null); setModal({ mode: 'create' }); };
  const openEdit = (row) => {
    setForm({ ...BLANK, ...row, category: row.category?.id ?? row.category ?? '' });
    setImageFile(null);
    setModal({ mode: 'edit', row });
  };
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }));

  const save = () => {
    const fd = new FormData();
    Object.entries(form).forEach(([k, v]) => {
      if (v === null || v === undefined) return;
      // Skip existing image URL strings — only send actual File objects
      if (k === 'image' || k === 'video_thumbnail') return;
      fd.append(k, v);
    });
    if (imageFile) fd.append('image', imageFile);
    if (modal.mode === 'create') createMut.mutate(fd, { onSuccess: () => setModal(null) });
    else updateMut.mutate({ id: modal.row.id, data: fd }, { onSuccess: () => setModal(null) });
  };

  const catList = Array.isArray(cats?.results) ? cats.results : Array.isArray(cats) ? cats : [];
  const isWorking = createMut.isPending || updateMut.isPending;
  const saveError = createMut.error || updateMut.error;

  const cols = [
    {
      key: 'image', label: 'Preview', width: '80px',
      render: (r) => r.image
        ? <img src={r.image} alt={r.title} className="w-12 h-12 object-cover rounded-lg" />
        : <div className="w-12 h-12 bg-slate-100 rounded-lg flex items-center justify-center text-slate-400 text-xs">No img</div>,
    },
    { key: 'title', label: 'Title', render: (r) => <span className="font-medium text-slate-800">{r.title}</span> },
    { key: 'caption', label: 'Caption' },
    { key: 'category', label: 'Category', render: (r) => r.category?.name ?? '—' },
    { key: 'media_type', label: 'Type', render: (r) => <BadgeCell value={r.media_type} map={TYPE_MAP} /> },
    { key: 'likes', label: 'Likes', width: '70px' },
    { key: 'is_featured', label: 'Featured', render: (r) => <BoolCell value={r.is_featured} /> },
  ];

  return (
    <div className="space-y-6">
      <DataTable columns={cols} data={data} loading={isLoading} onAdd={openCreate} onEdit={openEdit}
        onDelete={setDeleteTarget} addLabel="Add Item" emptyMessage="No gallery items yet." />

      <Modal open={!!modal} onClose={() => setModal(null)}
        title={modal?.mode === 'edit' ? 'Edit Gallery Item' : 'Add Gallery Item'} size="lg"
        footer={<>
          <button onClick={() => setModal(null)} className="px-4 py-2 text-sm font-medium rounded-lg hover:bg-slate-100" style={{ color: 'var(--text-muted)' }}>Cancel</button>
          <button onClick={save} disabled={isWorking} className="px-5 py-2 text-sm font-semibold rounded-lg disabled:opacity-60" style={{ background: 'var(--primary)', color: 'var(--accent)' }}>
            {isWorking ? 'Saving…' : 'Save Item'}
          </button>
        </>}
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FormField label="Title" required hint="Internal name for this item">
            <Input value={form.title} onChange={set('title')} placeholder="Computer Lab Session" />
          </FormField>
          <FormField label="Caption" hint="Displayed on the gallery card">
            <Input value={form.caption} onChange={set('caption')} placeholder="Computer Lab" />
          </FormField>
          <FormField label="Subtitle">
            <Input value={form.sub} onChange={set('sub')} placeholder="50+ modern workstations" />
          </FormField>
          <FormField label="Category">
            <Select value={form.category} onChange={set('category')}>
              <option value="">— None —</option>
              {catList.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
            </Select>
          </FormField>
          <FormField label="Media Type">
            <Select value={form.media_type} onChange={set('media_type')}>
              <option value="image">Image</option>
              <option value="video">Video</option>
            </Select>
          </FormField>
          <FormField label="Display Order">
            <Input type="number" value={form.order} onChange={set('order')} />
          </FormField>
          {form.media_type === 'image'
            ? <FormField label="Image File" className="sm:col-span-2"><FileInput accept="image/*" onChange={(e) => setImageFile(e.target.files[0])} /></FormField>
            : <FormField label="Video URL" className="sm:col-span-2"><Input type="url" value={form.video_url} onChange={set('video_url')} placeholder="https://youtube.com/embed/…" /></FormField>
          }
          <div className="flex items-center">
            <Checkbox label="Featured" checked={!!form.is_featured} onChange={set('is_featured')} />
          </div>
        </div>
        {saveError && (
          <div className="mt-3 p-3 rounded-lg bg-red-50 border border-red-200 text-sm text-red-700">
            {JSON.stringify(saveError.response?.data || saveError.message)}
          </div>
        )}
      </Modal>

      <ConfirmDialog open={!!deleteTarget} onClose={() => setDeleteTarget(null)}
        onConfirm={() => deleteMut.mutate(deleteTarget.id, { onSuccess: () => setDeleteTarget(null) })}
        isPending={deleteMut.isPending} title="Delete Item" message={`Delete "${deleteTarget?.title}"?`} />
    </div>
  );
}
