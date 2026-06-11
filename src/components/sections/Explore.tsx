import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { fadeUp, stagger, viewportOnce } from "@/lib/motion";
import { explore } from "@/data/site";

export function Explore() {
  return (
    <section id="kham-pha" className="bg-paper py-24 lg:py-36">
      <Container className="flex flex-col gap-12">
        <SectionHeading
          eyebrow={explore.eyebrow}
          title={explore.title}
          description={explore.description}
          tone="dark"
        />

        <motion.div
          variants={stagger(0.07)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="flex flex-wrap items-center gap-3"
        >
          {explore.pills.map((pill) => (
            <motion.span
              key={pill}
              variants={fadeUp}
              className="cursor-default rounded-full border border-ink/12 px-5 py-2.5 text-sm tracking-tight text-ink/70 transition-all duration-300 hover:-translate-y-0.5 hover:border-ink/30 hover:text-ink"
            >
              {pill}
            </motion.span>
          ))}

          <motion.a
            variants={fadeUp}
            href="#trien-lam"
            className="group inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-medium tracking-tight text-paper transition-colors duration-300 hover:bg-ink-soft"
          >
            {explore.cta}
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </motion.a>
        </motion.div>
      </Container>
    </section>
  );
}
