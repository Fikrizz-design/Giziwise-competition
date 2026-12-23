export default function Template({ children }: { children: React.ReactNode }) {
  return <><div className="wipe" aria-hidden="true" /><div className="route">{children}</div></>;
}
