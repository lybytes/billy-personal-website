import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const confusionMatrix = [
  {
    actual: "Actually non-glacier",
    cells: [
      { value: 61122, label: "True neg", type: "correct" as const },
      { value: 100, label: "False alarm", type: "error" as const },
    ],
  },
  {
    actual: "Actually glacier",
    cells: [
      { value: 123, label: "Missed", type: "error" as const },
      { value: 3337, label: "Glacier caught", type: "tp" as const },
    ],
  },
];

const metrics = [
  { key: "Precision", value: "97.1%" },
  { key: "Recall", value: "96.4%" },
  { key: "F1 (glacier)", value: "96.8%", hero: true },
  { key: "Balanced acc.", value: "98.1%" },
];

const models = [
  {
    name: "SVM (polynomial)",
    balancedAcc: "0.9814",
    f1: "0.9677",
    error: "0.34%",
    chosen: true,
  },
  {
    name: "Logistic Regression (elasticnet)",
    balancedAcc: "0.9763",
    f1: "0.9635",
    error: "0.39%",
    chosen: false,
  },
  {
    name: "XGBoost",
    balancedAcc: "0.9777",
    f1: "0.9620",
    error: "—",
    chosen: false,
  },
];

export default function St443Results() {
  return (
    <section className="space-y-6">
      <div className="grid lg:grid-cols-[1.15fr_0.85fr] gap-6">
        <div className="glass rounded-xl p-5 md:p-6">
          <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground mb-5">
            SVM confusion matrix · ~64,700 pixels
          </p>

          <div
            className="grid gap-2"
            style={{ gridTemplateColumns: "auto 1fr 1fr" }}
          >
            <div />
            <div className="text-[10px] md:text-xs uppercase tracking-wider text-muted-foreground text-center py-1">
              Pred.<br />non-glacier
            </div>
            <div className="text-[10px] md:text-xs uppercase tracking-wider text-muted-foreground text-center py-1">
              Pred.<br />glacier
            </div>

            {confusionMatrix.map((row) => (
              <>
                <div className="flex items-center text-[10px] md:text-xs uppercase tracking-wider text-muted-foreground pr-2">
                  {row.actual}
                </div>
                {row.cells.map((cell) => (
                  <div
                    key={`${row.actual}-${cell.label}`}
                    className={[
                      "rounded-lg p-3 md:p-4 min-h-[80px] md:min-h-[96px] flex flex-col items-center justify-center gap-1 border",
                      cell.type === "tp"
                        ? "bg-primary/10 border-primary/50 text-primary"
                        : cell.type === "error"
                          ? "bg-destructive/5 border-destructive/40 text-destructive"
                          : "bg-card border-border text-muted-foreground",
                    ].join(" ")}
                  >
                    <span className="font-mono text-lg md:text-2xl font-medium tracking-tight">
                      {cell.value.toLocaleString()}
                    </span>
                    <span className="text-[10px] md:text-xs uppercase tracking-widest text-muted-foreground">
                      {cell.label}
                    </span>
                  </div>
                ))}
              </>
            ))}
          </div>

          <p className="mt-5 text-xs text-muted-foreground border-l-2 border-primary/30 pl-3 leading-relaxed">
            Only 100 false alarms across 61k non-glacier pixels, and 123 missed glaciers out of ~3,460 — a
            deliberately symmetric error profile for monitoring.
          </p>
        </div>

        <div className="glass rounded-xl p-5 md:p-6">
          <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground mb-5">
            SVM performance
          </p>
          <div className="divide-y divide-border">
            {metrics.map((m) => (
              <div key={m.key} className="flex items-baseline justify-between py-3 first:pt-0 last:pb-0">
                <span className="text-sm text-muted-foreground">{m.key}</span>
                <span
                  className={[
                    "font-mono text-xl md:text-2xl font-medium tracking-tight",
                    m.hero ? "text-primary" : "text-foreground",
                  ].join(" ")}
                >
                  {m.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="glass rounded-xl p-5 md:p-6 overflow-hidden">
        <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground mb-4">
          Model comparison · F1 chosen as the primary metric
        </p>
        <div className="overflow-x-auto -mx-5 md:-mx-6 px-5 md:px-6">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="min-w-[180px]">Model</TableHead>
                <TableHead className="text-right">Balanced acc.</TableHead>
                <TableHead className="text-right">F1 (glacier)</TableHead>
                <TableHead className="text-right">Error rate</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {models.map((model) => (
                <TableRow
                  key={model.name}
                  className={model.chosen ? "bg-primary/5" : undefined}
                >
                  <TableCell className={model.chosen ? "text-primary font-medium" : undefined}>
                    <span className="inline-flex items-center gap-2">
                      {model.name}
                      {model.chosen && (
                        <span className="font-mono text-[10px] uppercase tracking-wider text-primary border border-primary/30 rounded-full px-2 py-0.5">
                          chosen
                        </span>
                      )}
                    </span>
                  </TableCell>
                  <TableCell className="text-right font-mono">{model.balancedAcc}</TableCell>
                  <TableCell className="text-right font-mono">{model.f1}</TableCell>
                  <TableCell className="text-right font-mono">{model.error}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
        <p className="mt-4 text-[10px] md:text-xs text-muted-foreground font-mono tracking-wide">
          SVM chosen on precision/recall balance, not F1 alone.
        </p>
      </div>
    </section>
  );
}
