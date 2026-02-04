import { ParameterDefinition, ParametricAssetDefinition, ParametricObjectInstance } from '../types';

/**
 * Parameter Resolver
 * Handles parameter value resolution, validation, and override management
 */

/**
 * Resolves parameter values by merging instance overrides with definition defaults
 */
export function resolveParameters(
  definition: ParametricAssetDefinition,
  overrides: { [parameterId: string]: number | string | boolean }
): { [parameterId: string]: number | string | boolean } {
  const resolved: { [parameterId: string]: number | string | boolean } = {};
  
  for (const param of definition.parameterSchema.parameters) {
    // Use override if present, otherwise use default
    resolved[param.parameterId] = overrides[param.parameterId] ?? param.defaultValue;
  }
  
  return resolved;
}

/**
 * Validates a parameter value against its definition
 * Returns error message if invalid, null if valid
 */
export function validateParameterValue(
  param: ParameterDefinition,
  value: number | string | boolean
): string | null {
  // Type validation
  const actualType = typeof value;
  if (param.type === 'number' && actualType !== 'number') {
    return `Expected number, got ${actualType}`;
  }
  if (param.type === 'string' && actualType !== 'string') {
    return `Expected string, got ${actualType}`;
  }
  if (param.type === 'boolean' && actualType !== 'boolean') {
    return `Expected boolean, got ${actualType}`;
  }
  if (param.type === 'enum' && actualType !== 'string') {
    return `Expected enum (string), got ${actualType}`;
  }
  
  // Constraint validation
  if (param.constraints) {
    // Number constraints
    if (param.type === 'number' && typeof value === 'number') {
      if (param.constraints.min !== undefined && value < param.constraints.min) {
        return `Value ${value} is below minimum ${param.constraints.min}`;
      }
      if (param.constraints.max !== undefined && value > param.constraints.max) {
        return `Value ${value} is above maximum ${param.constraints.max}`;
      }
    }
    
    // Enum constraints
    if (param.type === 'enum' && typeof value === 'string') {
      if (param.constraints.options && !param.constraints.options.includes(value)) {
        return `Value "${value}" is not in allowed options: ${param.constraints.options.join(', ')}`;
      }
    }
  }
  
  return null; // Valid
}

/**
 * Gets a resolved parameter value for an instance
 */
export function getParameterValue(
  definition: ParametricAssetDefinition,
  instance: ParametricObjectInstance,
  parameterId: string
): number | string | boolean | undefined {
  const param = definition.parameterSchema.parameters.find(p => p.parameterId === parameterId);
  if (!param) {
    return undefined;
  }
  
  return instance.parameterOverrides[parameterId] ?? param.defaultValue;
}

/**
 * Sets a parameter override on an instance with validation
 * Returns updated instance or throws error if validation fails
 */
export function setParameterOverride(
  definition: ParametricAssetDefinition,
  instance: ParametricObjectInstance,
  parameterId: string,
  value: number | string | boolean
): ParametricObjectInstance {
  const param = definition.parameterSchema.parameters.find(p => p.parameterId === parameterId);
  if (!param) {
    throw new Error(`Parameter "${parameterId}" not found in asset definition`);
  }
  
  const error = validateParameterValue(param, value);
  if (error) {
    throw new Error(`Invalid value for parameter "${parameterId}": ${error}`);
  }
  
  return {
    ...instance,
    parameterOverrides: {
      ...instance.parameterOverrides,
      [parameterId]: value
    }
  };
}

/**
 * Validates all parameter overrides in an instance against the definition
 * Returns array of error messages (empty if valid)
 */
export function validateInstanceParameters(
  definition: ParametricAssetDefinition,
  instance: ParametricObjectInstance
): string[] {
  const errors: string[] = [];
  
  for (const [parameterId, value] of Object.entries(instance.parameterOverrides)) {
    const param = definition.parameterSchema.parameters.find(p => p.parameterId === parameterId);
    if (!param) {
      errors.push(`Unknown parameter "${parameterId}"`);
      continue;
    }
    
    const error = validateParameterValue(param, value);
    if (error) {
      errors.push(`Parameter "${parameterId}": ${error}`);
    }
  }
  
  return errors;
}

/**
 * Coerces a value to the correct type for a parameter
 * Used for safe type conversion from user input
 */
export function coerceParameterValue(
  param: ParameterDefinition,
  value: any
): number | string | boolean {
  switch (param.type) {
    case 'number':
      const num = Number(value);
      if (isNaN(num)) {
        return param.defaultValue as number;
      }
      // Apply step if defined
      if (param.constraints?.step) {
        return Math.round(num / param.constraints.step) * param.constraints.step;
      }
      return num;
      
    case 'string':
    case 'enum':
      return String(value);
      
    case 'boolean':
      return Boolean(value);
      
    default:
      return param.defaultValue;
  }
}
