import Link from "next/link";

export default function NotFound() {
  return (
    <main className="not-found">
      <p className="not-found__code">404</p>
      <h1 className="not-found__title">
        This page was <em>not meant to be.</em>
      </h1>
      <p className="not-found__quote">
        But everything is worth trying, so try the front page instead.
      </p>
      <Link href="/" className="btn-primary">
        Back to the beginning
      </Link>
    </main>
  );
}
