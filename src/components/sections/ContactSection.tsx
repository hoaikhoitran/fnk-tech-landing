import { motion } from "motion/react";
import { Github, Instagram, Mail, MessageSquare, Phone } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { MuseumEmblem } from "@/components/brand/MuseumEmblem";
import { fadeUp, stagger, viewportOnce } from "@/lib/motion";
import { contact, contactSection } from "@/data/site";

export function ContactSection() {
  return (
    <section
      id="gioi-thieu"
      className="relative overflow-hidden bg-ink-deep py-24 text-paper lg:py-36"
    >
      <Container className="flex flex-col items-center gap-12 text-center">
        {/* Animated museum emblem */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={viewportOnce}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="w-40 text-paper/90 sm:w-48"
        >
          <MuseumEmblem />
        </motion.div>

        <motion.div
          variants={stagger(0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="flex max-w-2xl flex-col items-center gap-5"
        >
          <motion.span
            variants={fadeUp}
            className="font-mono text-xs uppercase tracking-[0.3em] text-paper/50"
          >
            {contactSection.eyebrow}
          </motion.span>
          <motion.h2
            variants={fadeUp}
            className="text-balance text-4xl font-semibold leading-[1.05] tracking-display sm:text-5xl lg:text-6xl"
          >
            {contactSection.title}
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="text-pretty text-base leading-relaxed text-paper/60 sm:text-lg"
          >
            {contactSection.description}
          </motion.p>
        </motion.div>

        <motion.div
          variants={stagger(0.08, 0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="flex flex-wrap items-center justify-center gap-3"
        >
          <motion.div variants={fadeUp}>
            <Button href={contact.github} variant="light" external>
              <Github className="h-4 w-4" />
              GitHub
            </Button>
          </motion.div>
          <motion.div variants={fadeUp}>
            <Button href={`mailto:${contact.email}`} variant="outlineLight">
              <Mail className="h-4 w-4" />
              Gửi email
            </Button>
          </motion.div>
          <motion.div variants={fadeUp}>
            <Button href={`tel:${contact.phone}`} variant="outlineLight">
              <Phone className="h-4 w-4" />
              Gọi điện
            </Button>
          </motion.div>
          <motion.div variants={fadeUp}>
            <Button href={contact.zalo} variant="outlineLight" external>
              <MessageSquare className="h-4 w-4" />
              Zalo
            </Button>
          </motion.div>
          <motion.div variants={fadeUp}>
            <Button href={contact.instagram} variant="outlineLight" external>
              <Instagram className="h-4 w-4" />
              Instagram
            </Button>
          </motion.div>
        </motion.div>

        {/* Direct contact details */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={viewportOnce}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex flex-col items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-paper/45 sm:flex-row sm:gap-6"
        >
          <a
            href={`mailto:${contact.email}`}
            className="transition-colors hover:text-paper/80"
          >
            {contact.email}
          </a>
          <span className="hidden h-1 w-1 rounded-full bg-paper/30 sm:block" />
          <a
            href={`tel:${contact.phone}`}
            className="transition-colors hover:text-paper/80"
          >
            {contact.phoneDisplay}
          </a>
        </motion.div>
      </Container>
    </section>
  );
}
