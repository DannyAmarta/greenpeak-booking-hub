import { Link } from "react-router-dom";
import { Navbar } from "@/components/relive/Navbar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dumbbell } from "lucide-react";
import { toast } from "sonner";
import { WalletButton } from "@/components/relive/WalletButton";

const Login = () => (
  <div className="min-h-screen flex flex-col">
    <Navbar />
    <div className="flex-1 container grid lg:grid-cols-2 gap-12 items-center py-12">
      <div className="hidden lg:block animate-fade-in-up">
        <div className="h-14 w-14 rounded-2xl gradient-primary grid place-items-center shadow-glow mb-6">
          <Dumbbell className="h-7 w-7 text-primary-foreground" />
        </div>
        <h1 className="font-display text-5xl font-bold leading-tight mb-4">Welcome back to<br /><span className="gradient-text">ReLive</span></h1>
        <p className="text-lg text-muted-foreground max-w-md">Your coaches, your bookings, your on-chain escrow — all in one place.</p>
      </div>
      <div className="glass-card p-8 md:p-10 w-full max-w-md mx-auto animate-scale-in">
        <h2 className="font-display text-3xl font-bold mb-2">Sign in</h2>
        <p className="text-muted-foreground text-sm mb-6">Use email or connect your wallet.</p>
        <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); toast.success("Signed in"); }}>
          <div className="space-y-2"><Label>Email</Label><Input type="email" required placeholder="you@domain.com" /></div>
          <div className="space-y-2"><Label>Password</Label><Input type="password" required placeholder="••••••••" /></div>
          <Button type="submit" variant="hero" size="lg" className="w-full">Sign in</Button>
        </form>
        <div className="flex items-center gap-3 my-6 text-xs text-muted-foreground">
          <div className="flex-1 h-px bg-border" /> OR <div className="flex-1 h-px bg-border" />
        </div>
        <WalletButton />
        <p className="text-sm text-muted-foreground text-center mt-6">
          No account? <Link to="/register" className="text-primary-glow hover:underline">Create one</Link>
        </p>
      </div>
    </div>
  </div>
);
export default Login;
