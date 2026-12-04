# qwen4-35b-a3b-free-desktop

Local desktop runner and quantization planner for **Qwen4-35B-A3B**—Alibaba's Apache-2.0 sparse Mixture-of-Experts model pairing **Gated DeltaNet** linear attention with sparse attention (**35B** total + **20B** n-gram/MTP layers, **~3B** active per token, **256** experts, **1M** context).

<p align="center">
<img width="200" height="200" alt="images1" src="https://github.com/user-attachments/assets/bf30727a-2680-441b-bf94-a083146b5a8c" /><img width="200" height="200" alt="images2" src="https://github.com/user-attachments/assets/75a4849f-0493-4225-a158-275040fa77bb" />
<img width="1428" height="796" alt="images3" src="https://github.com/user-attachments/assets/85554154-4af3-4721-977b-ae15202f60a4" />
<img width="437" height="296" alt="images4" src="https://github.com/user-attachments/assets/d828f6fa-6889-4aec-8538-9a99d0ce661a" />



## Sparse MoE Footprint & Benchmarks

- **Architecture:** `35B` total MoE (`256` experts, `8` routed + `1` shared) + `20B` n-gram/MTP embedding layers, only `~3B` active parameters per token.
- **Reasoning Controls:** Configurable `off`, `low`, `high`, and `xhigh` thinking-effort modes.
- **Sub-50B Coding Scores:** `61.8` on DeepSWE v1.1 and `21.2` on Terminal-Bench 4.1.
- **Local Hardware:** Fits on `32 GB – 48 GB` VRAM / unified-memory hosts via FP8 or Unsloth GGUF quantizations.

<p align="center">
<img width="804" height="577" alt="images5" src="https://github.com/user-attachments/assets/60d72403-2240-4e18-87d5-96db14210245" />

<img width="792" height="555" alt="images6" src="https://github.com/user-attachments/assets/311639ee-2e72-4669-8b3c-9d5c7f2f1c87" />

## Quantization & Effort Planner (TypeScript)

```bash
node --experimental-strip-types src/vram_planner.ts
```

<p align="center">
<img width="1852" height="867" alt="images7" src="https://github.com/user-attachments/assets/1d8be011-a1c7-4ea8-b94a-af2bcba43d25" />
