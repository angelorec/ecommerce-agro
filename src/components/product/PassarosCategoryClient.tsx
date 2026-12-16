"use client";

import { HiperProduct } from "@/lib/hiper/types";
import { ProductCard } from "@/components/product/ProductCard";
import { Bird } from "@phosphor-icons/react";

interface PassarosCategoryClientProps {
  allProducts: HiperProduct[];
}

export function PassarosCategoryClient({ allProducts }: PassarosCategoryClientProps) {
  return (
    <>
      {/* Category Filter Pill — Only "TODOS" */}
      <div className="mb-8">
        <div className="flex flex-wrap justify-center gap-3">
          <div className="flex items-center gap-2.5 px-6 py-3 rounded-2xl border-2 font-bold text-sm bg-sky-600 text-white border-sky-600 shadow-[0_4px_14px_rgba(14,165,233,0.35)]">
            <Bird size={22} weight="fill" />
            <span>TODOS</span>
            <span className="text-xs px-2 py-0.5 rounded-full bg-white/20 text-white">
              {allProducts.length}
            </span>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="bg-white border border-gray-200 rounded-lg p-4 flex items-center justify-between mb-6">
        <span className="text-gray-500 font-medium text-sm sm:text-base">
          Mostrando <strong className="text-brand-dark">{allProducts.length}</strong> produtos
        </span>
      </div>

      {/* Product Grid */}
      {allProducts.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4">
          {allProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-xl border border-gray-200 p-8 sm:p-12 text-center flex flex-col items-center justify-center">
          <div className="w-16 h-16 bg-sky-50 rounded-full flex items-center justify-center mb-4">
            <Bird size={32} weight="duotone" className="text-sky-400" />
          </div>
          <h3 className="text-xl font-bold text-brand-dark mb-2">Nenhum produto encontrado</h3>
          <p className="text-gray-500 max-w-md mx-auto">
            No momento não temos produtos cadastrados nesta categoria. Tente voltar mais tarde ou veja nossos destaques.
          </p>
        </div>
      )}
    </>
  );
}
