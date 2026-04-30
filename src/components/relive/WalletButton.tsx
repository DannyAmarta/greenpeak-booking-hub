import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Wallet, Check } from "lucide-react";
import { toast } from "sonner";

const wallets = [
  { id: "phantom", name: "Phantom", hint: "Most popular Solana wallet", color: "from-[#AB9FF2] to-[#534BB1]" },
  { id: "solflare", name: "Solflare", hint: "Web + mobile friendly", color: "from-[#FFBB33] to-[#FC7D00]" },
  { id: "backpack", name: "Backpack", hint: "xNFT native wallet", color: "from-[#E33E3F] to-[#B91C1C]" },
];

export const WalletButton = () => {
  const [open, setOpen] = useState(false);
  const [connected, setConnected] = useState<string | null>(null);

  const connect = (id: string, name: string) => {
    setTimeout(() => {
      setConnected("7nF3qL...aQ2r");
      setOpen(false);
      toast.success(`${name} connected`, { description: "Wallet 7nF3qL...aQ2r ready" });
    }, 600);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="hero" size="sm" className="gap-2">
          <Wallet className="h-4 w-4" />
          {connected ? connected : "Connect Wallet"}
        </Button>
      </DialogTrigger>
      <DialogContent className="glass-card border-border/60">
        <DialogHeader>
          <DialogTitle className="font-display text-2xl">Connect a Solana wallet</DialogTitle>
          <DialogDescription>Deposits and payouts settle on-chain in USDC.</DialogDescription>
        </DialogHeader>
        <div className="grid gap-3 mt-2">
          {wallets.map((w) => (
            <button
              key={w.id}
              onClick={() => connect(w.id, w.name)}
              className="group flex items-center gap-4 p-4 rounded-xl border border-border/60 bg-secondary/40 hover:bg-secondary/70 hover:border-primary-glow/40 transition-all"
            >
              <div className={`h-10 w-10 rounded-lg bg-gradient-to-br ${w.color} grid place-items-center shadow-elegant`}>
                <Wallet className="h-5 w-5 text-white" />
              </div>
              <div className="text-left flex-1">
                <div className="font-semibold">{w.name}</div>
                <div className="text-xs text-muted-foreground">{w.hint}</div>
              </div>
              <Check className="h-5 w-5 text-primary-glow opacity-0 group-hover:opacity-100 transition-opacity" />
            </button>
          ))}
        </div>
        <p className="text-xs text-muted-foreground text-center pt-2">
          By connecting, you agree to ReLive's Terms & the Solana transaction signing flow.
        </p>
      </DialogContent>
    </Dialog>
  );
};
