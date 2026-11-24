// One clear table on desktop; on phones each row becomes a labelled card.
export default function ProjectTable({ items }) {
  return (
    <div className="ptable-wrap">
      <table className="ptable">
        <thead>
          <tr>
            <th className="c-no">No.</th>
            <th>Project</th>
            <th>Owner</th>
            <th>Contractor</th>
            <th>Size × Length</th>
            <th>Location</th>
            <th>Year</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {items.map((p, k) => (
            <tr key={p.client + p.title + p.size}>
              <td className="c-no">{String(k + 1).padStart(2, '0')}</td>
              <td className="c-title">{p.title}</td>
              <td data-label="Owner" className="c-owner">{p.owner}</td>
              <td data-label="Contractor">{p.client}</td>
              <td data-label="Size × Length" className="c-size">
                {p.size.split(', ').map((s) => <span key={s}>{s}</span>)}
              </td>
              <td data-label="Location">{p.location}</td>
              <td data-label="Year" className="c-year">{p.year}</td>
              <td data-label="Status">
                <span className={`badge ${p.status === 'Ongoing' ? 'on' : ''}`}>{p.status}</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
