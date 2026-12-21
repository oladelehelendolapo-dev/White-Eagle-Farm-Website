import { Link } from "react-router-dom";
import { useSeo } from "../lib/useSeo";

export default function NotFound() {
  useSeo("Page not found | White Eagle", "The page you are looking for could not be found.");
  return (
    <section className="section">
      <div className="container-x text-center">
        <p className="eyebrow justify-center">404</p>
        <h1 className="h-section">This page could not be found</h1>
        <p className="mt-3 text-charcoal-700">It may have moved or the link may be incorrect.</p>
        <Link to="/" className="btn-primary mt-7">Back to Home</Link>
      </div>
    </section>
  );
}
