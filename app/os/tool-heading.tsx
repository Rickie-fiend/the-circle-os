import './tool-heading.css';

export function ToolHeading({ children }: { children: string }) {
  return <h2 className="os-tool-heading">{children}</h2>;
}
