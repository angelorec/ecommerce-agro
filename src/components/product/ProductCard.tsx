"use client";

import { useState } from "react";
import Link from "next/link";
import { HiperProduct } from "@/lib/hiper/types";
import { ShoppingCart } from "@phosphor-icons/react";
import { useCart } from "@/lib/cart";
import {
  BULK_WEIGHT_OPTIONS,
  BulkWeightOption,
  DEFAULT_BULK_OPTION,
  buildBulkCartProduct,
  calculateBulkPrice,
  isBulkProduct,
} from "@/lib/hiper/bulk";

interface ProductCardProps {
  product: HiperProduct;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart();
  const [imgError, setImgError] = useState(false);
  const [selectedWeight, setSelectedWeight] = useState<BulkWeightOption>(DEFAULT_BULK_OPTION);

  const isBulk = isBulkProduct(product);
  const hasDiscount = Boolean(product.promotionalPrice && product.promotionalPrice < product.price);
  const displayPrice = isBulk ? calculateBulkPrice(product.price, selectedWeight.factor) : product.price;
  const displayPromoPrice = hasDiscount
    ? (isBulk ? calculateBulkPrice(product.promotionalPrice!, selectedWeight.factor) : product.promotionalPrice!)
    : undefined;

  return (
    <div className="group bg-white border border-gray-100 rounded-2xl overflow-hidden hover:border-brand-forest/30 hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] hover:-translate-y-1 transition-all duration-300 flex flex-col h-full relative">

      {/* Badges */}
      <div className="absolute top-2 left-2 z-10 flex flex-col gap-1">
        {isBulk && (
          <span className="bg-amber-500 text-white text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-full shadow-sm tracking-wide">
            A Granel
          </span>
        )}
        {hasDiscount && (
          <span className="bg-brand-red text-white text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-full shadow-sm tracking-wide">
            Oferta
          </span>
        )}
        {product.stock > 0 && product.stock <= 5 && (
          <span className="bg-brand-gold text-brand-dark text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-full shadow-sm tracking-wide">
            Últimas {product.stock}
          </span>
        )}
      </div>

      <Link href={`/produtos/${product.id}`} className="relative h-44 sm:h-56 w-full bg-gray-50 bg-linear-to-br/srgb from-gray-50 to-gray-100 flex-shrink-0 flex items-center justify-center overflow-hidden">
        {/* Placeholder elegante caso não haja imagem ou erro */}
        <div className="absolute inset-0 flex items-center justify-center z-0">
          <div className="w-24 h-24 rounded-full bg-brand-forest/5 flex items-center justify-center">
             <span className="font-display font-black text-4xl text-brand-forest/20 tracking-tighter">RP</span>
          </div>
        </div>
        {product.images[0] && !product.images[0].includes('placeholder') && !imgError && (
          <img
            src={product.images[0]}
            alt={product.name}
            onError={() => setImgError(true)}
            loading="lazy"
            className="w-full h-full object-contain p-6 group-hover:scale-110 transition-transform duration-500 ease-out relative z-10 drop-shadow-sm mix-blend-multiply"
          />
        )}
      </Link>

      <div className="p-3 sm:p-4 flex flex-col flex-grow">
        <Link
          href={`/categorias/${product.categoryName.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')}`}
          className="text-[10px] text-gray-500 font-bold uppercase tracking-wider mb-1 hover:text-brand-forest transition-colors"
        >
          {product.categoryName}
        </Link>

        <Link href={`/produtos/${product.id}`} className="group-hover:text-brand-forest transition-colors mt-1">
          <h3 className="font-sans font-semibold text-xs sm:text-sm text-brand-dark line-clamp-2 leading-relaxed">
            {product.name}
          </h3>
        </Link>

        {isBulk && (
          <div className="mt-3 pt-2.5 border-t border-gray-100">
            <span className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1.5">
              Escolha o peso
            </span>
            <div className="grid grid-cols-3 gap-1">
              {BULK_WEIGHT_OPTIONS.map((opt) => {
                const isSelected = selectedWeight.label === opt.label;
                return (
                  <button
                    key={opt.label}
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      setSelectedWeight(opt);
                    }}
                    className={`py-1.5 px-1 rounded-lg text-[11px] font-bold transition-all cursor-pointer border ${
                      isSelected
                        ? "bg-brand-forest text-white border-brand-forest shadow-sm"
                        : "bg-gray-50 text-gray-600 border-gray-200 hover:border-brand-forest/40 hover:text-brand-forest"
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        <div className="mt-auto pt-3 sm:pt-4 flex items-end justify-between gap-2">
          <div className="flex flex-col min-w-0">
            {displayPromoPrice !== undefined ? (
              <>
                <span className="text-[11px] sm:text-xs text-gray-400 line-through">
                  R$ {displayPrice.toFixed(2).replace(".", ",")}
                </span>
                <div className="flex items-baseline gap-1 flex-wrap">
                  <span className="font-display font-bold text-lg sm:text-xl text-brand-forest leading-none">
                    R$ {displayPromoPrice.toFixed(2).replace(".", ",")}
                  </span>
                  {isBulk && (
                    <span className="text-[10px] font-semibold text-gray-400">
                      / {selectedWeight.label}
                    </span>
                  )}
                </div>
              </>
            ) : (
              <div className="flex items-baseline gap-1 flex-wrap">
                <span className="font-display font-bold text-lg sm:text-xl text-brand-forest leading-none">
                  R$ {displayPrice.toFixed(2).replace(".", ",")}
                </span>
                {isBulk && (
                  <span className="text-[10px] font-semibold text-gray-400">
                    / {selectedWeight.label}
                  </span>
                )}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              if (isBulk) {
                addItem(buildBulkCartProduct(product, selectedWeight), 1, selectedWeight.label);
              } else {
                addItem(product);
              }
            }}
            disabled={product.stock <= 0}
            className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-brand-forest text-white flex items-center justify-center hover:bg-brand-forest-dark active:scale-95 transition-all flex-shrink-0 shadow-[0_4px_14px_rgba(34,139,34,0.3)] hover:shadow-[0_6px_20px_rgba(34,139,34,0.4)] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            aria-label={`Adicionar ${product.name}${isBulk ? ` (${selectedWeight.label})` : ""} ao carrinho`}
          >
            <ShoppingCart size={20} weight="fill" />
          </button>
        </div>
      </div>
    </div>
  );
}
