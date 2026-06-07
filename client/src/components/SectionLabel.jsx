/**
 * Small uppercase label used to introduce major public page sections.
 * @param {object} props Component props.
 * @param {React.ReactNode} props.children Label text.
 * @returns {JSX.Element}
 */
export function SectionLabel({ children }) {
  return (
    <div className="section-label">
      <span />
      <strong>{children}</strong>
    </div>
  );
}
