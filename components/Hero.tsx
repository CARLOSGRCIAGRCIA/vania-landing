"use client";

import { MessageCircle, Sparkles, Zap } from "lucide-react";
import { WHATSAPP_URL } from "@/lib/constants";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 pb-12 px-6 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/10 via-background to-background" />

      {/* Decorative blobs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[128px] opacity-50" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/20 rounded-full blur-[128px] opacity-50" />

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-2 mb-8">
          <Sparkles className="w-4 h-4 text-primary" />
          <span className="text-sm text-muted">
            Asistente de WhatsApp definitivo
          </span>
        </div>

        {/* Main heading */}
        <h1 className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight">
          Tu propio <span className="text-gradient">bot Premium</span> de
          WhatsApp
        </h1>

        {/* Subtitle */}
        <p className="text-xl md:text-2xl text-muted max-w-2xl mx-auto mb-10">
          Descargas, AI Chat, Casino, RPG, Stickers y mucho más. Todo lo que
          necesitas en un solo bot.
        </p>

        {/* CTA Button */}
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-3 bg-accent hover:bg-accent/90 text-background font-bold text-lg px-8 py-4 rounded-2xl transition-all duration-300 hover:scale-105 animate-pulse-glow"
        >
          <Zap className="w-6 h-6" />
          Contratar Ahora
        </a>

        {/* Trust indicators */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-8 text-muted">
          <div className="flex items-center gap-2">
            <MessageCircle className="w-5 h-5 text-accent" />
            <span>WhatsApp</span>
          </div>
          <div className="w-px h-5 bg-white/20 hidden md:block" />
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-primary" />
            <span>Premium</span>
          </div>
          <div className="w-px h-5 bg-white/20 hidden md:block" />
          <div className="flex items-center gap-2">
            <Zap className="w-5 h-5 text-secondary" />
            <span>Always Online</span>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/20 rounded-full flex items-start justify-center p-2">
          <div className="w-1.5 h-3 bg-white/40 rounded-full" />
        </div>
      </div>
    </section>
  );
}
