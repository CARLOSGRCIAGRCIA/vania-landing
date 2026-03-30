"use client";

import {
  Download,
  Bot,
  Coins,
  Sword,
  Wand2,
  Shield,
  Check,
} from "lucide-react";
import { FEATURE_CATEGORIES } from "@/lib/constants";

const iconMap: Record<
  string,
  React.ComponentType<{ className?: string; style?: React.CSSProperties }>
> = {
  Download,
  Bot,
  Coins,
  Sword,
  Wand2,
  Shield,
};

export default function Features() {
  return (
    <section className="py-24 px-6 bg-surface/50">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Todo lo que incluye
          </h2>
          <p className="text-muted text-lg max-w-2xl mx-auto">
            Un bot completo con las mejores funcionalidades para tu grupo de
            WhatsApp
          </p>
        </div>

        {/* Categories grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURE_CATEGORIES.map((category, index) => {
            const Icon = iconMap[category.icon];
            return (
              <div
                key={index}
                className="group glass rounded-2xl p-6 hover:scale-[1.02] transition-all duration-300 hover:border-white/20"
              >
                {/* Header */}
                <div className="flex items-center gap-3 mb-4">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center"
                    style={{ backgroundColor: `${category.color}20` }}
                  >
                    <Icon
                      className="w-6 h-6"
                      style={{ color: category.color }}
                    />
                  </div>
                  <h3 className="text-xl font-bold">{category.title}</h3>
                </div>

                {/* Items */}
                <ul className="space-y-2">
                  {category.items.map((item, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2 text-sm text-muted"
                    >
                      <Check className="w-4 h-4 mt-0.5 flex-shrink-0 min-w-[16px]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12">
          <p className="text-muted mb-4">¿Quieres saber más?</p>
          <a
            href={`https://wa.me/529516526675?text=${encodeURIComponent("Hola! Quiero saber más sobre las funcionalidades del bot")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-primary hover:underline"
          >
            Escríbeme y te cuento todo
          </a>
        </div>
      </div>
    </section>
  );
}
