export default function ProjectLinks({ links, className = 'plinks' }) {
  if (!links?.length) return <p className="mono plinks__none">Files not uploaded</p>;
  return (
    <ul className={className}>
      {links.map(l => (
        <li key={l.url + l.label}>
          <a href={l.url} target={l.url.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
            {l.label} <span aria-hidden="true">↗</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
