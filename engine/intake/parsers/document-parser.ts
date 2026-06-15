/**
 * Document Parser
 *
 * Parses document artifacts (PRDs, specs, etc.) into structured format.
 */

export interface ParsedDocument {
  type: 'document';
  title?: string;
  sections: DocumentSection[];
  metadata: Record<string, unknown>;
}

export interface DocumentSection {
  heading: string;
  level: number;
  content: string;
  subsections?: DocumentSection[];
}

export interface DocumentParseInput {
  content: string;
  filePath?: string;
}

/**
 * Parse a document into structured sections
 *
 * TODO: Replace with real LLM-based parsing
 */
export async function parseDocument(
  input: DocumentParseInput
): Promise<ParsedDocument> {
  const lines = input.content.split('\n');
  const sections: DocumentSection[] = [];
  const metadata: Record<string, unknown> = {};

  let currentSection: DocumentSection | null = null;
  let sectionStack: DocumentSection[] = [];

  for (const line of lines) {
    // Check for heading
    const headingMatch = line.match(/^(#{1,6})\s+(.+)$/);
    if (headingMatch) {
      const level = headingMatch[1].length;
      const heading = headingMatch[2].trim();

      const newSection: DocumentSection = {
        heading,
        level,
        content: '',
        subsections: []
      };

      // Find the parent section
      while (sectionStack.length > 0 && sectionStack[sectionStack.length - 1].level >= level) {
        sectionStack.pop();
      }

      if (sectionStack.length > 0) {
        const parent = sectionStack[sectionStack.length - 1];
        if (parent.subsections) {
          parent.subsections.push(newSection);
        }
      } else {
        sections.push(newSection);
      }

      sectionStack.push(newSection);
      currentSection = newSection;
    } else if (currentSection) {
      // Add content to current section
      currentSection.content += line + '\n';
    }
  }

  // Extract title from first heading if available
  const title = sections[0]?.heading;

  return {
    type: 'document',
    title,
    sections,
    metadata
  };
}
