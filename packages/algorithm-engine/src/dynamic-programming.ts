export interface KnapsackItem {
  id: string;
  name: string;
  weight: number;
  value: number;
}

export interface KnapsackStep {
  itemIndex: number;
  capacity: number;
  excludeValue: number;
  includeValue: number | null;
  chosenValue: number;
  includedCurrentItem: boolean;
  explanation: string;
}

export interface KnapsackTrace {
  table: number[][];
  steps: KnapsackStep[];
  selectedItems: KnapsackItem[];
  optimumValue: number;
  usedWeight: number;
}

export function computeKnapsackTrace(items: KnapsackItem[], capacity: number): KnapsackTrace {
  if (!Number.isSafeInteger(capacity) || capacity < 0 || capacity > 1000) {
    throw new Error("Capacity must be an integer from 0 to 1000.");
  }
  if (items.length > 50) throw new Error("Use at most 50 items in one experiment.");
  const ids = new Set<string>();
  for (const item of items) {
    if (!item.id || ids.has(item.id)) throw new Error("Item IDs must be non-empty and unique.");
    ids.add(item.id);
    if (!Number.isSafeInteger(item.weight) || item.weight <= 0) {
      throw new Error("Every item weight must be a positive integer.");
    }
    if (!Number.isSafeInteger(item.value) || item.value < 0) {
      throw new Error("Every item value must be a non-negative integer.");
    }
  }

  const table = Array.from({ length: items.length + 1 }, () => Array<number>(capacity + 1).fill(0));
  const steps: KnapsackStep[] = [];

  for (let i = 1; i <= items.length; i += 1) {
    const item = items[i - 1];
    for (let c = 0; c <= capacity; c += 1) {
      const excludeValue = table[i - 1][c];
      const includeValue = item.weight <= c ? item.value + table[i - 1][c - item.weight] : null;
      const includedCurrentItem = includeValue !== null && includeValue > excludeValue;
      const chosenValue = includedCurrentItem ? includeValue : excludeValue;
      table[i][c] = chosenValue;
      steps.push({
        itemIndex: i,
        capacity: c,
        excludeValue,
        includeValue,
        chosenValue,
        includedCurrentItem,
        explanation: includeValue === null
          ? `The item weighs ${item.weight}, so it does not fit in capacity ${c}. Keep the previous-row value ${excludeValue}.`
          : includedCurrentItem
            ? `Taking ${item.name} gives ${item.value} + dp[${i - 1}][${c - item.weight}] = ${includeValue}, which beats skipping it (${excludeValue}).`
            : `Skipping ${item.name} keeps value ${excludeValue}; taking it would give ${includeValue}. Ties deliberately prefer skipping.`,
      });
    }
  }

  const selectedItems: KnapsackItem[] = [];
  let remainingCapacity = capacity;
  for (let i = items.length; i > 0; i -= 1) {
    if (table[i][remainingCapacity] > table[i - 1][remainingCapacity]) {
      const item = items[i - 1];
      selectedItems.push(item);
      remainingCapacity -= item.weight;
    }
  }
  selectedItems.reverse();
  const usedWeight = selectedItems.reduce((sum, item) => sum + item.weight, 0);

  return {
    table,
    steps,
    selectedItems,
    optimumValue: table[items.length][capacity],
    usedWeight,
  };
}
