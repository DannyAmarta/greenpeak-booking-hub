import { useState } from "react";
import { Navbar } from "@/components/relive/Navbar";
import { Footer } from "@/components/relive/Footer";
import { myBookings, statusMeta, type BookingStatus } from "@/lib/mockData";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, Coins, AlertCircle, RotateCcw, Activity } from "lucide-react";
import { toast } from "sonner";

const tabs: (BookingStatus | "ALL")[] = ["ALL", "PENDING", "ACTIVE", "COMPLETED", "CANCELLED", "DISPUTED"];

const Dashboard = () => {
  const [tab, setTab] = useState<BookingStatus | "ALL">("ALL");
  const list = myBookings.filter((b) => tab === "ALL" || b.status === tab);

  const stats = {
    active: myBookings.filter((b) => b.status === "ACTIVE").length,
    pending: myBookings.filter((b) => b.status === "PENDING").length,
    completed: myBookings.filter((b) => b.status === "COMPLETED").length,
    escrow: myBookings.filter((b) => ["PENDING", "ACTIVE", "DISPUTED"].includes(b.status)).reduce((s, b) => s + b.amountUsdc, 0),
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="container py-10">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-10 animate-fade-in-up">
          <div>
            <div className="text-primary-glow text-sm font-semibold uppercase tracking-wider mb-1">My Dashboard</div>
            <h1 className="font-display text-4xl md:text-5xl font-bold">Your <span className="gradient-text">bookings</span></h1>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {[
            { label: "In escrow", value: `$${stats.escrow}`, sub: "USDC locked", icon: Coins, accent: "text-primary-glow" },
            { label: "Active", value: stats.active, sub: "In progress", icon: Activity, accent: "text-primary-glow" },
            { label: "Pending", value: stats.pending, sub: "Awaiting start", icon: Clock, accent: "text-warning" },
            { label: "Completed", value: stats.completed, sub: "All time", icon: Calendar, accent: "text-success" },
          ].map((s) => (
            <div key={s.label} className="glass-card p-5 hover-lift">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-muted-foreground uppercase tracking-wider">{s.label}</span>
                <s.icon className={`h-4 w-4 ${s.accent}`} />
              </div>
              <div className="font-display text-3xl font-bold">{s.value}</div>
              <div className="text-xs text-muted-foreground">{s.sub}</div>
            </div>
          ))}
        </div>

        <div className="flex gap-2 overflow-x-auto mb-6 pb-1">
          {tabs.map((t) => (
            <button key={t} onClick={() => setTab(t)}
              className={`whitespace-nowrap px-4 py-2 rounded-full text-sm font-medium border transition-all ${
                tab === t ? "gradient-primary text-primary-foreground border-transparent shadow-glow" : "glass border-border/60 text-muted-foreground hover:text-foreground"
              }`}>
              {t === "ALL" ? "All" : statusMeta[t].label}
            </button>
          ))}
        </div>

        <div className="space-y-4">
          {list.map((b, i) => {
            const meta = statusMeta[b.status];
            return (
              <div key={b.id} className="glass-card p-5 md:p-6 hover-lift animate-fade-in-up" style={{ animationDelay: `${i * 50}ms` }}>
                <div className="flex flex-wrap items-start gap-5">
                  <img src={b.trainer.avatarUrl} alt={b.trainer.displayName}
                    className="h-16 w-16 rounded-2xl object-cover" />
                  <div className="flex-1 min-w-[200px]">
                    <div className="flex items-center gap-2 mb-1 flex-wrap">
                      <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-full border ${meta.tone}`}>{meta.label}</span>
                      <span className="text-xs text-muted-foreground">#{b.id}</span>
                    </div>
                    <div className="font-display text-lg font-bold">{b.service.title}</div>
                    <div className="text-sm text-muted-foreground">with {b.trainer.displayName}</div>
                    <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1"><Calendar className="h-3 w-3" /> {new Date(b.scheduledAt).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" })}</span>
                      <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {new Date(b.scheduledAt).toLocaleTimeString(undefined, { hour: "2-digit", minute: "2-digit" })}</span>
                      {b.depositTxSig && <span className="flex items-center gap-1"><Coins className="h-3 w-3 text-primary-glow" /> {b.depositTxSig}</span>}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-display text-2xl font-bold text-primary-glow">${b.amountUsdc}</div>
                    <div className="text-[10px] text-muted-foreground">USDC</div>
                  </div>
                  <div className="flex gap-2 w-full md:w-auto">
                    {b.status === "PENDING" && (
                      <>
                        <Button size="sm" variant="hero" className="gap-1" onClick={() => toast.success("Deposit sent")}><Coins className="h-3.5 w-3.5" /> Deposit</Button>
                        <Button size="sm" variant="glass" onClick={() => toast("Booking cancelled")}>Cancel</Button>
                      </>
                    )}
                    {b.status === "ACTIVE" && (
                      <>
                        <Button size="sm" variant="glow" onClick={() => toast.success("Session marked complete")}>Mark complete</Button>
                        <Button size="sm" variant="glass" className="gap-1" onClick={() => toast("Dispute opened")}><AlertCircle className="h-3.5 w-3.5" /> Dispute</Button>
                      </>
                    )}
                    {b.status === "COMPLETED" && (
                      <Button size="sm" variant="glass">Leave review</Button>
                    )}
                    {b.status === "CANCELLED" && (
                      <Button size="sm" variant="glass" className="gap-1" onClick={() => toast.success("Refund requested")}><RotateCcw className="h-3.5 w-3.5" /> Refund</Button>
                    )}
                    {b.status === "DISPUTED" && (
                      <>
                        <Button size="sm" variant="glass" className="gap-1" onClick={() => toast.success("Refund requested")}><RotateCcw className="h-3.5 w-3.5" /> Refund</Button>
                        <Button size="sm" variant="hero">View dispute</Button>
                      </>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
          {list.length === 0 && <div className="text-center py-20 text-muted-foreground">No bookings in this filter.</div>}
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Dashboard;
