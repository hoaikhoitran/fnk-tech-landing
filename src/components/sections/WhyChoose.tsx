import { motion } from "motion/react";
import {
  ArrowUpRight,
  Headset,
  Lightbulb,
  Quote,
  TrendingUp,
  Users,
  Wallet,
  Wrench,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { fadeUp, stagger, viewportOnce } from "@/lib/motion";
import { whyChoose, type WhyChooseIcon } from "@/data/site";
import { cn } from "@/lib/utils";

const reasonIcons: Record<WhyChooseIcon, LucideIcon> = {
  cost: Wallet,
  support: Headset,
  maintain: Wrench,
  consult: Lightbulb,
  scale: TrendingUp,
  fit: Users,
};

/** Small mono label with a divider rule, reused for the sub-blocks. */
function BlockLabel({ children }: { children: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={viewportOnce}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="flex items-center gap-4"
    >
      <span className="font-mono text-xs uppercase tracking-[0.3em] text-ink/50">
        {children}
      </span>
      <span className="h-px flex-1 bg-ink/12" />
    </motion.div>
  );
}

export function WhyChoose() {
  return (
    <section id="vi-sao" className="bg-[#f5f5f4] py-24 lg:py-36">
      <Container className="flex flex-col gap-16">
        <SectionHeading
          eyebrow={whyChoose.eyebrow}
          title={whyChoose.title}
          description={whyChoose.description}
          tone="dark"
        />

        {/* Reasons */}
        <motion.div
          variants={stagger(0.06)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {whyChoose.reasons.map((reason) => {
            const Icon = reasonIcons[reason.icon];
            return (
              <motion.div key={reason.title} variants={fadeUp}>
                <Card className="h-full hover:-translate-y-1 hover:border-ink/25 hover:shadow-lg hover:shadow-ink/5">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-ink/12 text-ink">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 text-base font-semibold tracking-tight text-ink">
                    {reason.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink/60">
                    {reason.description}
                  </p>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Trust statements */}
        <div className="flex flex-col gap-8">
          <BlockLabel>Cam kết</BlockLabel>
          <motion.div
            variants={stagger(0.08)}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="grid gap-4 lg:grid-cols-3"
          >
            {whyChoose.trust.map((statement) => (
              <motion.blockquote
                key={statement.slice(0, 24)}
                variants={fadeUp}
                className="flex flex-col gap-4 rounded-2xl border border-ink/10 bg-white p-6"
              >
                <Quote className="h-5 w-5 text-ink/30" />
                <p className="text-pretty text-sm leading-relaxed text-ink/75">
                  {statement}
                </p>
              </motion.blockquote>
            ))}
          </motion.div>
        </div>

        {/* Pricing teaser */}
        <div className="flex flex-col gap-8">
          <BlockLabel>{whyChoose.pricing.label}</BlockLabel>
          <motion.div
            variants={stagger(0.08)}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="grid gap-4 lg:grid-cols-3"
          >
            {whyChoose.pricing.plans.map((plan) => {
              const featured = plan.featured ?? false;
              return (
                <motion.div key={plan.name} variants={fadeUp}>
                  <div
                    className={cn(
                      "flex h-full flex-col gap-5 rounded-2xl border p-7 transition-all duration-300",
                      featured
                        ? "border-transparent bg-ink text-paper shadow-xl shadow-ink/15"
                        : "border-ink/10 bg-white text-ink hover:-translate-y-1 hover:border-ink/25",
                    )}
                  >
                    <span
                      className={cn(
                        "font-mono text-xs uppercase tracking-[0.2em]",
                        featured ? "text-paper/60" : "text-ink/50",
                      )}
                    >
                      {plan.name}
                    </span>

                    <p className="text-xl font-semibold leading-snug tracking-tight sm:text-2xl">
                      {plan.tagline}
                    </p>

                    <p
                      className={cn(
                        "text-sm leading-relaxed",
                        featured ? "text-paper/65" : "text-ink/60",
                      )}
                    >
                      {plan.description}
                    </p>

                    <a
                      href="#gioi-thieu"
                      className={cn(
                        "group mt-auto inline-flex w-fit items-center gap-2 text-sm font-medium tracking-tight transition-colors",
                        featured ? "text-paper hover:text-white" : "text-ink hover:text-ink-soft",
                      )}
                    >
                      {plan.cta}
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>

          <p className="text-sm leading-relaxed text-ink/45">{whyChoose.pricing.note}</p>
        </div>
      </Container>
    </section>
  );
}
