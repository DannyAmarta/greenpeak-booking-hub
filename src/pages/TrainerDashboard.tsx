import { Navbar } from "@/components/relive/Navbar";
import { Footer } from "@/components/relive/Footer";
import { incomingBookings, statusMeta } from "@/lib/mockData";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, Coins, TrendingUp, Users, Wallet } from "lucide-react";
import { toast } from "sonner";

const TrainerDashboard = () => {
  const pendingCount = incomingBookings.filter((b) => b.status === "PENDING").length;
  const earned = incomingBookings.filter((b) => b.status === "COMPLETED").reduce((s, b) => s + b.amountUsdc, 0);
  const pendingAmt = incomingBookings.filter((b) => ["ACTIVE", "PENDING"].includes(b.status)).reduce((s, b) => s + b.amountUsdc, 0);

  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="container py-10">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-10 animate-fade-in-up">
          <div>
            <div className="text-primary-glow text-sm font-semibold uppercase tracking-wider mb-1">Trainer Hub</div>
            <h1 className="font-display text-4xl md:text-5xl font-bold">Incoming <span className="gradient-text">bookings</span></h1>
          </div>
          <div className="glass-card px-4 py-3 flex items-center gap-3">
            <Wallet className="h-5 w-5 text-primary-glow" />
            <div>
              <div className="text-xs text-muted-foreground">Payout wallet</div>
              <div className="font-mono text-sm">7nF3qL…aQ2r</div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {[
            { label: "Total earned", value: `$${earned}`, sub: "USDC paid out", icon: TrendingUp },
            { label: "Pending escrow", value: `$${pendingAmt}`, sub: "Awaiting release", icon: Coins },
            { label: "New requests", value: pendingCount, sub: "Needs review", icon: Users },
            { label: "Rating", value: "4.95", sub: "187 reviews", icon: TrendingUp },
          ].map((s) => (
            <div key={s.label} className="glass-card p-5 hover-lift">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-muted-foreground uppercase tracking-wider">{s.label}</span>
                <s.icon className="h-4 w-4 text-primary-glow" />
              </div>
              <div className="font-display text-3xl font-bold">{s.value}</div>
              <div className="text-xs text-muted-foreground">{s.sub}</div>
            </div>
          ))}
        </div>

        <div className="space-y-4">
          {incomingBookings.map((b, i) => {
            const meta = statusMeta[b.status];
            return (
              <div key={b.id} className="glass-card p-5 md:p-6 hover-lift animate-fade-in-up" style={{ animationDelay: `${i * 60}ms` }}>
                <div className="flex flex-wrap items-start gap-5">
                  <div className="h-14 w-14 rounded-2xl gradient-primary grid place-items-center text-primary-foreground font-display text-xl font-bold">
                    {b.client.displayName.charAt(0)}
                  </div>
                  <div className="flex-1 min-w-[200px]">
                    <div className="flex items-center gap-2 mb-1 flex-wrap">
                      <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-full border ${meta.tone}`}>{meta.label}</span>
                      <span className="text-xs text-muted-foreground">#{b.id}</span>
                    </div>
                    <div className="font-display text-lg font-bold">{b.service.title}</div>
                    <div className="text-sm text-muted-foreground">Client: {b.client.displayName}</div>
                    <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1"><Calendar className="h-3 w-3" /> {new Date(b.scheduledAt).toLocaleDateString(undefined, { month: "short", day: "numeric" })}</span>
                      <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {new Date(b.scheduledAt).toLocaleTimeString(undefined, { hour: "2-digit", minute: "2-digit" })}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-display text-2xl font-bold text-primary-glow">${b.amountUsdc}</div>
                    <div className="text-[10px] text-muted-foreground">USDC</div>
                  </div>
                  <div className="flex gap-2 w-full md:w-auto">
                    {b.status === "PENDING" && (
                      <>
                        <Button size="sm" variant="hero" onClick={() => toast.success("Booking accepted")}>Accept</Button>
                        <Button size="sm" variant="glass" onClick={() => toast("Declined")}>Decline</Button>
                      </>
                    )}
                    {b.status === "ACTIVE" && (
                      <Button size="sm" variant="glow" className="gap-1" onClick={() => toast.success("Funds released to payout wallet")}>
                        <Coins className="h-3.5 w-3.5" /> Release funds
                      </Button>
                    )}
                    {b.status === "COMPLETED" && <span className="text-xs text-success">✓ Paid out</span>}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default TrainerDashboard;
