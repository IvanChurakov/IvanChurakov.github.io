import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import { columns, moveCard, type Board, type ColumnId } from './board.ts';
import type { Dict } from '../i18n';

type Props = { t: Dict['pcf']['board'] };

export default function Kanban({ t }: Props) {
  const [board, setBoard] = useState<Board>({
    new: [{ id: 'form' }, { id: 'import' }],
    active: [{ id: 'plugin' }],
    done: [{ id: 'flow' }],
  });
  const [drag, setDrag] = useState<{ id: string; x: number; y: number; dx: number; dy: number } | null>(null);
  const [message, setMessage] = useState('');
  const focusId = useRef<string | null>(null);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!focusId.current) return;
    root.current?.querySelector<HTMLElement>(`[data-handle="${focusId.current}"]`)?.focus();
    focusId.current = null;
  }, [board]);

  const title = (id: string) => t.cards[id as keyof typeof t.cards];

  function move(id: string, to: ColumnId, index: number) {
    setBoard((b) => moveCard(b, id, to, index));
    setMessage(`${title(id)}: ${t.columns[to]}`);
  }

  function onKeyDown(e: KeyboardEvent, id: string, col: ColumnId, index: number) {
    const c = columns.indexOf(col);
    const target: Record<string, [ColumnId | undefined, number]> = {
      ArrowLeft: [columns[c - 1], index],
      ArrowRight: [columns[c + 1], index],
      ArrowUp: [col, index - 1],
      ArrowDown: [col, index + 1],
    };
    const [to, at] = target[e.key] ?? [];
    if (!to) return;
    e.preventDefault();
    focusId.current = id;
    move(id, to, at!);
  }

  function onPointerDown(e: PointerEvent, id: string) {
    e.currentTarget.setPointerCapture(e.pointerId);
    setDrag({ id, x: e.clientX, y: e.clientY, dx: 0, dy: 0 });
  }

  function onPointerUp(e: PointerEvent) {
    if (!drag) return;
    // the dragged card has pointer-events: none, so this finds what is under it
    const under = document.elementFromPoint(e.clientX, e.clientY);
    const column = under?.closest<HTMLElement>('[data-column]');
    if (column && root.current?.contains(column)) {
      const card = under?.closest<HTMLElement>('[data-index]');
      move(drag.id, column.dataset.column as ColumnId, card ? Number(card.dataset.index) : board[column.dataset.column as ColumnId].length);
    }
    setDrag(null);
  }

  return (
    <div ref={root}>
      <p className="mb-3 text-muted">{t.hint}</p>
      <div className="grid gap-3 sm:grid-cols-3">
        {columns.map((col) => (
          <div key={col} data-column={col} className="min-h-32 rounded-lg bg-soft p-3">
            <h4 className="mb-2 font-semibold">{t.columns[col]}</h4>
            <ul className="grid gap-2">
              {board[col].map((card, index) => {
                const dragging = drag?.id === card.id;
                return (
                  <li
                    key={card.id}
                    data-index={index}
                    style={dragging ? { transform: `translate(${drag.dx}px, ${drag.dy}px) rotate(2deg)`, pointerEvents: 'none', position: 'relative', zIndex: 10 } : undefined}
                    className="flex items-stretch rounded-md border border-line bg-paper shadow-sm"
                  >
                    <button
                      type="button"
                      data-handle={card.id}
                      aria-label={`${t.move}: ${title(card.id)}`}
                      className="cursor-grab touch-none px-3 text-muted"
                      style={dragging ? { pointerEvents: 'auto' } : undefined}
                      onKeyDown={(e) => onKeyDown(e, card.id, col, index)}
                      onPointerDown={(e) => onPointerDown(e, card.id)}
                      onPointerMove={(e) => drag && setDrag({ ...drag, dx: e.clientX - drag.x, dy: e.clientY - drag.y })}
                      onPointerUp={(e) => { e.currentTarget.style.pointerEvents = 'none'; onPointerUp(e); e.currentTarget.style.pointerEvents = ''; }}
                      onPointerCancel={() => setDrag(null)}
                    >
                      ⠿
                    </button>
                    <span className="py-2 pr-3 leading-snug">{title(card.id)}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">{message}</p>
    </div>
  );
}
