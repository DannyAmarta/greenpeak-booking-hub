import { useState } from "react";
import { Navbar } from "@/components/relive/Navbar";
import { Footer } from "@/components/relive/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Sparkles, Shield, Wallet, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";

const Upgrade = () => {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    displayName: "", headline: "", bio: "", location: "",
    specialties: "", certifications: "",
    walletAddress: "", payoutAta: "",
  });
  const update = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [k]: e.target.value });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Application submitted", { description: "We'll review within 24 hours." });
    setStep(3);
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="container py-12 max-w-3xl">
        <div className="text-center mb-10 animate-fade-in-up">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-sm mb-4">
            <Sparkles className="h-3.5 w-3.5 text-primary-glow" />
            <span className="text-muted-foreground">Trainer Onboarding</span>
          </div>
          <h1 className="font-display text-4xl md:text-5xl font-bold">Upgrade to <span className="gradient-text">Trainer</span></h1>
          <p className="text-muted-foreground mt-3 max-w-xl mx-auto">Set up your profile and on-chain payout wallet. Start earning in USDC with zero chargebacks.</p>
        </div>

        <div className="flex items-center justify-center gap-2 mb-8">
          {[1, 2, 3].map((n) => (
            <div key={n} className={`h-2 w-12 rounded-full transition-all ${n <= step ? "gradient-primary" : "bg-secondary"}`} />
          ))}
        </div>

        {step < 3 ? (
          <form onSubmit={submit} className="glass-card p-6 md:p-8 space-y-6 animate-fade-in-up">
            {step === 1 && (
              <>
                <h2 className="font-display text-2xl font-bold">Profile</h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2"><Label>Display name</Label><Input required value={form.displayName} onChange={update("displayName")} placeholder="Maya Carter" /></div>
                  <div className="space-y-2"><Label>Location</Label><Input required value={form.location} onChange={update("location")} placeholder="Austin, TX" /></div>
                </div>
                <div className="space-y-2"><Label>Headline</Label><Input required value={form.headline} onChange={update("headline")} placeholder="Strength & Conditioning Coach" /></div>
                <div className="space-y-2"><Label>Bio</Label><Textarea rows={4} required value={form.bio} onChange={update("bio")} placeholder="Tell clients about your approach, experience, results…" /></div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2"><Label>Specialties (comma separated)</Label><Input value={form.specialties} onChange={update("specialties")} placeholder="Strength, Nutrition, Hypertrophy" /></div>
                  <div className="space-y-2"><Label>Certifications</Label><Input value={form.certifications} onChange={update("certifications")} placeholder="NSCA CSCS, FMS L2" /></div>
                </div>
                <div className="flex justify-end">
                  <Button type="button" variant="hero" size="lg" onClick={() => setStep(2)}>Continue</Button>
                </div>
              </>
            )}
            {step === 2 && (
              <>
                <div>
                  <h2 className="font-display text-2xl font-bold flex items-center gap-2"><Wallet className="h-6 w-6 text-primary-glow" /> Payout setup</h2>
                  <p className="text-muted-foreground text-sm mt-1">Funds are released directly to your Solana wallet. Make sure these addresses are correct — they can't be changed without verification.</p>
                </div>
                <div className="space-y-2">
                  <Label>Solana wallet address</Label>
                  <Input required value={form.walletAddress} onChange={update("walletAddress")} placeholder="7nF3qL8k…aQ2r" className="font-mono" />
                  <p className="text-xs text-muted-foreground">The public key that identifies your ReLive trainer account.</p>
                </div>
                <div className="space-y-2">
                  <Label>USDC payout ATA</Label>
                  <Input required value={form.payoutAta} onChange={update("payoutAta")} placeholder="9kLm2pQ…pZ4t" className="font-mono" />
                  <p className="text-xs text-muted-foreground">Your Associated Token Account for USDC. Not sure? We'll auto-derive it from your wallet.</p>
                </div>
                <div className="flex items-start gap-2 p-3 rounded-xl bg-primary/5 border border-primary/20 text-xs text-muted-foreground">
                  <Shield className="h-4 w-4 text-primary-glow shrink-0 mt-0.5" />
                  ReLive never holds custody of your funds. All escrow & payouts are handled by a public Solana program.
                </div>
                <div className="flex justify-between">
                  <Button type="button" variant="ghost" onClick={() => setStep(1)}>Back</Button>
                  <Button type="submit" variant="hero" size="lg">Submit application</Button>
                </div>
              </>
            )}
          </form>
        ) : (
          <div className="glass-card p-10 text-center space-y-4 animate-scale-in">
            <div className="h-16 w-16 mx-auto rounded-full bg-success/20 grid place-items-center">
              <CheckCircle2 className="h-8 w-8 text-success" />
            </div>
            <h2 className="font-display text-3xl font-bold">You're in the pipeline</h2>
            <p className="text-muted-foreground max-w-md mx-auto">We'll verify your credentials and get back within 24 hours. Meanwhile, you can preview your trainer profile.</p>
            <Button variant="hero" size="lg">Preview profile</Button>
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
};

export default Upgrade;
