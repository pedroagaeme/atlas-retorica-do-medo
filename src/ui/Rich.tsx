/** Text with **bold** and *italic*. */
export default function Rich({ children }: { children: string }) {
  return children.split(/(\*\*.+?\*\*|\*.+?\*)/).map((part, i) => {
    if (part.startsWith('**')) return <strong key={i}>{part.slice(2, -2)}</strong>;
    if (part.startsWith('*') && part.length > 2) return <em key={i}>{part.slice(1, -1)}</em>;
    return part;
  });
}
