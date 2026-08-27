# Hyperspectral Vegetation Classification with EnMAP Satellite Imagery

*A group project classifying 8 alpine land-cover types from 218 spectral bands — within which I built and owned an end-to-end binary glacier-detection pipeline on severely imbalanced data.*

---

## At a glance

| | |
|---|---|
| **Context** | LSE ST443 (Machine Learning) group project, 4 people — highest-scoring submission in the cohort |
| **Problem** | Classify 8 vegetation / land-cover types from EnMAP hyperspectral satellite imagery over Austria, then reframe as a binary glacier-ice detection task |
| **Data** | 215,604 labelled pixels × 218 reflectance bands, 8 classes (~5:1 imbalance) |
| **My contribution** | Built the binary glacier-detection sub-project end to end — modelling, tuning, evaluation, metric choice — and contributed the class-distribution and band–band correlation visualisations to the exploratory analysis. A teammate led the multiclass model benchmarking. |
| **My stack** | Python · scikit-learn · Logistic Regression (elasticnet) · XGBoost · SVM · PCA · Optuna · F1 / precision–recall · class-imbalance handling |

---

## The problem

Satellite imagery is mostly unlabelled. If a model can reliably tell alpine meadow from bare rock from glacier ice using only reflectance, that unlocks downstream environmental work — land-cover mapping, glacier monitoring, habitat tracking — without hand-labelling millions of pixels.

Unlike an ordinary photo, each pixel here isn't an RGB colour. It's a 218-dimensional spectral fingerprint: how strongly that patch of ground reflects light at 218 different wavelengths. Different materials reflect differently, so the spectrum tells you what's on the ground. The team's task was the full 8-class problem; I focused on a high-value special case — detecting glacier ice — where the class is rare and the cost of getting it wrong is asymmetric.

## The data

218 spectral bands across 215,604 pixels in Austria, labelled into 8 classes: alpine meadow, alpine tundra, valley floor / meadow, bare rock, veg-scree mix, scree / sunlit rock, snow / ice, and dark rock.

Two findings from the exploratory analysis shaped the modelling:

- **Class imbalance (~5:1).** Alpine meadow made up 23.5% of the data, dark rock just 4.7% — enough to bias a classifier toward the majority and bury the rare classes, so every metric downstream had to account for it.
- **Severe multicollinearity.** Adjacent bands measure adjacent wavelengths, so they're almost perfectly correlated — a red flag for anything inverting a covariance matrix, and the main argument for dimensionality reduction. Most classes also had near-identical mean/variance reflectance profiles; the standout exceptions were snow/ice and dark rock, which is exactly why glacier ice turned out to be so cleanly detectable.

## The team's multiclass benchmarking

*(Led by a teammate; included here for context.)*

The group benchmarked 7 supervised models — LDA, QDA, logistic regression, kNN, XGBoost, random forest, and SVM — each on the raw 218 bands and on a 10-component PCA projection, tuned on balanced accuracy to respect the imbalance. Every model cleared 85% balanced accuracy, and the linear models won: a linear SVM reached 99.41% balanced accuracy, edging L1 logistic regression. The takeaway was that the classes are essentially linearly separable in spectral space, so simpler models generalised better than tree ensembles.

The project also flagged a subtle caveat worth knowing about: because each pixel is a physical location and neighbouring pixels look alike, a random train/test split can leak spatial information and inflate accuracy. A variogram analysis confirmed spatial dependence within ~15 pixels, meaning a spatially-blocked split would give a lower, truer number.

## What I owned: binary glacier-ice detection

I reframed the multiclass problem into a binary one — glacier ice as the positive class, everything else negative — because that's the form most environmental-monitoring use cases actually take, and because the extreme rarity of the positive class (~5% of pixels) makes it a genuinely harder and more interesting problem than the balanced multiclass version.

**Metric choice was the first real decision.** With glacier so rare, raw accuracy is useless — a model predicting "never glacier" scores ~95%. I made F1 (glacier positive) the primary metric, because in monitoring you care about the trade-off between false glacier detections and *missed* glacier pixels, and F1 captures exactly that balance. I also set balanced class weights so the models couldn't take the lazy majority-class shortcut.

**Pipeline.** I reduced the 218 bands to their 2 optimal principal components, then fit and tuned three models under stratified 5-fold cross-validation:

- **Logistic regression** — tested L1, L2, elasticnet and no penalty via the `saga` solver (max 10,000 iterations). Elasticnet gave the most stable cross-validated F1: **96.35%**, misclassification error 0.39%.
- **XGBoost** — tuned over 40 Optuna trials. Slightly behind at **96.20%** F1.
- **SVM** — tuned kernel, penalty strength and gamma over 15 Optuna trials, landing on a polynomial kernel. **96.77%** F1, error rate 0.34%.

**Result and reasoning.** All three cleared 96% F1, reflecting how separable glacier ice is in spectral space. I chose the **SVM** as the final model — not just because it had the top F1, but because its confusion matrix showed the best precision/recall balance: of ~3,460 true glacier pixels it caught 3,337 (96.4% recall) with only 100 false alarms (97.1% precision). For a monitoring tool, that symmetry between "crying wolf" and "missing real ice" is what you actually want.

| Model | Balanced accuracy | F1 (glacier) | Error rate |
|---|---|---|---|
| Logistic Regression (elasticnet) | 0.9763 | 0.9635 | 0.39% |
| XGBoost | 0.9777 | 0.9620 | — |
| **SVM (polynomial)** | **0.9814** | **0.9677** | **0.34%** |

The final SVM confusion matrix, on ~64,700 test pixels where glacier is only ~5% of the total:

| | Predicted non-glacier | Predicted glacier |
|---|---|---|
| **Actually non-glacier** | 61,122 | 100 |
| **Actually glacier** | 123 | 3,337 |

## What I'd do next

- **Spatially-blocked train/test split** to remove the pixel-adjacency leakage the team identified — the change that would most affect how honest the headline numbers are.
- Test the glacier detector against a threshold sweep rather than the default 0.5, since the false-alarm / missed-detection trade-off in monitoring is rarely symmetric in cost.
- Extend it toward a change-detection pipeline (glacier extent over time), which is where the real environmental value sits.

## Methods & tools

`Python` · `scikit-learn` · `Logistic Regression (elasticnet, saga)` · `XGBoost` · `SVM (polynomial kernel)` · `PCA` · `Optuna` · `stratified k-fold CV` · `F1 / precision / recall` · `class-imbalance handling`
