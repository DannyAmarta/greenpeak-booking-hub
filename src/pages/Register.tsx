import { Link } from "react-router-dom";
import { Navbar } from "@/components/relive/Navbar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dumbbell, Check } from "lucide-react";
import { toast } from "sonner";
import { WalletButton } from "@/components/relive/WalletButton";

const perks = ["On-chain escrow protection", "Vetted pro trainers", "No subscription fees", "Instant USDC payouts"];

const Register = () => (
  <div className="min-h-screen flex flex-col">
    <Navbar />
    <div className="flex-1 container grid lg:grid-cols-2 gap-12 items-center py-12">
      <div className="hidden lg:block animate-fade-in-up">
        <div className="h-14 w-14 rounded-2xl gradient-primary grid place-items-center shadow-glow mb-6">
          <Dumbbell className="h-7 w-7 text-primary-foreground" />
        </div>
        <h1 className="font-display text-5xl font-bold leading-tight mb-4">Join <span className="gradient-text">ReLive</span></h1>
        <p className="text-lg text-muted-foreground max-w-md mb-6">Book world-class coaching with the peace of on-chain escrow.</p>
        <ul className="space-y-3">
          {perks.map((p) => (
            <li key={p} className="flex items-center gap-3 text-sm">
              <div className="h-6 w-6 rounded-full bg-primary/15 grid place-items-center"><Check className="h-3.5 w-3.5 text-primary-glow" /></div>
              {p}
            </li>
          ))}
        </ul>
      </div>
      <div className="glass-card p-8 md:p-10 w-full max-w-md mx-auto animate-scale-in">
        <h2 className="font-display text-3xl font-bold mb-2">Create account</h2>
        <p className="text-muted-foreground text-sm mb-6">Start in seconds. Upgrade to trainer anytime.</p>
        <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); toast.success("Account created"); }}>
          <div className="space-y-2"><Label>Full name</Label><Input required placeholder="Jane Doe" /></div>
          <div className="space-y-2"><Label>Email</Label><Input type="email" required placeholder="you@domain.com" /></div>
          <div className="space-y-2"><Label>Password</Label><Input type="password" required placeholder="At least 8 characters" /></div>
          <Button type="submit" variant="hero" size="lg" className="w-full">Create account</Button>
        </form>
        <div className="flex items-center gap-3 my-6 text-xs text-muted-foreground">
          <div className="flex-1 h-px bg-border" /> OR <div className="flex-1 h-px bg-border" />
        </div>
        <WalletButton />
        <p className="text-sm text-muted-foreground text-center mt-6">
          Have an account? <Link to="/login" className="text-primary-glow hover:underline">Sign in</Link>
        </p>
      </div>
    </div>
  </div>
);
export default Register;
