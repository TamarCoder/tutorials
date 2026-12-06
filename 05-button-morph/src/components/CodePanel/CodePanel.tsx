import styles from './CodePanel.module.scss';
import { tokenizeLine, type Language } from './tokenizeLine';

type CodePanelProps = {
  fileName: string;
  language: Language;
  lines: readonly string[];
};

export default function CodePanel({ fileName, language, lines }: CodePanelProps) {
  return (
    <figure className={styles.panel}>
      <figcaption className={styles.bar}>
        <span className={styles.dots} aria-hidden="true" />
        <span className={styles.file}>{fileName}</span>
      </figcaption>
      <pre className={styles.code}>
        {lines.map((line, lineIndex) => (
          <code key={lineIndex} className={styles.line}>
            {tokenizeLine(line, language).map((token, tokenIndex) => (
              <span key={tokenIndex} className={styles[token.kind]}>
                {token.text}
              </span>
            ))}
          </code>
        ))}
      </pre>
    </figure>
  );
}
