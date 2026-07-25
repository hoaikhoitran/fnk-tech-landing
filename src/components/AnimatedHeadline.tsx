interface AnimatedHeadlineProps {
  text: string;
  className?: string;
}

/**
 * Splits text into words and reveals them one by one (fade + rise + blur
 * settle), each delayed 0.05s after the previous — matches the reference's
 * imperative word-reveal, done declaratively instead of via
 * document.createElement.
 */
export function AnimatedHeadline({ text, className }: AnimatedHeadlineProps) {
  const words = text.split(" ");
  return (
    <h1 className={className}>
      {words.map((word, index) => (
        <span key={`${index}-${word}`} className="word-reveal" style={{ animationDelay: `${1 + index * 0.05}s` }}>
          {word}
        </span>
      ))}
    </h1>
  );
}
