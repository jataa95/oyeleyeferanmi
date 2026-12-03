import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main" className="notfound wrap">
      <p className="eyebrow">404</p>
      <h1 className="h2">
        This wall is <em>still empty.</em>
      </h1>
      <Link className="btn" href="/#collection">
        Back to the collection
      </Link>
    </main>
  );
}
