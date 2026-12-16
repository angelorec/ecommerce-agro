"use client";

import { useState } from "react";
import { ProductCard } from "@/components/product/ProductCard";
import Link from "next/link";
import { ShoppingCart, Truck, ShieldCheck, CheckCircle, Minus, Plus, PawPrint } from "@phosphor-icons/react";
import { useCart } from "@/lib/cart";
import { HiperProduct } from "@/lib/hiper/types";
import {
  BULK_WEIGHT_OPTIONS,
  BulkWeightOption,
  DEFAULT_BULK_OPTION,
  buildBulkCartProduct,
  calculateBulkPrice,
  getBulkMaxStock,
  isBulkProduct,
} from "@/lib/hiper/bulk";

interface ProductDetailClientProps {
  product: HiperProduct;
  relatedProducts: HiperProduct[];
}

function ProductDetailClient({ product, relatedProducts }: ProductDetailClientProps) {
  const { addItem } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [imgError, setImgError] = useState(false);
  const [selectedImage, setSelectedImage] = useState(0);
  const [addedFeedback, setAddedFeedback] = useState(false);
  const [selectedWeight, setSelectedWeight] = useState<BulkWeightOption>(DEFAULT_BULK_OPTION);

  const isBulk = isBulkProduct(product);
  const hasDiscount = Boolean(product.promotionalPrice && product.promotionalPrice < product.price);

  const displayBasePrice = isBulk
    ? calculateBulkPrice(product.price, selectedWeight.factor)
    : product.price;
  const displayPromoPrice = hasDiscount
    ? (isBulk ? calculateBulkPrice(product.promotionalPrice!, selectedWeight.factor) : product.promotionalPrice!)
    : undefined;
  const currentPrice = displayPromoPrice ?? displayBasePrice;
  const maxStock = isBulk ? getBulkMaxStock(product.stock, selectedWeight.factor) : product.stock;

  const handleSelectWeight = (option: BulkWeightOption) => {
    setSelectedWeight(option);
    const nextMax = getBulkMaxStock(product.stock, option.factor);
    if (nextMax > 0 && quantity > nextMax) {
      setQuantity(nextMax);
    }
  };

  const handleAddToCart = () => {
    if (isBulk) {
      addItem(buildBulkCartProduct(product, selectedWeight), quantity, selectedWeight.label);
    } else {
      addItem(product, quantity);
    }
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 2000);
  };

  return (
    <div className="bg-white min-h-screen pb-16">
      {/* Breadcrumbs */}
      <div className="bg-gray-50 border-b border-gray-200 py-3">
        <div className="container mx-auto px-4 max-w-[1400px]">
          <nav className="text-xs sm:text-sm text-gray-500 flex items-center gap-2">
            <Link href="/" className="hover:text-brand-forest transition-colors">Início</Link>
            <span>/</span>
            <Link href="/produtos" className="hover:text-brand-forest transition-colors">Produtos</Link>
            <span>/</span>
            <span className="text-brand-dark font-medium truncate">{product.name}</span>
          </nav>
        </div>
      </div>

      <div className="container mx-auto px-4 max-w-[1400px] mt-8">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
          
          {/* Left: Image Gallery */}
          <div className="w-full lg:w-[60%] flex flex-col gap-4">
            <div className="relative w-full aspect-square md:aspect-video lg:aspect-square bg-gray-50 rounded-2xl border border-gray-100 p-8 flex items-center justify-center">
              {/* Fallback styling */}
              <div className="absolute inset-0 flex items-center justify-center opacity-5">
                <PawPrint size={200} weight="fill" className="text-brand-forest" />
              </div>
              {product.images[selectedImage] && !imgError ? (
                <img
                  src={product.images[selectedImage]}
                  alt={product.name}
                  onError={() => setImgError(true)}
                  className="w-full h-full object-contain p-8 relative z-10"
                />
              ) : (
                <div className="flex items-center justify-center">
                  <PawPrint size={80} weight="duotone" className="text-brand-forest/20" />
                </div>
              )}
              {hasDiscount && (
                <div className="absolute top-4 left-4 z-20 bg-brand-red text-white font-bold uppercase tracking-wide px-3 py-1.5 rounded-md shadow-sm text-sm">
                  -{Math.round(((product.price - product.promotionalPrice!) / product.price) * 100)}% OFF
                </div>
              )}
            </div>
            
            {/* Thumbnails */}
            {product.images.length > 1 && (
              <div className="flex gap-4 overflow-x-auto pb-2">
                {product.images.map((img, i) => (
                  <button 
                    key={i} 
                    onClick={() => { setSelectedImage(i); setImgError(false); }}
                    className={`relative w-20 h-20 rounded-lg border-2 ${i === selectedImage ? 'border-brand-forest' : 'border-gray-200'} bg-gray-50 flex-shrink-0 transition-colors`}
                  >
                    <img src={img} alt={`Thumbnail ${i}`} className="w-full h-full object-cover rounded-md" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: Product Info & Buy */}
          <div className="w-full lg:w-[40%] flex flex-col">
            <div className="flex items-center gap-2 mb-2 flex-wrap">
              <span className="text-xs font-bold text-brand-gold uppercase tracking-widest">
                🐾 {product.categoryName}
              </span>
              {isBulk && (
                <span className="bg-amber-100 text-amber-800 text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-full">
                  Produto A Granel (preço base 1kg)
                </span>
              )}
            </div>
            
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-display font-bold text-brand-dark leading-tight mb-2">
              {product.name}
            </h1>
            
            <div className="flex items-center gap-4 text-sm text-gray-500 mb-6 pb-6 border-b border-gray-100">
              <span>Marca: <span className="font-semibold text-brand-dark">{product.brand}</span></span>
              <span>SKU: {product.sku}</span>
            </div>

            {/* Bulk Weight Selector */}
            {isBulk && (
              <div className="mb-6">
                <p className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-2.5">
                  Selecione o peso (A Granel):
                </p>
                <div className="grid grid-cols-3 gap-2.5">
                  {BULK_WEIGHT_OPTIONS.map((opt) => {
                    const isSelected = selectedWeight.label === opt.label;
                    const optPrice = calculateBulkPrice(
                      hasDiscount ? product.promotionalPrice! : product.price,
                      opt.factor
                    );
                    return (
                      <button
                        key={opt.label}
                        type="button"
                        onClick={() => handleSelectWeight(opt)}
                        className={`flex flex-col items-center justify-center py-3 px-2 rounded-xl border-2 transition-all cursor-pointer ${
                          isSelected
                            ? "border-brand-forest bg-brand-forest/5 text-brand-forest shadow-sm"
                            : "border-gray-200 bg-white text-brand-dark hover:border-brand-forest/40"
                        }`}
                      >
                        <span className="font-display font-black text-base">{opt.label}</span>
                        <span className="text-xs font-semibold text-gray-500 mt-0.5">
                          R$ {optPrice.toFixed(2).replace(".", ",")}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Price Section */}
            <div className="mb-8">
              {displayPromoPrice !== undefined ? (
                <div className="flex flex-col">
                  <span className="text-gray-400 line-through text-lg">De R$ {displayBasePrice.toFixed(2).replace('.', ',')}</span>
                  <div className="flex items-center gap-3 flex-wrap">
                    <span className="font-display font-black text-4xl text-brand-forest">
                      R$ {displayPromoPrice.toFixed(2).replace('.', ',')}
                    </span>
                    {isBulk && (
                      <span className="text-sm font-bold text-gray-500">/ {selectedWeight.label}</span>
                    )}
                    <span className="bg-green-100 text-green-800 text-xs font-bold px-2 py-1 rounded">
                      -{Math.round(((displayBasePrice - displayPromoPrice) / displayBasePrice) * 100)}%
                    </span>
                  </div>
                </div>
              ) : (
                <div className="flex items-baseline gap-2 flex-wrap">
                  <span className="font-display font-black text-4xl text-brand-forest">
                    R$ {displayBasePrice.toFixed(2).replace('.', ',')}
                  </span>
                  {isBulk && (
                    <span className="text-sm font-bold text-gray-500">/ {selectedWeight.label}</span>
                  )}
                </div>
              )}
              
              <div className="mt-2 text-sm text-gray-500">
                em até <span className="font-semibold text-brand-dark">3x sem juros</span> no cartão
              </div>
              
              <div className="mt-1 text-sm text-green-600 font-medium">
                <span className="font-bold">R$ {(currentPrice * 0.95).toFixed(2).replace('.', ',')}</span> no PIX (5% off)
              </div>
            </div>

            {/* Stock status */}
            <div className="flex items-center gap-2 mb-6 text-sm">
              {maxStock > 0 ? (
                <>
                  <CheckCircle size={20} weight="fill" className="text-green-500" />
                  <span className="font-medium text-green-700">
                    {maxStock > 10 ? 'Em estoque' : `Últimas ${maxStock} unidades!`}
                  </span>
                </>
              ) : (
                <span className="font-medium text-red-600">Produto indisponível</span>
              )}
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              {/* Quantity Selector */}
              <div className="flex items-center border border-gray-300 rounded-md h-14 bg-white">
                <button 
                  type="button"
                  onClick={() => setQuantity(q => Math.max(1, q - 1))}
                  disabled={quantity <= 1}
                  className="px-4 h-full text-gray-500 hover:text-brand-dark transition-colors text-xl font-medium disabled:opacity-30"
                >
                  <Minus size={16} weight="bold" />
                </button>
                <span className="w-12 text-center font-bold text-brand-dark text-lg">{quantity}</span>
                <button 
                  type="button"
                  onClick={() => setQuantity(q => Math.min(maxStock, q + 1))}
                  disabled={quantity >= maxStock}
                  className="px-4 h-full text-gray-500 hover:text-brand-dark transition-colors text-xl font-medium disabled:opacity-30"
                >
                  <Plus size={16} weight="bold" />
                </button>
              </div>
              
              <button 
                type="button"
                onClick={handleAddToCart}
                disabled={maxStock === 0}
                className="flex-1 h-14 bg-brand-forest hover:bg-brand-forest-light text-white font-bold text-lg rounded-md flex items-center justify-center gap-3 transition-all active:scale-[0.98] shadow-lg shadow-brand-forest/30 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
              >
                {addedFeedback ? (
                  <>
                    <CheckCircle size={24} weight="fill" />
                    Adicionado!
                  </>
                ) : (
                  <>
                    <ShoppingCart size={24} weight="fill" />
                    Comprar Agora
                  </>
                )}
              </button>
            </div>

            {/* Shipping Calculator */}
            <div className="bg-gray-50 p-5 rounded-lg border border-gray-200 mb-8">
              <h3 className="font-bold flex items-center gap-2 text-brand-dark mb-3">
                <Truck size={20} /> Calcular Frete e Prazo
              </h3>
              <div className="flex gap-2">
                <input type="text" placeholder="Seu CEP" className="flex-1 h-11 px-4 border border-gray-300 rounded focus:outline-none focus:border-brand-forest focus:ring-1 focus:ring-brand-forest" />
                <button className="h-11 px-6 bg-white border border-gray-300 rounded text-brand-dark font-semibold hover:bg-gray-100 transition-colors">
                  Calcular
                </button>
              </div>
              <p className="text-xs text-gray-500 mt-2">
                Entregamos em toda a região via Transportadora ou Correios.
              </p>
            </div>

            {/* Safe Buy badges */}
            <div className="flex items-center justify-center gap-6 py-4 border-y border-gray-100 text-gray-500 text-sm">
              <div className="flex items-center gap-2">
                <ShieldCheck size={24} className="text-brand-gold" />
                <span>Compra Segura</span>
              </div>
              <div className="flex items-center gap-2">
                <PawPrint size={24} className="text-brand-gold" />
                <span>Pet Aprovado</span>
              </div>
            </div>
          </div>
        </div>

        {/* Description Section */}
        <div className="mt-16 pt-16 border-t border-gray-200">
          <div className="max-w-3xl">
            <h2 className="text-2xl font-display font-bold text-brand-dark mb-6 uppercase tracking-wide">Descrição do Produto</h2>
            <div className="prose prose-brand max-w-none text-gray-600">
              <p>{product.description}</p>
              
              <h4 className="font-bold text-brand-dark mt-6 mb-2">Especificações Técnicas:</h4>
              <ul className="list-disc pl-5 space-y-1">
                <li><strong>Marca:</strong> {product.brand}</li>
                <li><strong>Peso/Volume:</strong> {isBulk ? `${selectedWeight.label} (A Granel)` : `${product.weight} ${product.weight > 100 ? 'g/ml' : 'kg/L'}`}</li>
                <li><strong>Categoria:</strong> {product.categoryName}</li>
                <li><strong>SKU:</strong> {product.sku}</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-24">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-display font-black text-brand-dark uppercase tracking-tight">
                Aproveite e <span className="text-brand-forest">Leve Também</span>
              </h2>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {relatedProducts.slice(0, 5).map(prod => (
                <ProductCard key={prod.id} product={prod} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default ProductDetailClient;
