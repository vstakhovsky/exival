/**
 * Capability Manifest Schema
 *
 * Defines the schema for capability manifests.
 */

export interface CapabilityManifest {
  // Identity
  name: string;
  owner: string;
  version: string;
  type: CapabilityType;

  // What it applies to
  artifactTypes: ArtifactType[];
  triggers: Trigger[];

  // What it needs
  permissions: Permission[];
  allowedTools: Tool[];

  // What it produces
  outputSchema: JSONSchema;

  // Validation and quality
  examples: Example[];
  antiExamples?: AntiExample[];
  evalCases: EvalCase[];
  qualityReviewer?: string;

  // Metadata
  description: string;
  tags?: string[];
  dependencies?: string[];

  // Activation control
  activationGate?: ActivationCriteria;
}

export type CapabilityType = 'sifter' | 'subagent' | 'skill' | 'hook' | 'gate';

export type ArtifactType =
  | 'prd'
  | 'agent'
  | 'skill'
  | 'prototype'
  | 'experiment'
  | 'security-design'
  | 'rollout-plan'
  | 'slide-deck'
  | 'code'
  | 'all';

export interface Trigger {
  type: string;
  condition: string;
}

export interface Permission {
  resource: string;
  actions: string[];
}

export interface Tool {
  name: string;
  version?: string;
  permissions: Permission[];
}

export interface JSONSchema {
  type: string;
  properties?: Record<string, JSONSchema>;
  required?: string[];
  items?: JSONSchema;
  enum?: string[];
}

export interface Example {
  input: unknown;
  output: unknown;
  description?: string;
}

export interface AntiExample {
  input: unknown;
  description: string;
  expectedBehavior: string;
}

export interface EvalCase {
  id: string;
  input: unknown;
  groundTruth: unknown;
  description?: string;
}

export interface ActivationCriteria {
  minEvalScore?: number;
  requiredApprovals?: string[];
  customChecks?: string[];
}
