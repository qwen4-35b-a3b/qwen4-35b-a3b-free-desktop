export type QuantFormat = "FP8" | "Q4_K_M" | "Q6_K";
export type EffortLevel = "off" | "low" | "high" | "xhigh";

export interface RunPlan {
  quant: QuantFormat;
  effort: EffortLevel;
  estimatedVramGb: number;
  activeParamsB: number;
}

export function estimatePlan(quant: QuantFormat, effort: EffortLevel): RunPlan {
  const baseVram = quant === "FP8" ? 44 : quant === "Q6_K" ? 38 : 28;
  return { quant, effort, estimatedVramGb: baseVram, activeParamsB: 3.0 };
}

const sample = estimatePlan("Q4_K_M", "high");
console.log(`qwen4-35b-a3b-free-desktop | quant=${sample.quant} effort=${sample.effort} est_vram=${sample.estimatedVramGb}GB`);
