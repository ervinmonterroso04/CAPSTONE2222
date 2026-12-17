import { Link } from "react-router";

/** Prev / page numbers / Next links that set ?page= in the URL. */
export default function Pagination({ page, totalPages, basePath = "" }) {
  if (totalPages <= 1) return null;
  const href = (p) => `${basePath}?page=${p}`;
  return (
    <nav className="pagination" aria-label="Pages">
      {page > 1 ? <Link to={href(page - 1)}>‹ Prev</Link> : <span className="disabled">‹ Prev</span>}
      {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) =>
        p === page ? (
          <span key={p} className="current" aria-current="page">{p}</span>
        ) : (
          <Link key={p} to={href(p)}>{p}</Link>
        ),
      )}
      {page < totalPages ? <Link to={href(page + 1)}>Next ›</Link> : <span className="disabled">Next ›</span>}
    </nav>
  );
}
