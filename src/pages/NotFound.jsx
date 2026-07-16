import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6">
      <h1 className="text-7xl font-bold text-primary">404</h1>

      <h2 className="text-3xl font-semibold">
        Page Not Found
      </h2>

      <Link
        to="/"
        className="rounded-lg bg-primary px-6 py-3 text-white transition hover:opacity-90"
      >
        Go Back Home
      </Link>
    </div>
  );
};

export default NotFound;