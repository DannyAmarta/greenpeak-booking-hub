import { Link } from "react-router-dom";
import { Star, MapPin, Award } from "lucide-react";
import type { TrainerProfile } from "@/lib/mockData";

export const TrainerCard = ({ trainer, index = 0 }: { trainer: TrainerProfile; index?: number }) => (
  <Link
    to={`/trainers/${trainer.id}`}
    className="group relative overflow-hidden rounded-2xl glass-card hover-lift animate-fade-in-up"
    style={{ animationDelay: `${index * 80}ms` }}
  >
    <div className="relative aspect-[4/5] overflow-hidden">
      <img src={trainer.avatarUrl} alt={trainer.displayName} loading="lazy"
        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent" />
      <div className="absolute top-3 right-3 bg-white/90 backdrop-blur px-3 py-1 rounded-full flex items-center gap-1 text-xs font-semibold text-foreground border border-border/60">
        <Star className="h-3 w-3 fill-primary-glow text-primary-glow" />
        {trainer.rating}
        <span className="text-muted-foreground font-normal">({trainer.reviewCount})</span>
      </div>
      <div className="absolute bottom-0 left-0 right-0 p-5">
        <div className="flex items-center gap-1 text-xs text-white/80 mb-1">
          <MapPin className="h-3 w-3" /> {trainer.location}
        </div>
        <h3 className="font-display text-xl font-bold text-white">{trainer.displayName}</h3>
        <p className="text-sm text-emerald-glow">{trainer.headline}</p>
      </div>
    </div>
    <div className="p-5 space-y-3">
      <div className="flex flex-wrap gap-1.5">
        {trainer.specialties.slice(0, 3).map((s) => (
          <span key={s} className="text-xs px-2.5 py-1 rounded-full bg-primary/10 text-primary-glow border border-primary/20">{s}</span>
        ))}
      </div>
      <div className="flex items-center justify-between pt-2 border-t border-border/50">
        <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <Award className="h-3.5 w-3.5 text-accent" />
          {trainer.certifications.length} certs
        </div>
        <div className="text-right">
          <div className="text-xs text-muted-foreground">from</div>
          <div className="font-display font-bold text-primary-glow">${Math.min(...trainer.services.map((s) => s.priceUsdc))} <span className="text-xs text-muted-foreground">USDC</span></div>
        </div>
      </div>
    </div>
  </Link>
);
