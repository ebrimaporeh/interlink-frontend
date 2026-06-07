import MDEditor from '@uiw/react-md-editor';

/**
 * Markdown editor wrapping @uiw/react-md-editor.
 * Styled to match the website's brand colours via index.css overrides.
 *
 * Usage:
 *   <MarkdownEditor value={form.content} onChange={(v) => setForm(f => ({ ...f, content: v ?? '' }))} />
 */
export default function MarkdownEditor({ value, onChange, height = 320, placeholder }) {
  return (
    <div data-color-mode="light">
      <MDEditor
        value={value}
        onChange={onChange}
        height={height}
        preview="live"
        textareaProps={{ placeholder: placeholder || 'Write your content in Markdown…' }}
        visibleDragbar={false}
      />
    </div>
  );
}
