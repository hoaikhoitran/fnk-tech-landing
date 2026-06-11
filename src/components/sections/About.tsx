import { motion } from "motion/react";
import {
  AppWindow,
  Building2,
  CalendarClock,
  LayoutDashboard,
  Rocket,
  Server,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { fadeUp, stagger, viewportOnce } from "@/lib/motion";
import { aboutContent, services, type ServiceIcon } from "@/data/site";

const serviceIcons: Record<ServiceIcon, LucideIcon> = {
  landing: Rocket,
  businessSite: Building2,
  booking: CalendarClock,
  internal: LayoutDashboard,
  webapp: AppWindow,
  backend: Server,
};

export function About() {
  return (
    <section
      id="ve-chung-toi"
      className="relative overflow-hidden bg-ink-deep py-24 text-paper lg:py-36"
    >
      <Container className="flex flex-col gap-16">
        {/* Profile intro */}
        <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <SectionHeading
            eyebrow={aboutContent.eyebrow}
            title={aboutContent.title}
            description={aboutContent.lead}
            tone="light"
          />

          <motion.div
            variants={stagger(0.1)}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="flex flex-col gap-5 lg:pt-2"
          >
            {aboutContent.paragraphs.map((paragraph) => (
              <motion.p
                key={paragraph.slice(0, 32)}
                variants={fadeUp}
                className="text-pretty text-sm leading-relaxed text-paper/60 sm:text-base"
              >
                {paragraph}
              </motion.p>
            ))}
          </motion.div>
        </div>

        {/* Services */}
        <div className="flex flex-col gap-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportOnce}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center gap-4"
          >
            <span className="font-mono text-xs uppercase tracking-[0.3em] text-paper/50">
              Dịch vụ
            </span>
            <span className="h-px flex-1 bg-paper/15" />
          </motion.div>

          <motion.div
            variants={stagger(0.06)}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
          >
            {services.map((service) => {
              const Icon = serviceIcons[service.icon];
              return (
                <motion.div key={service.title} variants={fadeUp}>
                  <Card
                    tone="onDark"
                    className="h-full hover:-translate-y-1 hover:border-paper/30"
                  >
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-paper/15 text-paper">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="mt-5 text-base font-semibold tracking-tight text-paper">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-paper/55">
                      {service.description}
                    </p>
                  </Card>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
