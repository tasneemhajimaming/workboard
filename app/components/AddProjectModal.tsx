'use client';

import { useEffect, useState } from 'react';

export type StatusKey = 'todo' | 'inprogress' | 'done';
export type ProgressKey = 'not_started' | 'on_track' | 'complete';

function XIcon() {
  return (
    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none">
      <path d="M6 6l12 12M18 6l-12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

const BOARD_STATUS_OPTIONS: { value: StatusKey; label: string }[] = [
  { value: 'todo', label: 'To do' },
  { value: 'inprogress', label: 'In progress' },
  { value: 'done', label: 'Done' },
];

const PROGRESS_OPTIONS: { value: ProgressKey; label: string }[] = [
  { value: 'not_started', label: 'Not Started' },
  { value: 'on_track', label: 'On Track' },
  { value: 'complete', label: 'Complete' },
];

export default function AddProjectModal({
  open,
  onClose,
  onCreate,
  initialStatus = 'todo',
  initialProgress = 'not_started',
}: {
  open: boolean;
  onClose: () => void;
  onCreate: (payload: { title: string; desc?: string; status: StatusKey; progress: ProgressKey }) => void;
  initialStatus?: StatusKey;
  initialProgress?: ProgressKey;
}) {
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');
  const [status, setStatus] = useState<StatusKey>(initialStatus);
  const [progress, setProgress] = useState<ProgressKey>(initialProgress);
  const [touched, setTouched] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  if (!open) return null;

  const titleError = touched && !title.trim();

  const handleSubmit = () => {
    setTouched(true);
    if (!title.trim()) return;

    onCreate({
      title: title.trim(),
      desc: desc.trim() ? desc.trim() : undefined,
      status,
      progress,
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50">
      <button className="absolute inset-0 bg-black/30" aria-label="Close modal" onClick={onClose} />
      <div className="absolute left-1/2 top-1/2 w-[92vw] max-w-lg -translate-x-1/2 -translate-y-1/2">
        <div className="rounded-2xl border bg-white p-4 shadow-xl sm:p-5">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm font-semibold text-zinc-900">Add project</div>
              <div className="text-xs text-zinc-500">สร้างโปรเจกต์ใหม่ลงบอร์ด</div>
            </div>
            <button onClick={onClose} className="rounded-xl p-2 hover:bg-zinc-50" aria-label="Close">
              <XIcon />
            </button>
          </div>

          <div className="mt-4 grid gap-3">
            <div>
              <label className="text-xs font-semibold text-zinc-700">Title</label>
              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                onBlur={() => setTouched(true)}
                className={[
                  'mt-1 w-full rounded-xl border px-3 py-2 text-sm outline-none',
                  titleError ? 'border-red-400' : 'border-zinc-200 focus:border-violet-400',
                ].join(' ')}
                placeholder="เช่น: AI Chat"
              />
              {titleError ? <div className="mt-1 text-xs text-red-500">กรุณากรอก Title</div> : null}
            </div>

            <div>
              <label className="text-xs font-semibold text-zinc-700">Description</label>
              <textarea
                value={desc}
                onChange={(e) => setDesc(e.target.value)}
                className="mt-1 w-full resize-none rounded-xl border border-zinc-200 px-3 py-2 text-sm outline-none focus:border-violet-400"
                rows={3}
                placeholder="รายละเอียดเพิ่มเติม (ไม่ใส่ก็ได้)"
              />
            </div>

            {/* ✅ เลือกคอลัมน์ (To do / In progress / Done) */}
            <div>
              <label className="text-xs font-semibold text-zinc-700">Board Status</label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as StatusKey)}
                className="mt-1 w-full rounded-xl border border-zinc-200 bg-white px-3 py-2 text-sm outline-none focus:border-violet-400"
              >
                {BOARD_STATUS_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            {/* ✅ เลือกชิป (Not Started / On Track / Complete) แบบไม่ผูกกับ status */}
            <div>
              <label className="text-xs font-semibold text-zinc-700">Progress</label>
              <select
                value={progress}
                onChange={(e) => setProgress(e.target.value as ProgressKey)}
                className="mt-1 w-full rounded-xl border border-zinc-200 bg-white px-3 py-2 text-sm outline-none focus:border-violet-400"
              >
                {PROGRESS_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="mt-2 flex items-center justify-end gap-2">
              <button
                onClick={onClose}
                className="rounded-xl border bg-white px-3 py-2 text-sm font-semibold text-zinc-700 hover:bg-zinc-50"
              >
                Cancel
              </button>
              <button
                onClick={handleSubmit}
                className="rounded-xl bg-violet-600 px-3 py-2 text-sm font-semibold text-white hover:bg-violet-700"
              >
                Create
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
