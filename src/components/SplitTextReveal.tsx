import { type ElementType } from 'react';

interface SplitTextRevealProps {
  text: string;
  as?: ElementType;
  className?: string;
  wordClassName?: string;
  dataAttr?: string;
}

/**
 * Splits a headline or editorial phrase into masked word spans for
 * GSAP word-by-word entrance choreography without external plugins.
 */
export function SplitTextReveal({
  text,
  as: Tag = 'h2',
  className = '',
  wordClassName = '',
  dataAttr = 'data-word-reveal',
}: SplitTextRevealProps) {
  const words = text.split(' ');
  const attrProps = { [dataAttr]: true };

  return (
    <Tag className={className}>
      {words.map((word, idx) => (
        <span
          key={`${word}-${idx}`}
          className="inline-block overflow-hidden align-bottom pb-[0.06em] mr-[0.26em] last:mr-0"
        >
          <span
            {...attrProps}
            className={`inline-block will-change-transform ${wordClassName}`}
          >
            {word}
          </span>
        </span>
      ))}
    </Tag>
  );
}

