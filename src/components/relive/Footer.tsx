import { Dumbbell } from "lucide-react";
export const Footer = () => (
  <footer className="border-t border-border/40 mt-24">
    <div className="container py-12 grid gap-8 md:grid-cols-4">
      <div>
        <div className="flex items-center gap-2 mb-3">
          <div className="h-8 w-8 rounded-lg gradient-primary grid place-items-center"><Dumbbell className="h-4 w-4 text-primary-foreground" /></div>
          <span className="font-display text-lg font-bold">Re<span className="gradient-text">Live</span></span>
        </div>
        <p className="text-sm text-muted-foreground max-w-xs">On-chain escrow for fitness coaching. Book. Train. Release.</p>
      </div>
      {[
        { h: "Product", l: ["Trainers", "Become a Trainer", "Pricing"] },
        { h: "Company", l: ["About", "Careers", "Press"] },
        { h: "Legal", l: ["Terms", "Privacy", "Disputes"] },
      ].map((c) => (
        <div key={c.h}>
          <div className="font-semibold mb-3 text-sm">{c.h}</div>
          <ul className="space-y-2 text-sm text-muted-foreground">
            {c.l.map((x) => <li key={x}><a href="#" className="hover:text-primary-glow transition-colors">{x}</a></li>)}
          </ul>
        </div>
      ))}
    </div>
    <div className="border-t border-border/40 py-6 text-center text-xs text-muted-foreground">
      © 2026 ReLive Labs. Powered by Solana.
    </div>
  </footer>
);
