const LATIN = /([A-Za-z][A-Za-z0-9.+/-]*)/g;

/** Isolate Latin tokens so they keep their order inside Persian (RTL) copy. */
export default function BidiText({ text }: { text: string }) {
  const parts = text.split(LATIN);
  return parts.map((part, index) => {
    if (!part) return null;
    if (/^[A-Za-z]/.test(part)) {
      return <bdi key={index}>{part}</bdi>;
    }
    return <span key={index}>{part}</span>;
  });
}
