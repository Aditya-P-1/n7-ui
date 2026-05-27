interface SolutionCardProps {
  title: string;
  description: string;
}

export default function SolutionCard({
  title,
  description,
}: SolutionCardProps) {
  return (
    <div className="max-w-[320px]">
      <div className="mb-6 h-12 w-12 rounded-full border border-white/20" />

      <h3 className="text-3xl font-medium text-white">{title}</h3>

      <p className="mt-6 text-lg leading-relaxed text-white/50">
        {description}
      </p>

      <button className="mt-8 inline-flex items-center justify-center text-center text-sm uppercase tracking-wider text-blue-400 transition hover:text-blue-300">
        Learn More →
      </button>
    </div>
  );
}
