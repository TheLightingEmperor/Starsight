import { motion } from "framer-motion";

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-100px" },
  transition: { duration: 0.6, delay, ease: "easeOut" as const },
});

const features = [
  {
    title: "Curated Feed",
    description:
      "A personalized stream of newsletters and articles chosen for depth, not clicks.",
  },
  {
    title: "Writer Tools",
    description:
      "Analytics, formatting, and distribution tools built for serious writers.",
  },
  {
    title: "Community",
    description:
      "Engage with readers and fellow writers in meaningful conversations.",
  },
  {
    title: "Distribution",
    description:
      "Reach the right audience through intelligent recommendation and search.",
  },
];

export default function Solution() {
  return (
    <section className="py-32 md:py-44 px-6 md:px-16 border-t border-border/30">
      <div className="max-w-6xl mx-auto">
        <motion.p
          {...fadeUp(0)}
          className="text-xs tracking-[3px] uppercase text-muted-foreground mb-6"
        >
          SOLUTION
        </motion.p>

        <motion.h2
          {...fadeUp(0.1)}
          className="text-4xl md:text-6xl font-medium tracking-[-2px] mb-16"
        >
          The platform for{" "}
          <span className="font-serif italic font-normal">meaningful</span>{" "}
          content
        </motion.h2>

        {/* Video */}
        <motion.div {...fadeUp(0.2)} className="mb-20">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full rounded-2xl aspect-[3/1] object-cover"
          >
            <source
              src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260325_125119_8e5ae31c-0021-4396-bc08-f7aebeb877a2.mp4"
              type="video/mp4"
            />
          </video>
        </motion.div>

        {/* Features grid */}
        <div className="grid md:grid-cols-4 gap-8">
          {features.map((feature, i) => (
            <motion.div key={feature.title} {...fadeUp(0.1 + i * 0.1)}>
              <h3 className="font-semibold text-base text-foreground mb-2">
                {feature.title}
              </h3>
              <p className="text-muted-foreground text-sm">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
