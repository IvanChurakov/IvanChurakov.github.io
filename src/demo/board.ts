export const columns = ['new', 'active', 'done'] as const;
export type ColumnId = (typeof columns)[number];
export type Card = { id: string };
export type Board<C extends Card = Card> = Record<ColumnId, C[]>;

export function moveCard<C extends Card>(board: Board<C>, cardId: string, toColumn: ColumnId, toIndex: number): Board<C> {
  const from = columns.find((col) => board[col].some((c) => c.id === cardId));
  if (!from) return board;
  const card = board[from].find((c) => c.id === cardId)!;
  const next = { ...board, [from]: board[from].filter((c) => c.id !== cardId) };
  const target = [...next[toColumn]];
  target.splice(Math.max(0, Math.min(toIndex, target.length)), 0, card);
  return { ...next, [toColumn]: target };
}
