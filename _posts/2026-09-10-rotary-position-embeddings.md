---
layout: post
title: "Rotary Position Embeddings (RoPE), explained by implementing them"
date: 2026-09-10
read_time: 6
tags: [transformers, rope, pytorch]
medium_url: "https://medium.com/@hiten016"
excerpt: "Why RoPE replaced learned and sinusoidal position embeddings in modern LLMs like Gemma and Llama, and how to implement it in a dozen lines of PyTorch."
---

*Companion write-up to my Medium post on RoPE, written while building [PaliGemma from scratch]({{ '/projects/' | relative_url }}).*

Attention is permutation-invariant: without position information, "dog bites man" and "man bites dog" look identical to a transformer. Early models added a position vector to each token embedding. **RoPE** instead rotates the query and key vectors by an angle that depends on the token's position.

## The idea

Split a query/key vector of dimension `d` into `d/2` pairs. Treat each pair as a point in a 2D plane and rotate it by an angle `m·θᵢ`, where `m` is the token position and `θᵢ = 10000^(-2i/d)`.

The key property: the dot product between a rotated query at position `m` and a rotated key at position `n` depends only on the **relative offset** `m − n`. So the model gets relative position information for free, with no extra learned parameters.

## Why it's popular

- **Relative by construction.** Attention scores depend on distance, which generalises better than absolute positions.
- **No parameters, no added vectors.** It is applied directly to Q and K inside attention; values are untouched.
- **Decays with distance.** Low-frequency pairs rotate slowly (long-range information), high-frequency pairs rotate quickly (local detail).
- **Extendable.** Context-extension tricks such as position interpolation work by rescaling the angles.

## Implementation

```python
import torch

def rope_frequencies(head_dim, max_len, base=10000.0):
    inv_freq = 1.0 / (base ** (torch.arange(0, head_dim, 2).float() / head_dim))
    t = torch.arange(max_len).float()
    angles = torch.outer(t, inv_freq)          # (max_len, head_dim/2)
    return torch.cos(angles), torch.sin(angles)

def apply_rope(x, cos, sin):
    # x: (batch, heads, seq, head_dim)
    x1, x2 = x[..., ::2], x[..., 1::2]
    seq = x.shape[-2]
    cos, sin = cos[:seq], sin[:seq]
    rot1 = x1 * cos - x2 * sin
    rot2 = x1 * sin + x2 * cos
    return torch.stack((rot1, rot2), dim=-1).flatten(-2)
```

Apply `apply_rope` to the queries and keys (after projecting to heads, before the attention dot product). Some implementations, including Hugging Face's Llama/Gemma code, instead pair the first half of the dimensions with the second half (`rotate_half`); it is the same rotation with a different layout, so be sure to match your checkpoint's convention.

## Gotchas I hit

1. **Layout mismatch.** Interleaved pairs vs. half-split pairs give different results with pretrained weights.
2. **KV-cache offsets.** During autoregressive decoding the new token's position is the cache length, not `0`. Pass the right position ids.
3. **Apply to Q and K only,** and in float32 if you are running in half precision; angles lose accuracy at long context.

Read the Medium version and the rest of my writing on [Medium](https://medium.com/@hiten016).
