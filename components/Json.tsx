type Val = string | string[];

// Renders an object as a small JSON file: keys in the accent colour, values in plain text.
export function Json({ data, label }: { data: Record<string, Val>; label: string }) {
  const entries = Object.entries(data);
  return (
    <pre className="code" aria-label={label}>
      {'{\n'}
      {entries.map(([k, v], i) => (
        <span key={k}>
          {'  '}
          <span className="code-key">&quot;{k}&quot;</span>
          {': '}
          {Array.isArray(v) ? `[\n${v.map((x) => `    "${x}"`).join(',\n')}\n  ]` : `"${v}"`}
          {i < entries.length - 1 ? ',\n' : '\n'}
        </span>
      ))}
      {'}'}
    </pre>
  );
}
