import { useState } from "react";
import { Navbar } from "@/components/relive/Navbar";
import { Footer } from "@/components/relive/Footer";
import { TrainerCard } from "@/components/relive/TrainerCard";
import { trainers } from "@/lib/mockData";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";

const filters = ["All", "Strength", "Boxing", "Yoga", "CrossFit", "Nutrition", "HIIT"];

const Trainers = () => {
  const [q, setQ] = useState("");
  const [f, setF] = useState("All");
  const list = trainers.filter((t) => {
    const matchesQ = !q || (t.displayName + t.headline + t.specialties.join(" ")).toLowerCase().includes(q.toLowerCase());
    const matchesF = f === "All" || t.specialties.includes(f);
    return matchesQ && matchesF;
  });
  return (
    <div className="min-h-screen">
      <Navbar />
      <section className="container py-12 md:py-16">
        <div className="max-w-2xl animate-fade-in-up">
          <div className="text-primary-glow text-sm font-semibold uppercase tracking-wider mb-2">Marketplace</div>
          <h1 className="font-display text-4xl md:text-6xl font-bold mb-4">Find your <span className="gradient-text">perfect match</span></h1>
          <p className="text-muted-foreground text-lg">Vetted trainers. Verified credentials. Transparent on-chain payments.</p>
        </div>

        <div className="mt-10 flex flex-col lg:flex-row gap-4 items-stretch lg:items-center">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by name, specialty, certification…"
              className="pl-11 h-12 rounded-full bg-secondary/50 border-border/60" />
          </div>
          <div className="flex gap-2 overflow-x-auto pb-1 lg:pb-0">
            {filters.map((x) => (
              <button key={x} onClick={() => setF(x)}
                className={`whitespace-nowrap px-4 py-2 rounded-full text-sm font-medium border transition-all ${
                  f === x ? "gradient-primary text-primary-foreground border-transparent shadow-glow" : "glass border-border/60 text-muted-foreground hover:text-foreground"
                }`}>
                {x}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {list.map((t, i) => <TrainerCard key={t.id} trainer={t} index={i} />)}
        </div>
        {list.length === 0 && <div className="text-center py-20 text-muted-foreground">No trainers found for your filter.</div>}
      </section>
      <Footer />
    </div>
  );
};

export default Trainers;
