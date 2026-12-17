/* An entry's journey as the photographer sees it — the stages its stepper
   shows, and which one a status has reached. Mirrors stageIndex() in the
   ui-kit's js/portals/entrant.js. */

export const ENTRY_STAGES = ['Submitted', 'In review', 'Decision'] as const;

export type EntryStatus =
  | 'draft'
  | 'submitted'
  | 'in_review'
  | 'flagged'
  | 'accepted'
  | 'rejected'
  | 'withdrawn';

/** The stepper's `current` for an entry in this status. */
export function entryStage(status: EntryStatus): number {
  switch (status) {
    case 'draft':
    case 'withdrawn':
      return -1; // not in judging: every stage pending
    case 'submitted':
      return 0;
    case 'in_review':
    case 'flagged':
      return 1;
    case 'accepted':
    case 'rejected':
      // A decision that has been made is a finished stage, not one under way.
      return ENTRY_STAGES.length;
  }
}
