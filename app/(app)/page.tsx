'use client';

import { useEffect, useMemo, useState } from 'react';
import AddProjectModal, { type StatusKey, type ProgressKey } from '../components/AddProjectModal';


type ViewTab = 'Overview' | 'Board' | 'List' | 'Table' | 'Timeline';

type ProjectCard = {
  id: string;
  title: string;
  desc?: string;
  status: StatusKey;
  progress: ProgressKey;
  createdAt: string;
};


function Icon({ name }: { name: 'filter' | 'group' | 'sort' | 'dots' | 'plus' }) {
  const common = 'h-4 w-4';
  switch (name) {
    case 'filter':
      return (
        <svg className={common} viewBox="0 0 24 24" fill="none">
          <path d="M4 5h16M7 12h10M10 19h4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'group':
      return (
        <svg className={common} viewBox="0 0 24 24" fill="none">
          <path d="M4 7h8M4 17h8M14 7h6M14 17h6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path d="M12 4v16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'sort':
      return (
        <svg className={common} viewBox="0 0 24 24" fill="none">
          <path d="M7 7h10M9 12h8M11 17h6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'dots':
      return (
        <svg className={common} viewBox="0 0 24 24" fill="none">
          <path d="M6 12h.01M12 12h.01M18 12h.01" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'plus':
      return (
        <svg className={common} viewBox="0 0 24 24" fill="none">
          <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
  }
}

const PROG: Record<ProgressKey, { label: string; chip: string; chipText: string }> = {
  not_started: { label: 'Not Started', chip: 'bg-violet-50 ring-violet-100', chipText: 'text-violet-700' },
  on_track: { label: 'On Track', chip: 'bg-amber-50 ring-amber-100', chipText: 'text-amber-700' },
  complete: { label: 'Complete', chip: 'bg-emerald-50 ring-emerald-100', chipText: 'text-emerald-700' },
};


const COL: Record<StatusKey, { dot: string; bg: string; chip: string; chipText: string }> = {
  todo: {
    dot: 'bg-amber-500',
    bg: 'bg-amber-50/60',
    chip: 'bg-violet-50 ring-violet-100',
    chipText: 'text-violet-700',
  },
  inprogress: {
    dot: 'bg-sky-500',
    bg: 'bg-sky-50/60',
    chip: 'bg-amber-50 ring-amber-100',
    chipText: 'text-amber-700',
  },
  done: {
    dot: 'bg-emerald-500',
    bg: 'bg-emerald-50/60',
    chip: 'bg-emerald-50 ring-emerald-100',
    chipText: 'text-emerald-700',
  },
};


function ProjectTile({
  card,
  onDelete,
}: {
  card: ProjectCard;
  onDelete: (id: string) => void;
}) {
  const p = PROG[card.progress];

  return (
    <div className="rounded-2xl border border-zinc-200 bg-white p-3 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <div className="mb-2 flex items-center gap-2">
            <span className={["inline-flex items-center rounded-full px-2 py-1 text-[11px] font-semibold ring-1", p.chip, p.chipText].join(' ')}>
              {p.label}
            </span>
          </div>

          <div className="truncate text-sm font-semibold text-zinc-900">{card.title}</div>
          {card.desc ? <div className="mt-1 text-xs text-zinc-600">{card.desc}</div> : null}
          <div className="mt-2 text-[11px] text-zinc-400">Created {card.createdAt}</div>
        </div>

        <button
          className="rounded-lg p-2 text-zinc-500 hover:bg-zinc-50"
          aria-label="Delete"
          onClick={() => onDelete(card.id)}
        >
          <Icon name="dots" />
        </button>
      </div>
    </div>
  );
}



function BoardColumn({
  title,
  list,
  status,
  onDelete,
}: {
  title: string;
  list: ProjectCard[];
  status: StatusKey;
  onDelete: (id: string) => void;
}) {
  const c = COL[status];

  return (
    <div className={["rounded-2xl border border-zinc-200 p-3 shadow-sm", c.bg].join(' ')}>
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className={["h-2.5 w-2.5 rounded-full", c.dot].join(' ')} />
          <div className="text-sm font-semibold text-zinc-900">{title}</div>
        </div>

        <div className="rounded-full bg-white px-2 py-0.5 text-xs font-semibold text-zinc-600 shadow-sm">
          {list.length}
        </div>
      </div>

      <div className="flex flex-col gap-3">
        {list.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-zinc-300 bg-white/70 p-4 text-center text-xs text-zinc-500">
            ไม่มีโปรเจกต์
          </div>
        ) : (
           list.map((card) => (
            <ProjectTile key={card.id} card={card} onDelete={onDelete} />
          ))
        )}
      </div>
    </div>
  );
}


function BoardView({
  items,
  onAddClick,
  onDelete,
}: {
  items: ProjectCard[];
  onAddClick: () => void;
  onDelete: (id: string) => void;
})  {
  const grouped = useMemo(() => {
    const base: Record<StatusKey, ProjectCard[]> = { todo: [], inprogress: [], done: [] };
    for (const it of items) base[it.status].push(it);
    return base;
  }, [items]);

  return (
    <div className="rounded-2xl border bg-white p-4 sm:p-6">
      <div className="mb-4 flex items-center justify-between gap-3">
        <div>
          <div className="text-sm font-semibold text-zinc-900">Board</div>
          <div className="text-xs text-zinc-500">To do, In progress, Done</div>
        </div>

        <button
          onClick={onAddClick}
          className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-3 py-2 text-sm font-semibold text-white hover:bg-violet-700"
        >
          <Icon name="plus" /> Add project
        </button>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <BoardColumn title="To do" list={grouped.todo} status="todo" onDelete={onDelete} />
        <BoardColumn title="In progress" list={grouped.inprogress} status="inprogress" onDelete={onDelete} />
        <BoardColumn title="Done" list={grouped.done} status="done" onDelete={onDelete} />
      </div>

    </div>
  );
}
const API_BASE = 'http://localhost:4000';
export default function Home() {
  const [tab, setTab] = useState<ViewTab>('Board');
  const tabs: ViewTab[] = ['Overview', 'Board', 'List', 'Table', 'Timeline'];

  const [items, setItems] = useState<ProjectCard[]>([]);
  const [openAdd, setOpenAdd] = useState(false);
  const [loading, setLoading] = useState(false);

  type ProjectRow = {
    id: number;
    title: string;
    desc: string | null;
    status: StatusKey;
    progress: ProgressKey;
    createdAt: string; // ISO หรือ DATETIME string
  };

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);
        const res = await fetch(`${API_BASE}/projects`, { cache: 'no-store' });
        if (!res.ok) throw new Error(`GET /projects failed: ${res.status}`);

        const data: ProjectRow[] = await res.json();

        const mapped: ProjectCard[] = data.map((p) => ({
          id: String(p.id),
          title: p.title,
          desc: p.desc ?? '',
          status: p.status,
          progress: p.progress,
          createdAt: p.createdAt,
        }));

        setItems(mapped);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, []);

  const handleDelete = async (id: string) => {
  const ok = confirm('ลบโปรเจกต์นี้ใช่ไหม?');
  if (!ok) return;

  try {
    const res = await fetch(`${API_BASE}/projects/${id}`, { method: 'DELETE' });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err?.message || `DELETE /projects/${id} failed: ${res.status}`);
    }

    setItems((prev) => prev.filter((p) => p.id !== id));
  } catch (e) {
    console.error(e);
    alert('Delete failed (ดู console)');
  }
};

  const handleCreate = async (payload: { title: string; desc?: string; status: StatusKey; progress: ProgressKey }) => {
    try {
      const res = await fetch(`${API_BASE}/projects`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err?.message || `POST /projects failed: ${res.status}`);
      }

      const created = await res.json();

      const newItem: ProjectCard = {
        id: String(created.id),
        title: created.title,
        desc: created.desc ?? '',
        status: created.status,
        progress: created.progress,
        createdAt: created.createdAt,
      };

      setItems((prev) => [newItem, ...prev]); // โชว์ทันที
      setOpenAdd(false); // ปิด modal
    } catch (e) {
      console.error(e);
      alert('Create failed (ดู console)');
    }
  };



  return (
    <div className="h-full w-full p-6 flex flex-col gap-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2 overflow-x-auto">
          {tabs.map((t) => {
            const active = tab === t;
            return (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={[
                  'shrink-0 rounded-xl px-3 py-2 text-sm font-semibold',
                  active ? 'text-violet-700' : 'text-zinc-500 hover:text-zinc-800',
                ].join(' ')}
              >
                <span className={active ? 'border-b-2 border-violet-600 pb-2' : ''}>{t}</span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2 text-sm">
          <button className="inline-flex items-center gap-2 rounded-xl border bg-white px-3 py-2 font-semibold text-zinc-700 hover:bg-zinc-50">
            <Icon name="filter" /> Filter
          </button>
          <button className="inline-flex items-center gap-2 rounded-xl border bg-white px-3 py-2 font-semibold text-zinc-700 hover:bg-zinc-50">
            <Icon name="group" /> Group
          </button>
          <button className="inline-flex items-center gap-2 rounded-xl border bg-white px-3 py-2 font-semibold text-zinc-700 hover:bg-zinc-50">
            <Icon name="sort" /> Sort
          </button>
        </div>
      </div>
      {tab === 'Board' ? (
        <>
          {loading ? (
            <div className="rounded-2xl border bg-white p-6 text-sm text-zinc-600">
              Loading projects...
            </div>
          ) : (
            <BoardView items={items} onAddClick={() => setOpenAdd(true)} onDelete={handleDelete} />
          )}

          {openAdd && (
            <AddProjectModal
              open
              onClose={() => setOpenAdd(false)}
              onCreate={handleCreate}
              initialStatus="todo"
              initialProgress="not_started"
            />
          )}
        </>
      ) : (
        <div className="rounded-2xl border bg-white p-6 text-zinc-600">
          <div className="text-sm font-semibold text-zinc-900">{tab} view</div>
          <div className="mt-1 text-sm">ตอนนี้ทำ mock เฉพาะ Board ให้เหมือน UI ตัวอย่างก่อน</div>
        </div>
      )}
    </div>
  );
}
