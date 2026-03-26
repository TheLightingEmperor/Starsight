import { motion } from "framer-motion";

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-100px" },
  transition: { duration: 0.6, delay, ease: "easeOut" as const },
});

const platforms = [
  {
    icon: "/icon-chatgpt.svg",
    name: "ChatGPT",
    description:
      "AI-powered conversations are replacing traditional search queries for millions of users daily.",
  },
  {
    icon: "/icon-perplexity.svg",
    name: "Perplexity",
    description:
      "Answer engines synthesize information from across the web, citing sources in real time.",
  },
  {
    icon: "/icon-google.svg",
    name: "Google AI",
    description:
      "AI overviews now appear at the top of search results, reshaping how content is discovered.",
  },
];

export default function SearchChanged() {
  return (
    <section className="pt-52 md:pt-64 pb-6 md:pb-9 px-6 md:px-16 text-center">
      <motion.h2
        {...fadeUp(0)}
        className="text-5xl md:text-7xl lg:text-8xl font-medium tracking-[-2px] mb-6"
      >
        Search has{" "}
        <span className="font-serif italic font-normal">changed.</span>
        <br />
        Have you?
      </motion.h2>

      <motion.p
        {...fadeUp(0.1)}
        className="text-muted-foreground text-lg max-w-2xl mx-auto mb-24"
      >
        The way people find information is fundamentally different. Your content
        strategy needs to evolve with it.
      </motion.p>

      {/* Platform cards */}
      <div className="grid md:grid-cols-3 gap-12 md:gap-8 mb-20 max-w-5xl mx-auto">
        {platforms.map((platform, i) => (
          <motion.div
            key={platform.name}
            {...fadeUp(0.1 + i * 0.1)}
            className="flex flex-col items-center"
          >
            <img
              src={platform.icon}
              alt={platform.name}
              className="w-[200px] h-[200px] mb-6 rounded-3xl"
            />
            <h3 className="font-semibold text-base text-foreground mb-2">
              {platform.name}
            </h3>
            <p className="text-muted-foreground text-sm max-w-xs">
              {platform.description}
            </p>
          </motion.div>
        ))}
      </div>

      <motion.p
        {...fadeUp(0.4)}
        className="text-muted-foreground text-sm text-center"
      >
        If you don&apos;t answer the questions, someone else will.
      </motion.p>
    </section>
  );
}
