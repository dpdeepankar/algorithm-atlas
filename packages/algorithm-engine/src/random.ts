export const ARRAY_GENERATOR_VERSION = "mulberry32-v1" as const;

export type ArrayGenerationConfig = {
  seed: number;
  size: number;
  min: number;
  max: number;
};

export type GeneratedArrayInput = ArrayGenerationConfig & {
  values: number[];
  generator: typeof ARRAY_GENERATOR_VERSION;
};

function validateConfig(config: ArrayGenerationConfig): void {
  if (!Number.isInteger(config.seed) || config.seed < 0 || config.seed > 0xffff_ffff) {
    throw new Error("Seed must be an integer between 0 and 4294967295.");
  }
  if (!Number.isInteger(config.size) || config.size < 1 || config.size > 40) {
    throw new Error("Array size must be an integer between 1 and 40.");
  }
  if (!Number.isSafeInteger(config.min) || !Number.isSafeInteger(config.max)) {
    throw new Error("Minimum and maximum must be safe integers.");
  }
  if (config.min > config.max) {
    throw new Error("Minimum cannot be greater than maximum.");
  }
  if (config.max - config.min + 1 > 0x1_0000_0000) {
    throw new Error("The supported value range cannot exceed 4294967296 integers.");
  }
}

function mulberry32(seed: number): () => number {
  let state = seed >>> 0;

  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let value = state;
    value = Math.imul(value ^ (value >>> 15), value | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Generates a reproducible integer array.
 *
 * The generator name is versioned because changing the PRNG or its mapping
 * would otherwise silently change previously shared experiments.
 */
export function generateArrayInput(config: ArrayGenerationConfig): GeneratedArrayInput {
  validateConfig(config);

  const random = mulberry32(config.seed);
  const range = config.max - config.min + 1;
  const values = Array.from(
    { length: config.size },
    () => config.min + Math.floor(random() * range),
  );

  return {
    ...config,
    values,
    generator: ARRAY_GENERATOR_VERSION,
  };
}
