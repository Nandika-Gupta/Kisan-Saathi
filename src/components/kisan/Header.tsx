import { Sprout } from "lucide-react";
import { Link } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";

export const Header = () => {
  const { user, signOut } = useAuth();
  return (
    <header className="absolute top-0 left-0 right-0 z-20">
      <div className="container flex items-center justify-between py-6">
        <Link to="/" className="flex items-center gap-2.5 text-primary-foreground">
          <span className="grid place-items-center w-9 h-9 rounded-xl bg-primary-foreground/15 backdrop-blur-md ring-1 ring-primary-foreground/20">
            <Sprout className="w-5 h-5" />
          </span>
          <span className="font-display text-xl font-semibold tracking-tight">Kisan Saathi</span>
        </Link>
        <nav className="hidden md:flex items-center gap-8 text-sm text-primary-foreground/80">
          <a href="#recommend" className="hover:text-primary-foreground transition-colors">Recommend</a>
          <a href="#alerts" className="hover:text-primary-foreground transition-colors">Alerts</a>
          <a href="#market" className="hover:text-primary-foreground transition-colors">Market</a>
        </nav>
        {user ? (
          <button onClick={signOut} className="text-sm px-4 py-2 rounded-full bg-primary-foreground text-primary font-medium hover:bg-primary-foreground/90 transition-colors">
            Sign out
          </button>
        ) : (
          <Link to="/auth" className="text-sm px-4 py-2 rounded-full bg-primary-foreground text-primary font-medium hover:bg-primary-foreground/90 transition-colors">
            Sign in
          </Link>
        )}
      </div>
    </header>
  );
};