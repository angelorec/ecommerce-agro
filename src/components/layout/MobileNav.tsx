"use client";

import { useState, useEffect, useSyncExternalStore } from "react";
import Link from "next/link";
import Image from "next/image";
import { useCart } from "@/lib/cart";
import { 
  List, X, ShoppingCart, User, WhatsappLogo, 
  PawPrint, Bird, FishSimple, Tag, House, Info, Phone, Storefront
} from "@phosphor-icons/react";
import { AnimatePresence, motion } from "motion/react";

const PETS_SUBCATEGORIES = [
  { slug: "acessorios-brinquedos", name: "Acessórios" },
  { slug: "higiene-banho",         name: "Higiene & Banho" },
  { slug: "petiscos",              name: "Petiscos" },
  { slug: "racoes-cao",            name: "Rações de Cães" },
  { slug: "racoes-gato",           name: "Rações de Gato" },
];

const PASSAROS_SUBCATEGORIES = [
  { slug: "gaiolas",     name: "Gaiolas" },
  { slug: "passaros-on", name: "Pássaros ON" },
];

const emptySubscribe = () => () => {};
function useHydrated() {
  return useSyncExternalStore(emptySubscribe, () => true, () => false);
}

const STATIC_NAV_TOP = [
  { href: "/", label: "Início", icon: House },
];

const STATIC_NAV_BOTTOM = [
  { href: "/categorias/ofertas", label: "Ofertas da Semana 🔥", icon: Tag, accent: true },
  { href: "/produtos", label: "Todos os Produtos", icon: Storefront },
  { href: "/sobre", label: "Sobre o Rancho", icon: Info },
  { href: "/contato", label: "Contato", icon: Phone },
];

export function MobileNav() {
  const [isOpen, setIsOpen] = useState(false);
  const { getTotalItems, toggleCart } = useCart();
  const mounted = useHydrated();

  const totalItems = mounted ? getTotalItems() : 0;

  // Lock scroll when open
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  return (
    <div className="flex md:hidden items-center gap-3">
      {/* Cart icon in mobile bar */}
      <button
        onClick={toggleCart}
        className="relative p-2 text-brand-dark"
        aria-label="Abrir carrinho"
      >
        <ShoppingCart size={24} />
        {totalItems > 0 && (
          <span className="absolute -top-0.5 -right-0.5 bg-brand-red text-white text-[10px] font-black w-4 h-4 rounded-full flex items-center justify-center">
            {totalItems}
          </span>
        )}
      </button>

      {/* Hamburger */}
      <button
        onClick={() => setIsOpen(true)}
        className="p-2 text-brand-dark"
        aria-label="Abrir menu"
      >
        <List size={26} weight="bold" />
      </button>

      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 z-[110] backdrop-blur-sm"
              onClick={() => setIsOpen(false)}
            />

            {/* Drawer */}
            <motion.nav
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 220 }}
              className="fixed inset-y-0 left-0 w-[80vw] max-w-[320px] bg-brand-dark text-white z-[111] flex flex-col shadow-2xl"
            >
              {/* Header */}
              <div className="flex items-center justify-between p-5 border-b border-white/10">
                <div className="flex items-center gap-3">
                  <div className="relative w-10 h-10 rounded-full overflow-hidden border-2 border-brand-gold">
                    <Image src="/images/logo.png" alt="Logo" fill className="object-cover" />
                  </div>
                  <div>
                    <p className="font-display font-black text-sm uppercase leading-tight">Rancho dos Pinheiros</p>
                    <p className="text-brand-gold text-[10px] font-bold uppercase tracking-widest">Pet Shop</p>
                  </div>
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-2 hover:bg-white/10 rounded-full transition-colors"
                  aria-label="Fechar menu"
                >
                  <X size={22} />
                </button>
              </div>

              {/* Links */}
              <ul className="flex-1 overflow-y-auto py-4 space-y-1 px-3">
                {/* Static top items */}
                {STATIC_NAV_TOP.map(({ href, label, icon: Icon }) => (
                  <li key={href}>
                    <Link
                      href={href}
                      onClick={() => setIsOpen(false)}
                      className="flex items-center gap-3 px-4 py-3 rounded-lg font-semibold text-sm text-white/80 hover:bg-white/10 hover:text-white transition-colors"
                    >
                      <Icon size={20} className="text-brand-gold" />
                      {label}
                    </Link>
                  </li>
                ))}

                {/* Categories section header */}
                <li className="px-4 pt-4 pb-1">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-white/40">
                    Categorias
                  </span>
                </li>

                {/* PETS category with subcategories */}
                <li>
                  <Link
                    href="/categorias/pets"
                    onClick={() => setIsOpen(false)}
                    className="flex items-center gap-3 px-4 py-3 rounded-lg font-bold text-sm text-white hover:bg-white/10 transition-colors"
                  >
                    <PawPrint size={20} weight="fill" className="text-brand-gold" />
                    PETS
                  </Link>
                </li>
                {PETS_SUBCATEGORIES.map((sub) => (
                  <li key={sub.slug}>
                    <Link
                      href={`/categorias/${sub.slug}`}
                      onClick={() => setIsOpen(false)}
                      className="flex items-center gap-3 pl-11 pr-4 py-2.5 rounded-lg font-medium text-sm text-white/60 hover:bg-white/10 hover:text-white transition-colors"
                    >
                      {sub.name}
                    </Link>
                  </li>
                ))}

                {/* PÁSSAROS category with subcategories */}
                <li>
                  <Link
                    href="/categorias/passaros"
                    onClick={() => setIsOpen(false)}
                    className="flex items-center gap-3 px-4 py-3 rounded-lg font-bold text-sm text-white hover:bg-white/10 transition-colors"
                  >
                    <Bird size={20} weight="fill" className="text-sky-400" />
                    PÁSSAROS
                  </Link>
                </li>
                {PASSAROS_SUBCATEGORIES.map((sub) => (
                  <li key={sub.slug}>
                    <Link
                      href={`/categorias/${sub.slug}`}
                      onClick={() => setIsOpen(false)}
                      className="flex items-center gap-3 pl-11 pr-4 py-2.5 rounded-lg font-medium text-sm text-white/60 hover:bg-white/10 hover:text-white transition-colors"
                    >
                      {sub.name}
                    </Link>
                  </li>
                ))}

                {/* PEIXES category (no subcategories) */}
                <li>
                  <Link
                    href="/categorias/peixes"
                    onClick={() => setIsOpen(false)}
                    className="flex items-center gap-3 px-4 py-3 rounded-lg font-bold text-sm text-white hover:bg-white/10 transition-colors"
                  >
                    <FishSimple size={20} weight="fill" className="text-teal-400" />
                    PEIXES
                  </Link>
                </li>

                {/* Divider */}
                <li className="px-4 pt-3 pb-1">
                  <div className="border-t border-white/10" />
                </li>

                {/* Static bottom items */}
                {STATIC_NAV_BOTTOM.map(({ href, label, icon: Icon, accent }) => (
                  <li key={href}>
                    <Link
                      href={href}
                      onClick={() => setIsOpen(false)}
                      className={`flex items-center gap-3 px-4 py-3 rounded-lg font-semibold text-sm transition-colors ${
                        accent
                          ? "text-brand-red bg-brand-red/10 hover:bg-brand-red/20"
                          : "text-white/80 hover:bg-white/10 hover:text-white"
                      }`}
                    >
                      <Icon size={20} className={accent ? "text-brand-red" : "text-brand-gold"} />
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>

              {/* Footer */}
              <div className="p-4 border-t border-white/10 space-y-3">
                <Link
                  href="/conta"
                  onClick={() => setIsOpen(false)}
                  className="flex items-center gap-3 px-4 py-3 rounded-lg bg-brand-forest text-white font-bold text-sm hover:bg-brand-forest-light transition-colors"
                >
                  <User size={20} />
                  Minha Conta
                </Link>
                <a
                  href="https://wa.me/5549998142661"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 px-4 py-3 rounded-lg bg-green-600 text-white font-bold text-sm hover:bg-green-500 transition-colors"
                >
                  <WhatsappLogo size={20} weight="fill" />
                  (49) 99814-2661
                </a>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
