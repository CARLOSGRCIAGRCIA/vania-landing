"use client";

import { MessageCircle, Heart } from "lucide-react";
import { WHATSAPP_NUMBER, WHATSAPP_URL } from "@/lib/constants";

export default function Footer() {
  return (
    <footer className="py-12 px-6 border-t border-white/10">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo & credits */}
          <div className="flex items-center gap-3">
            <span className="text-muted">
              Hecho con{" "}
              <Heart className="inline w-4 h-4 text-primary animate-pulse" />{" "}
              por{" "}
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                Carlos G
              </a>
            </span>
          </div>

          {/* WhatsApp contact */}
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-muted hover:text-accent transition-colors"
          >
            <MessageCircle className="w-5 h-5" />
            <span>+{WHATSAPP_NUMBER}</span>
          </a>
        </div>

        {/* Copyright */}
        <div className="mt-8 pt-8 border-t border-white/5 text-center">
          <p className="text-sm text-muted">
            © {new Date().getFullYear()} VaniaBot. Todos los derechos
            reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
