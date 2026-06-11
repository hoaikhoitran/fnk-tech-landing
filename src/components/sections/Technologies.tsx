import { motion } from "motion/react";
import { Boxes, Code2, Network, Server, Sparkles, Wrench } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { fadeUp, stagger, viewportOnce } from "@/lib/motion";
import { technologies, type TechGroupIcon } from "@/data/site";

const groupIcons: Record<TechGroupIcon, LucideIcon> = {
  frontend: Code2,
  backend: Server,
  backendArch: Network,
  ui: Sparkles,
  architecture: Boxes,
  tools: Wrench,
};

export function Technologies() {
  return (
    <section id="cong-nghe" className="bg-paper py-24 lg:py-36">
      <Container className="flex flex-col gap-14">
        <SectionHeading
          eyebrow="Bộ công cụ"
          title="Công nghệ tôi sử dụng"
          description="Một hệ công cụ frontend và backend hiện đại để xây dựng sản phẩm nhanh, ổn định và dễ mở rộng."
          tone="dark"
        />

        <motion.div
          variants={stagger(0.08)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {technologies.map((group) => {
            const Icon = groupIcons[group.icon];
            return (
              <motion.div key={group.label} variants={fadeUp}>
                <Card className="h-full hover:-translate-y-1 hover:border-ink/25 hover:shadow-lg hover:shadow-ink/5">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-ink/12 text-ink">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-ink/55">
                      {group.label}
                    </h3>
                  </div>

                  <ul className="mt-5 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="rounded-full border border-ink/12 px-3.5 py-1.5 text-sm tracking-tight text-ink/75"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>
      </Container>
    </section>
  );
}
