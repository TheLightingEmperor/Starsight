import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";

const paragraph1 =
  "We're building a space where curiosity meets clarity — where readers find depth, writers find reach, and every newsletter becomes a conversation worth having.";
const paragraph2 =
  "A platform where content, community, and insight flow together — with less noise, less friction, and more meaning for everyone involved.";

const highlightWords1 = new Set(["curiosity", "meets", "clarity"]);

function Word({
  word,
  range,
  progress,
  highlight,
}: {
  word: string;
  range: [number, number];
  progress: MotionValue<number>;
  highlight?: boolean;
}) {
  const opacity = useTransform(progress, range, [0.15, 1]);
  return (
    <motion.span
      style={{ opacity }}
      className={`inline-block mr-[0.25em] ${
        highlight ? "text-foreground" : ""
      }`}
    >
      {word}
    </motion.span>
  );
}

function AnimatedParagraph({
  text,
  progress,
  highlightWords,
  className,
}: {
  text: string;
  progress: MotionValue<number>;
  highlightWords?: Set<string>;
  className?: string;
}) {
  const words = text.split(" ");
  return (
    <p className={className} style={{ color: "var(--hero-subtitle)" }}>
      {words.map((word, i) => {
        const start = i / words.length;
        const end = start + 1 / words.length;
        const cleanWord = word.replace(/[^a-zA-Z]/g, "").toLowerCase();
        return (
          <Word
            key={i}
            word={word}
            range={[start, end]}
            progress={progress}
            highlight={highlightWords?.has(cleanWord)}
          />
        );
      })}
    </p>
  );
}

export default function Mission() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.8", "end 0.2"],
  });

  const p1Progress = useTransform(scrollYProgress, [0, 0.5], [0, 1]);
  const p2Progress = useTransform(scrollYProgress, [0.5, 1], [0, 1]);

  return (
    <section ref={containerRef} className="pt-0 pb-32 md:pb-44 px-6 md:px-16">
      {/* Video */}
      <div className="flex justify-center mb-20">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full max-w-[800px] aspect-square object-cover rounded-2xl"
        >
          <source
            src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260325_132944_a0d124bb-eaa1-4082-aa30-2310efb42b4b.mp4"
            type="video/mp4"
          />
        </video>
      </div>

      {/* Scroll-driven text */}
      <div className="max-w-4xl mx-auto">
        <AnimatedParagraph
          text={paragraph1}
          progress={p1Progress}
          highlightWords={highlightWords1}
          className="text-2xl md:text-4xl lg:text-5xl font-medium tracking-[-1px] leading-tight"
        />
        <AnimatedParagraph
          text={paragraph2}
          progress={p2Progress}
          className="text-xl md:text-2xl lg:text-3xl font-medium mt-10 leading-tight"
        />
      </div>
    </section>
  );
}
