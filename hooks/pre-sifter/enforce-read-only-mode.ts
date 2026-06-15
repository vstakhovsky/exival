/**
 * Hook: enforce-read-only-mode.ts
 * Location: pre-sifter
 * Purpose: Ensure all Sifters run in read-only mode
 *
 * Input interface:
 * - sifterConfig: { name: string, tools: string[] }
 * - permissions: { allowWrites: boolean }
 *
 * Output interface:
 * - safe: boolean
 * - violations: string[]
 * - correctedTools: string[]
 *
 * TODO: Implement full tool permission checking
 * TODO: Add whitelist of safe tools
 * TODO: Add automatic tool correction
 *
 * Example failure condition:
 * - Sifter tries to use Write tool
 * - Sifter tries to use Edit tool
 * - Sifter tries to use Bash with write commands
 */

export async function enforceReadOnlyMode(sifterConfig: any, permissions: any) {
  const violations: string[] = [];
  const correctedTools: string[] = [];

  const dangerousTools = ['Write', 'Edit', 'Bash'];
  const safeTools = ['Read', 'WebSearch', 'WebFetch'];

  sifterConfig.tools?.forEach((tool: string) => {
    if (dangerousTools.includes(tool)) {
      violations.push(`Sifter ${sifterConfig.name} attempts to use dangerous tool: ${tool}`);
    } else if (safeTools.includes(tool)) {
      correctedTools.push(tool);
    }
  });

  // If no tools specified, assume Read-only
  if (!sifterConfig.tools || sifterConfig.tools.length === 0) {
    correctedTools.push('Read');
  }

  return {
    safe: violations.length === 0,
    violations,
    correctedTools
  };
}
