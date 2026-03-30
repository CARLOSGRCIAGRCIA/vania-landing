"use client";

import { MessageCircle, Check, Crown } from "lucide-react";
import { WHATSAPP_URL, PLANS } from "@/lib/constants";

export default function Pricing() {
  return (
    <section className="py-24 px-6" id="precios">
      <div className="max-w-5xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Planes Simples
          </h2>
          <p className="text-muted text-lg">
            Elige el plan que mejor se adapte a ti
          </p>
        </div>

        {/* Pricing cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {PLANS.map((plan, index) => (
            <div
              key={index}
              className={`relative glass rounded-3xl p-8 transition-all duration-300 hover:scale-[1.02] ${
                plan.badge
                  ? "border-accent/50 shadow-lg shadow-accent/10"
                  : "hover:border-primary/30"
              }`}
            >
              {/* Badge */}
              {plan.badge && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-accent text-background font-bold text-sm px-4 py-1.5 rounded-full flex items-center gap-1.5">
                  <Crown className="w-4 h-4" />
                  {plan.badge}
                </div>
              )}

              {/* Plan name */}
              <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>

              {/* Price */}
              <div className="mb-6">
                <span className="text-5xl font-extrabold font-display">
                  ${plan.price}
                </span>
                <span className="text-muted ml-2">/{plan.period}</span>
              </div>

              {/* Features */}
              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0">
                      <Check className="w-3.5 h-3.5 text-accent" />
                    </div>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={`w-full flex items-center justify-center gap-2 font-semibold py-4 rounded-xl transition-all duration-300 ${
                  plan.badge
                    ? "bg-accent hover:bg-accent/90 text-background"
                    : "bg-white/10 hover:bg-white/20"
                }`}
              >
                <MessageCircle className="w-5 h-5" />
                Contratar
              </a>
            </div>
          ))}
        </div>

        {/* Payment methods note */}
        <p className="text-center text-muted text-sm mt-8">
          Aceptamos MercadoPago y PayPal
        </p>
      </div>
    </section>
  );
}
