/**
 * Capability Validator
 *
 * Validates capability manifests against requirements.
 */

import { CapabilityManifest } from './capability-manifest-schema';

export interface ValidationResult {
  valid: boolean;
  errors: string[];
  warnings: string[];
}

/**
 * Validate a capability manifest
 */
export function validateCapability(manifest: CapabilityManifest): ValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  // Check required fields
  if (!manifest.name) {
    errors.push('name is required');
  }

  if (!manifest.owner) {
    errors.push('owner is required');
  }

  if (!manifest.version) {
    errors.push('version is required');
  }

  if (!manifest.type) {
    errors.push('type is required');
  }

  if (!manifest.artifactTypes || manifest.artifactTypes.length === 0) {
    errors.push('artifactTypes is required and must have at least one type');
  }

  if (!manifest.triggers || manifest.triggers.length === 0) {
    errors.push('triggers is required and must have at least one trigger');
  }

  if (!manifest.permissions) {
    errors.push('permissions is required');
  }

  if (!manifest.allowedTools) {
    errors.push('allowedTools is required');
  }

  if (!manifest.outputSchema) {
    errors.push('outputSchema is required');
  }

  if (!manifest.examples || manifest.examples.length === 0) {
    errors.push('examples is required and must have at least one example');
  }

  if (!manifest.evalCases || manifest.evalCases.length < 3) {
    errors.push('evalCases is required and must have at least 3 eval cases');
  }

  // Warnings
  if (!manifest.antiExamples || manifest.antiExamples.length === 0) {
    warnings.push('antiExamples is recommended but not provided');
  }

  if (!manifest.qualityReviewer) {
    warnings.push('qualityReviewer is recommended but not provided');
  }

  return {
    valid: errors.length === 0,
    errors,
    warnings
  };
}
