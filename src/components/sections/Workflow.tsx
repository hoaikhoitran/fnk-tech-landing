import { motion } from "motion/react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { fadeUp, stagger, viewportOnce } from "@/lib/motion";
import { architecturePrinciples } from "@/data/site";

export function Workflow() {
  return (
    <section
      id="quy-trinh"
      className="relative overflow-hidden bg-ink-deep py-24 text-paper lg:py-36"
    >
      <Container className="grid gap-14 lg:grid-cols-[1fr_1fr] lg:gap-20">
        <div className="flex flex-col gap-12">
          <SectionHeading
            eyebrow={architecturePrinciples.eyebrow}
            title={architecturePrinciples.title}
            description={architecturePrinciples.description}
            tone="light"
          />

          {/* Architecture patterns */}
          <motion.div
            variants={stagger(0.06)}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="flex flex-wrap gap-2.5"
          >
            {architecturePrinciples.patterns.map((pattern) => (
              <motion.span
                key={pattern}
                variants={fadeUp}
                className="rounded-full border border-paper/20 px-4 py-2 text-xs font-medium tracking-tight text-paper/70"
              >
                {pattern}
              </motion.span>
            ))}
          </motion.div>
        </div>

        {/* Workflow steps */}
        <Card tone="onDark" className="p-2 sm:p-4">
          <motion.ol
            variants={stagger(0.08)}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="flex flex-col"
          >
            {architecturePrinciples.workflow.map((step, index) => (
              <motion.li
                key={step}
                variants={fadeUp}
                className="flex items-center gap-5 border-b border-paper/10 px-4 py-5 last:border-b-0"
              >
                <span className="font-mono text-xs tabular-nums text-paper/40">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="text-sm tracking-tight text-paper/85 sm:text-base">
                  {step}
                </span>
              </motion.li>
            ))}
          </motion.ol>
        </Card>
      </Container>
    </section>
  );
}
