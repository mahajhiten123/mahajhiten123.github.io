*Write-up for my [Smart product pricing](#/projects) project from the Amazon ML Challenge 2025, where I finished at AIR 91 among 70K participants.*

The task: given a product's catalog information, predict its price. Product text carries a lot of signal (brand, quantity, pack size, category words), and product images add some more. I built a text-only regressor and a multimodal variant, then compared them.

## The two models

- **Text model.** A RoBERTa-Large encoder reads the product text and a regression head predicts the price.
- **Multimodal model.** The same text representation is fused with **SigLIP image embeddings**, so the head sees what the product looks like as well as what its listing says.

The regression head is a small MLP of shape **1024 → 128 → 1**. The 1024 matches the RoBERTa-Large hidden size, and the single output is the predicted price in log space (see below).

## Predict log1p(price), not price

Prices are heavy-tailed: many cheap items and a few very expensive ones. Training directly on raw prices lets the expensive tail dominate the loss. Training on `log1p(price)` squeezes that range, so the model learns relative differences, and the prediction is turned back into a price with `expm1`.

```python
import numpy as np

y = np.log1p(price)          # training target
price_hat = np.expm1(pred)   # back to a real price at inference
```

## The metric: SMAPE

The challenge scored predictions with **SMAPE** (symmetric mean absolute percentage error):

```
SMAPE = mean( |pred - true| / ((|pred| + |true|) / 2) ) × 100
```

Because it is a percentage error, getting a cheap item wrong by a little hurts as much as getting an expensive one wrong by the same proportion. That is another reason a log-space target is a natural fit: the loss and the metric both care about relative error. The regression head reached **42.5% SMAPE**, which placed me at **AIR 91 of 70K**.

## Takeaways

- **Match the target to the metric.** SMAPE judges relative error, and a log1p target makes the model care about relative error too.
- **Benchmark the multimodal model against a strong text baseline.** RoBERTa-Large on text alone is a serious baseline, so the image variant has to earn its place instead of being assumed better.
- **Keep the head small.** A compact 1024-128-1 head is cheap to train and easy to experiment with.

Code: [MLChallenge2025 on GitHub](https://github.com/hiten016/MLChallenge2025).
