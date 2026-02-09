import { Link } from "@tanstack/react-router";
import { Button } from "./ui/button";

export function AuthNav() {
  return (
    <nav className="flex gap-4 p-4 border-b">
      <Link to="/" className="font-semibold">
        Invoice App
      </Link>
      <div className="ml-auto flex gap-2">
        <Link to="/login">
          <Button variant="outline">Login</Button>
        </Link>
        <Link to="/signup">
          <Button>Sign Up</Button>
        </Link>
      </div>
    </nav>
  );
}
