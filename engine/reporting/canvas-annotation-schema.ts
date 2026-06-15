/**
 * Canvas Annotation Schema
 *
 * Schema for annotations that can be applied in the Canvas UI.
 */

export interface CanvasAnnotation {
  id: string;
  type: 'issue' | 'suggestion' | 'question';
  location: Location;
  content: string;
  severity?: 'low' | 'medium' | 'high' | 'critical';
  suggestedFix?: string;
  applied: boolean;
}

export interface Location {
  type: 'line' | 'range' | 'section';
  start: number;
  end?: number;
  section?: string;
}

/**
 * Create a canvas annotation
 */
export function createCanvasAnnotation(
  type: CanvasAnnotation['type'],
  location: Location,
  content: string,
  severity?: CanvasAnnotation['severity'],
  suggestedFix?: string
): CanvasAnnotation {
  return {
    id: `annotation-${Date.now()}`,
    type,
    location,
    content,
    severity,
    suggestedFix,
    applied: false
  };
}

/**
 * Apply a fix from an annotation
 */
export function applyFix(
  annotation: CanvasAnnotation,
  content: string
): { applied: boolean; newContent: string } {
  if (!annotation.suggestedFix) {
    return { applied: false, newContent: content };
  }

  // Placeholder: would actually apply the fix to the content
  return {
    applied: true,
    newContent: content // would be modified
  };
}
