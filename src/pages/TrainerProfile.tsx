import { useParams, Link } from "react-router-dom";
import { Navbar } from "@/components/relive/Navbar";
import { Footer } from "@/components/relive/Footer";
import { trainers, type TrainerService } from "@/lib/mockData";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Star, MapPin, Award, Clock, CheckCircle2, Shield, ArrowLeft, Coins } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

const TrainerProfile = () => {
  const { id } = useParams();
  const trainer = trainers.find((t) => t.id === id) ?? trainers[0];
  const [selected, setSelected] = useState<TrainerService | null>(null);
  const [step, setStep] = useState<"details" | "confirm" | "done">("details");

  const book = () => {
    setStep("confirm");
    setTimeout(() => {
      setStep("done");
      toast.success("Booking created", { description: `${selected?.title} — escrow deposited` });
    }, 1500);
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="container py-8">
        <Link to="/trainers" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-6">
          <ArrowLeft className="h-4 w-4" /> Back to marketplace
        </Link>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left */}
          <div className="lg:col-span-2 space-y-6">
            <div className="glass-card overflow-hidden animate-fade-in-up">
              <div className="relative aspect-[16/9] md:aspect-[21/9]">
                <img src={trainer.avatarUrl} alt={trainer.displayName} className="h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-card/40 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="flex items-end justify-between flex-wrap gap-4">
                    <div>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground mb-1">
                        <MapPin className="h-3 w-3" /> {trainer.location}
                      </div>
                      <h1 className="font-display text-4xl md:text-5xl font-bold">{trainer.displayName}</h1>
                      <p className="text-primary-glow text-lg">{trainer.headline}</p>
                    </div>
                    <div className="glass px-4 py-2 rounded-full flex items-center gap-2">
                      <Star className="h-4 w-4 fill-primary-glow text-primary-glow" />
                      <span className="font-bold">{trainer.rating}</span>
                      <span className="text-sm text-muted-foreground">({trainer.reviewCount} reviews)</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="p-6 grid grid-cols-3 gap-4 border-t border-border/50">
                <div><div className="text-2xl font-display font-bold gradient-text">{trainer.sessionsCompleted}</div><div className="text-xs text-muted-foreground">Sessions</div></div>
                <div><div className="text-2xl font-display font-bold gradient-text">{trainer.reviewCount}</div><div className="text-xs text-muted-foreground">Reviews</div></div>
                <div><div className="text-2xl font-display font-bold gradient-text">{trainer.certifications.length}</div><div className="text-xs text-muted-foreground">Certifications</div></div>
              </div>
            </div>

            <div className="glass-card p-6">
              <h2 className="font-display text-xl font-bold mb-3">About</h2>
              <p className="text-muted-foreground leading-relaxed">{trainer.bio}</p>
            </div>

            <div className="glass-card p-6">
              <h2 className="font-display text-xl font-bold mb-4">Certifications</h2>
              <div className="grid sm:grid-cols-2 gap-3">
                {trainer.certifications.map((c) => (
                  <div key={c} className="flex items-center gap-3 p-3 rounded-xl bg-secondary/40">
                    <Award className="h-5 w-5 text-accent" />
                    <span className="text-sm font-medium">{c}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Services sidebar */}
          <div className="space-y-4 lg:sticky lg:top-24 self-start">
            <div className="glass-card p-6">
              <h2 className="font-display text-xl font-bold mb-4">Services</h2>
              <div className="space-y-3">
                {trainer.services.map((s) => (
                  <button key={s.id} onClick={() => { setSelected(s); setStep("details"); }}
                    className="w-full text-left p-4 rounded-xl border border-border/60 bg-secondary/30 hover:border-primary-glow/50 hover:bg-secondary/60 transition-all group">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex-1">
                        <div className="font-semibold group-hover:text-primary-glow transition-colors">{s.title}</div>
                        <div className="text-xs text-muted-foreground mt-1">{s.description}</div>
                        {s.durationMinutes > 0 && (
                          <div className="flex items-center gap-1 text-xs text-muted-foreground mt-2">
                            <Clock className="h-3 w-3" /> {s.durationMinutes} min
                          </div>
                        )}
                      </div>
                      <div className="text-right">
                        <div className="font-display text-xl font-bold text-primary-glow">${s.priceUsdc}</div>
                        <div className="text-[10px] text-muted-foreground">USDC</div>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
              <div className="mt-4 pt-4 border-t border-border/50 flex items-center gap-2 text-xs text-muted-foreground">
                <Shield className="h-3.5 w-3.5 text-primary-glow" />
                Protected by on-chain escrow
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Booking dialog */}
      <Dialog open={!!selected} onOpenChange={(o) => { if (!o) { setSelected(null); setStep("details"); } }}>
        <DialogContent className="glass-card border-border/60">
          {step === "details" && selected && (
            <>
              <DialogHeader>
                <DialogTitle className="font-display text-2xl">Book {selected.title}</DialogTitle>
                <DialogDescription>Confirm and deposit funds into escrow.</DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-2">
                <div className="p-4 rounded-xl bg-secondary/40 border border-border/50 space-y-2">
                  <div className="flex justify-between"><span className="text-muted-foreground text-sm">Trainer</span><span className="font-semibold">{trainer.displayName}</span></div>
                  <div className="flex justify-between"><span className="text-muted-foreground text-sm">Service</span><span className="font-semibold">{selected.title}</span></div>
                  {selected.durationMinutes > 0 && <div className="flex justify-between"><span className="text-muted-foreground text-sm">Duration</span><span className="font-semibold">{selected.durationMinutes} min</span></div>}
                  <div className="flex justify-between pt-2 border-t border-border/50"><span className="text-muted-foreground text-sm">Escrow deposit</span><span className="font-display text-xl font-bold text-primary-glow">${selected.priceUsdc} USDC</span></div>
                </div>
                <div className="flex items-start gap-2 p-3 rounded-xl bg-primary/5 border border-primary/20 text-xs text-muted-foreground">
                  <Shield className="h-4 w-4 text-primary-glow shrink-0 mt-0.5" />
                  Funds are locked until you confirm completion. You can dispute or request a refund if the session doesn't happen.
                </div>
              </div>
              <DialogFooter>
                <Button variant="ghost" onClick={() => setSelected(null)}>Cancel</Button>
                <Button variant="hero" onClick={book} className="gap-2"><Coins className="h-4 w-4" /> Deposit & Book</Button>
              </DialogFooter>
            </>
          )}
          {step === "confirm" && (
            <div className="py-12 text-center space-y-4">
              <div className="h-16 w-16 mx-auto rounded-full gradient-primary grid place-items-center shadow-glow animate-glow-pulse">
                <Coins className="h-8 w-8 text-primary-foreground" />
              </div>
              <div className="font-display text-xl font-bold">Signing transaction…</div>
              <div className="text-sm text-muted-foreground">Confirming on Solana devnet</div>
            </div>
          )}
          {step === "done" && (
            <div className="py-10 text-center space-y-4">
              <div className="h-16 w-16 mx-auto rounded-full bg-success/20 grid place-items-center">
                <CheckCircle2 className="h-8 w-8 text-success" />
              </div>
              <div className="font-display text-2xl font-bold">Booking confirmed</div>
              <div className="text-sm text-muted-foreground">Funds locked in escrow. Your trainer has been notified.</div>
              <Link to="/dashboard"><Button variant="hero" className="mt-2">View my bookings</Button></Link>
            </div>
          )}
        </DialogContent>
      </Dialog>

      <Footer />
    </div>
  );
};

export default TrainerProfile;
