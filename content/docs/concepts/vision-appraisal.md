# Visual Appraisal System

The optional Visual Appraisal subsystem equips your companion with spatial awareness, allowing it to understand screen or camera context only when explicitly permitted.

---

## Local Vision Model & Habituation Filter

Continuous vision processing wastes compute and fills memory with repetitive descriptions. Instead, frames pass through a **perceptual habituation filter**:

```mermaid
graph LR
    Frame["New Video Frame"] --> Comp["Luminance & Feature Delta Check"]
    Comp -->|"Below Threshold"| Sup["Habituation: Suppress Vision Call"]
    Comp -->|"Novel Change Detected"| VLM["Run Vision Appraisal"]
    VLM --> Brain["Emit Semantic Descriptor"]
```

1. Incoming frames are compared against recent visual history using luminance and feature variance.
2. When you are reading text or working without major visual changes, calls are suppressed automatically to save memory and compute.
3. When a genuine context shift occurs, a compact semantic scene descriptor passes into the cognitive loop.

---

## Mind-on-a-Chip Next-Generation Vision Gate

In the next-generation Mind-on-a-Chip design, periodic snapshot polling upgrades to a **24 fps transient frame ring buffer held strictly in native RAM** (zero disk writes) powered by **Qwen 3-VL 4B**:
* Raw camera frames expire immediately inside volatile RAM after salience evaluation.
* Only compact semantic scene descriptors enter bitemporal memory under household row-level isolation.
