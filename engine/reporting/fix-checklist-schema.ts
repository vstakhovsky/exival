/**
 * Fix Checklist Schema
 *
 * Schema for actionable fix checklists.
 */

export interface FixChecklist {
  id: string;
  items: FixChecklistItem[];
  totalItems: number;
  completedItems: number;
  status: 'pending' | 'in-progress' | 'complete';
}

export interface FixChecklistItem {
  id: string;
  title: string;
  description: string;
  category: string;
  priority: 'high' | 'medium' | 'low';
  effort: 'low' | 'medium' | 'high';
  completed: boolean;
  completedAt?: Date;
  assignee?: string;
  dependencies: string[]; // IDs of items that must be completed first
}

/**
 * Create a fix checklist
 */
export function createFixChecklist(
  items: Omit<FixChecklistItem, 'id' | 'completed'>[]
): FixChecklist {
  const checklistItems: FixChecklistItem[] = items.map((item, index) => ({
    ...item,
    id: `item-${Date.now()}-${index}`,
    completed: false
  }));

  return {
    id: `checklist-${Date.now()}`,
    items: checklistItems,
    totalItems: checklistItems.length,
    completedItems: 0,
    status: 'pending'
  };
}

/**
 * Mark a checklist item as complete
 */
export function completeItem(
  checklist: FixChecklist,
  itemId: string
): FixChecklist {
  const item = checklist.items.find(i => i.id === itemId);
  if (!item) return checklist;

  item.completed = true;
  item.completedAt = new Date();

  const completedItems = checklist.items.filter(i => i.completed).length;
  const status = completedItems === checklist.totalItems
    ? 'complete'
    : completedItems > 0
      ? 'in-progress'
      : 'pending';

  return {
    ...checklist,
    completedItems,
    status
  };
}

/**
 * Get next actionable items (no incomplete dependencies)
 */
export function getNextActionableItems(
  checklist: FixChecklist
): FixChecklistItem[] {
  const completedIds = new Set(
    checklist.items.filter(i => i.completed).map(i => i.id)
  );

  return checklist.items.filter(
    item =>
      !item.completed &&
      item.dependencies.every(depId => completedIds.has(depId))
  );
}
