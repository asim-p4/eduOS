import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SidebarPromoData } from '@/types/sidebar';

interface SidebarPromoCardProps {
  promo: SidebarPromoData;
}

export const SidebarPromoCard: React.FC<SidebarPromoCardProps> = ({ promo }) => {
  return (
    <div className="mx-4 mb-2 p-3 rounded-2xl bg-promobg border border-promoborder transition-all duration-200">
      {/* Classroom Thumbnail Preview */}
      <div className="w-full h-24 mb-2.5 rounded-xl overflow-hidden relative bg-slate-900 shadow-inner">
        <img
          src={promo.imageUrl}
          alt="Classroom"
          className="w-full h-full object-cover"
          loading="lazy"
        />
      </div>

      {/* Title & Subtitle */}
      <div className="space-y-0.5 mb-1.5">
        <h4 className="text-sm font-bold text-content-main leading-none">
          {promo.title}
        </h4>
        <div className="text-sm font-bold text-content-main leading-tight">
          {promo.subtitle}
        </div>
      </div>

      {/* Description */}
      <p className="text-xs text-content-muted leading-snug mb-3">
        {promo.description}
      </p>

      {/* Action Button */}
      <Link
        to={promo.buttonLink || '/admissions'}
        className="w-full flex items-center justify-center gap-1.5 py-2 px-3 text-xs font-semibold text-content-main bg-card border border-divider rounded-xl shadow-xs hover:bg-hoverbg hover:text-brand transition-colors group"
      >
        <span>{promo.buttonText}</span>
        <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
      </Link>
    </div>
  );
};
