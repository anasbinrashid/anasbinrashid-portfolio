import type { Metadata } from "next";
import Link from "next/link";
import { profile } from "@/lib/data";

export const metadata: Metadata = {
  title: `404 — Not Found | ${profile.name}`,
};

export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center px-6">
      <div className="w-full max-w-xl">
        <div className="inline-flex items-center gap-2 bg-card/80 border border-border rounded-t-lg px-4 py-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-red-500/70" />
          <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/70" />
          <span className="w-2.5 h-2.5 rounded-full bg-green-500/70" />
          <span className="text-muted-foreground font-mono text-xs ml-2">anas@portfolio:~</span>
        </div>
        <div className="bg-card/60 border border-t-0 border-border rounded-b-lg rounded-tr-lg p-6 font-mono text-sm space-y-2">
          <p className="text-muted-foreground">
            <span className="text-primary">$</span> cd ./this-page
          </p>
          <p className="text-red-400/90">bash: cd: ./this-page: No such file or directory</p>
          <p className="text-muted-foreground">
            <span className="text-primary">$</span> echo $?
          </p>
          <p className="text-foreground text-5xl font-bold py-4">404</p>
          <p className="text-muted-foreground/70">{"// The page you're looking for doesn't exist or has moved."}</p>
          <div className="pt-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-primary border border-primary px-6 py-3 rounded-lg hover:bg-primary/10 transition-colors"
            >
              cd ~ <span aria-hidden="true">→</span> home
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
