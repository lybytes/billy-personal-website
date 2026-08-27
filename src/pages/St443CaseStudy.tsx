import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import St443Results from "@/components/St443Results";
import {
  Table,
  TableBody,
  TableCell,
  TableRow,
} from "@/components/ui/table";

const atAGlance = [
  { label: "Context", value: "LSE ST443 (Machine Learning) group project, 4 people — highest-scoring submission in the cohort" },
  { label: "Problem", value: "Classify 8 vegetation / land-cover types from EnMAP hyperspectral satellite imagery over Austria, then reframe as a binary glacier-ice detection task" },
  { label: "Data", value: "215,604 labelled pixels × 218 reflectance bands, 8 classes (~5:1 imbalance)" },
  { label: "My contribution", value: "Built the binary glacier-detection sub-project end to end — modelling, tuning, evaluation, metric choice — and contributed the class-distribution and band–band correlation visualisations to the exploratory analysis. A teammate led the multiclass model benchmarking." },
  { label: "My stack", value: "Python · scikit-learn · Logistic Regression (elasticnet) · XGBoost · SVM · PCA · Optuna · F1 / precision–recall · class-imbalance handling" },
];

export default function St443CaseStudy() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="section-padding pt-32">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <Link
              to="/#projects"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-6"
            >
              <ArrowLeft size={16} />
              Back to projects
            </Link>

            <p className="font-mono text-sm text-primary mb-3">
              LSE ST443 · Machine Learning
            </p>
            <h1 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">
              Hyperspectral Vegetation Classification with EnMAP Satellite Imagery
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed italic">
              A group project classifying 8 alpine land-cover types from 218 spectral bands — within which I
              built and owned an end-to-end binary glacier-detection pipeline on severely imbalanced data.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
            className="mt-12"
          >
            <h2 className="text-2xl font-bold mb-4">At a glance</h2>
            <div className="glass rounded-xl overflow-hidden">
              <Table>
                <TableBody>
                  {atAGlance.map((row) => (
                    <TableRow key={row.label}>
                      <TableCell className="font-medium w-[160px] md:w-[200px]">{row.label}</TableCell>
                      <TableCell className="text-muted-foreground">{row.value}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </motion.div>

          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mt-12 prose-section"
          >
            <h2 className="text-2xl font-bold mb-4">The problem</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Satellite imagery is mostly unlabelled. If a model can reliably tell alpine meadow from bare rock
              from glacier ice using only reflectance, that unlocks downstream environmental work — land-cover
              mapping, glacier monitoring, habitat tracking — without hand-labelling millions of pixels.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Unlike an ordinary photo, each pixel here isn't an RGB colour. It's a 218-dimensional spectral
              fingerprint: how strongly that patch of ground reflects light at 218 different wavelengths. Different
              materials reflect differently, so the spectrum tells you what's on the ground. The team's task was the
              full 8-class problem; I focused on a high-value special case — detecting glacier ice — where the class is
              rare and the cost of getting it wrong is asymmetric.
            </p>
          </motion.section>

          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mt-12"
          >
            <h2 className="text-2xl font-bold mb-4">The data</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              218 spectral bands across 215,604 pixels in Austria, labelled into 8 classes: alpine meadow, alpine
              tundra, valley floor / meadow, bare rock, veg-scree mix, scree / sunlit rock, snow / ice, and dark rock.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Two findings from the exploratory analysis shaped the modelling:
            </p>
            <ul className="list-disc list-outside pl-5 space-y-3 text-muted-foreground leading-relaxed">
              <li>
                <strong className="text-foreground">Class imbalance (~5:1).</strong> Alpine meadow made up 23.5% of
                the data, dark rock just 4.7% — enough to bias a classifier toward the majority and bury the rare
                classes, so every metric downstream had to account for it.
              </li>
              <li>
                <strong className="text-foreground">Severe multicollinearity.</strong> Adjacent bands measure adjacent
                wavelengths, so they're almost perfectly correlated — a red flag for anything inverting a covariance
                matrix, and the main argument for dimensionality reduction. Most classes also had near-identical
                mean/variance reflectance profiles; the standout exceptions were snow/ice and dark rock, which is
                exactly why glacier ice turned out to be so cleanly detectable.
              </li>
            </ul>
          </motion.section>

          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mt-12"
          >
            <h2 className="text-2xl font-bold mb-4">The team's multiclass benchmarking</h2>
            <p className="text-sm text-muted-foreground italic mb-4">
              (Led by a teammate; included here for context.)
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              The group benchmarked 7 supervised models — LDA, QDA, logistic regression, kNN, XGBoost, random forest,
              and SVM — each on the raw 218 bands and on a 10-component PCA projection, tuned on balanced accuracy to
              respect the imbalance. Every model cleared 85% balanced accuracy, and the linear models won: a linear SVM
              reached 99.41% balanced accuracy, edging L1 logistic regression. The takeaway was that the classes are
              essentially linearly separable in spectral space, so simpler models generalised better than tree ensembles.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              The project also flagged a subtle caveat worth knowing about: because each pixel is a physical location
              and neighbouring pixels look alike, a random train/test split can leak spatial information and inflate
              accuracy. A variogram analysis confirmed spatial dependence within ~15 pixels, meaning a spatially-blocked
              split would give a lower, truer number.
            </p>
          </motion.section>

          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mt-12"
          >
            <h2 className="text-2xl font-bold mb-4">What I owned: binary glacier-ice detection</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              I reframed the multiclass problem into a binary one — glacier ice as the positive class, everything else
              negative — because that's the form most environmental-monitoring use cases actually take, and because the
              extreme rarity of the positive class (~5% of pixels) makes it a genuinely harder and more interesting
              problem than the balanced multiclass version.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              <strong className="text-foreground">Metric choice was the first real decision.</strong> With glacier so
              rare, raw accuracy is useless — a model predicting "never glacier" scores ~95%. I made F1 (glacier
              positive) the primary metric, because in monitoring you care about the trade-off between false glacier
              detections and <em>missed</em> glacier pixels, and F1 captures exactly that balance. I also set balanced
              class weights so the models couldn't take the lazy majority-class shortcut.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              <strong className="text-foreground">Pipeline.</strong> I reduced the 218 bands to their 2 optimal
              principal components, then fit and tuned three models under stratified 5-fold cross-validation:
            </p>
            <ul className="list-disc list-outside pl-5 space-y-3 text-muted-foreground leading-relaxed mb-6">
              <li>
                <strong className="text-foreground">Logistic regression</strong> — tested L1, L2, elasticnet and no
                penalty via the <code>saga</code> solver (max 10,000 iterations). Elasticnet gave the most stable
                cross-validated F1: <strong className="text-foreground">96.35%</strong>, misclassification error 0.39%.
              </li>
              <li>
                <strong className="text-foreground">XGBoost</strong> — tuned over 40 Optuna trials. Slightly behind at{" "}
                <strong className="text-foreground">96.20%</strong> F1.
              </li>
              <li>
                <strong className="text-foreground">SVM</strong> — tuned kernel, penalty strength and gamma over 15
                Optuna trials, landing on a polynomial kernel. <strong className="text-foreground">96.77%</strong> F1,
                error rate 0.34%.
              </li>
            </ul>

            <St443Results />
          </motion.section>

          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mt-12"
          >
            <h2 className="text-2xl font-bold mb-4">What I'd do next</h2>
            <ul className="list-disc list-outside pl-5 space-y-3 text-muted-foreground leading-relaxed">
              <li>
                <strong className="text-foreground">Spatially-blocked train/test split</strong> to remove the
                pixel-adjacency leakage the team identified — the change that would most affect how honest the headline
                numbers are.
              </li>
              <li>
                Test the glacier detector against a threshold sweep rather than the default 0.5, since the false-alarm /
                missed-detection trade-off in monitoring is rarely symmetric in cost.
              </li>
              <li>
                Extend it toward a change-detection pipeline (glacier extent over time), which is where the real
                environmental value sits.
              </li>
            </ul>
          </motion.section>

          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mt-12"
          >
            <h2 className="text-2xl font-bold mb-4">Methods &amp; tools</h2>
            <p className="text-muted-foreground leading-relaxed">
              <code>Python</code> · <code>scikit-learn</code> ·{" "}
              <code>Logistic Regression (elasticnet, saga)</code> · <code>XGBoost</code> ·{" "}
              <code>SVM (polynomial kernel)</code> · <code>PCA</code> · <code>Optuna</code> ·{" "}
              <code>stratified k-fold CV</code> · <code>F1 / precision / recall</code> ·{" "}
              <code>class-imbalance handling</code>
            </p>
          </motion.section>
        </div>
      </main>
    </div>
  );
}
