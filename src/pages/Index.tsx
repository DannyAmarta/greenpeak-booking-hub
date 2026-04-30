import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/relive/Navbar";
import { Footer } from "@/components/relive/Footer";
import { TrainerCard } from "@/components/relive/TrainerCard";
import { trainers } from "@/lib/mockData";
import { ArrowRight, Shield, Zap, Coins, Sparkles, Star } from "lucide-react";
import heroImg from "@/assets/hero.jpg";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="container pt-16 pb-24 md:pt-24 md:pb-32 grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 animate-fade-in-up">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-sm">
              <Sparkles className="h-3.5 w-3.5 text-primary-glow" />
              <span className="text-muted-foreground">On-chain escrow. Real coaches.</span>
            </div>
            <h1 className="font-display text-5xl md:text-7xl font-bold leading-[1.02] tracking-tight">
              Train with pros.<br />
              <span className="gradient-text">Pay on your terms.</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-lg">
              ReLive is the marketplace where elite trainers and serious clients meet. Funds are held in Solana escrow and released only when you're satisfied.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/trainers"><Button variant="hero" size="xl" className="gap-2">Find a Trainer <ArrowRight className="h-5 w-5" /></Button></Link>
              <Link to="/upgrade"><Button variant="glass" size="xl">Become a Trainer</Button></Link>
            </div>
            <div className="flex items-center gap-6 pt-4">
              <div className="flex -space-x-3">
                {trainers.slice(0, 4).map((t) => (
                  <img key={t.id} src={t.avatarUrl} alt={t.displayName}
                    className="h-10 w-10 rounded-full object-cover border-2 border-background" />
                ))}
              </div>
              <div>
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => <Star key={i} className="h-3.5 w-3.5 fill-primary-glow text-primary-glow" />)}
                </div>
                <div className="text-xs text-muted-foreground">4.9 avg • 2,400+ sessions booked</div>
              </div>
            </div>
          </div>

          <div className="relative animate-scale-in">
            <div className="absolute -inset-8 gradient-primary opacity-20 blur-3xl rounded-full" />
            <div className="relative glass-card overflow-hidden aspect-[4/5] max-w-md mx-auto">
              <img src={heroImg} alt="Elite trainer" width={1600} height={1080}
                className="h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 glass-card p-4 animate-float">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full gradient-glow grid place-items-center">
                    <Coins className="h-5 w-5 text-background" />
                  </div>
                  <div className="flex-1">
                    <div className="text-xs text-muted-foreground">Escrow secured</div>
                    <div className="font-display font-bold text-sm">$85 USDC locked</div>
                  </div>
                  <span className="text-xs px-2 py-1 rounded-full bg-success/15 text-success border border-success/30">ACTIVE</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="container py-16">
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { icon: Shield, title: "Escrow protected", desc: "Deposits sit in a Solana program until service is delivered — or refunded." },
            { icon: Zap, title: "Instant payouts", desc: "Trainers receive USDC the moment you release funds. No 30-day holds." },
            { icon: Coins, title: "Zero middleman", desc: "Transparent 2% protocol fee. Compare to 20%+ at legacy marketplaces." },
          ].map((f, i) => (
            <div key={f.title} className="glass-card p-7 hover-lift animate-fade-in-up" style={{ animationDelay: `${i * 100}ms` }}>
              <div className="h-12 w-12 rounded-xl gradient-primary grid place-items-center mb-4 shadow-glow">
                <f.icon className="h-6 w-6 text-primary-foreground" />
              </div>
              <h3 className="font-display text-xl font-bold mb-2">{f.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured trainers */}
      <section className="container py-16">
        <div className="flex items-end justify-between mb-10">
          <div>
            <div className="text-primary-glow text-sm font-semibold uppercase tracking-wider mb-2">Featured</div>
            <h2 className="font-display text-4xl md:text-5xl font-bold">Meet this week's<br /><span className="gradient-text">top-rated coaches</span></h2>
          </div>
          <Link to="/trainers" className="hidden md:flex items-center gap-1 text-primary-glow hover:gap-2 transition-all">
            Browse all <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {trainers.map((t, i) => <TrainerCard key={t.id} trainer={t} index={i} />)}
        </div>
      </section>

      {/* CTA */}
      <section className="container py-24">
        <div className="relative overflow-hidden glass-card p-10 md:p-16 text-center">
          <div className="absolute inset-0 gradient-primary opacity-10" />
          <div className="relative">
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">Ready to <span className="gradient-text">ReLive</span> your training?</h2>
            <p className="text-muted-foreground max-w-xl mx-auto mb-8">Connect your wallet, find your coach, book your first session. It takes 90 seconds.</p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/register"><Button variant="hero" size="xl">Create account</Button></Link>
              <Link to="/trainers"><Button variant="glass" size="xl">Browse trainers</Button></Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
