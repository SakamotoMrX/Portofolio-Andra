import Link from "next/link";

export default function NotFound() {
  return (
    <div className="home">
      <section className="top">
        <div className="wrap">
          <h1>Page not found</h1>
          <p className="lead">The page you&rsquo;re looking for doesn&rsquo;t exist or has been moved.</p>
          <div className="actions">
            <Link className="btn" href="/">
              Back to home
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
