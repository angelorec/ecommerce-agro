import Link from "next/link";
import { PawPrint, Bird, FishSimple, ArrowRight } from "@phosphor-icons/react/dist/ssr";
import type { Icon } from "@phosphor-icons/react/dist/lib/types";

interface CategoryCardProps {
  href: string;
  icon: Icon;
  title: string;
  description: string;
  subcategories: string[];
  gradient: string;
  borderColor: string;
  iconBg: string;
  iconShadow: string;
  iconShadowHover: string;
  pillTextColor: string;
  pillBgColor: string;
  pillBorderColor: string;
  ctaColor: string;
}

function CategoryCard({
  href, icon: IconComp, title, description, subcategories,
  gradient, borderColor, iconBg, iconShadow, iconShadowHover,
  pillTextColor, pillBgColor, pillBorderColor, ctaColor,
}: CategoryCardProps) {
  return (
    <Link
      href={href}
      className={`group relative w-full overflow-hidden rounded-3xl border-2 ${borderColor} ${gradient} shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2`}
    >
      {/* Decorative circles */}
      <div className="absolute -top-8 -right-8 w-32 h-32 bg-black/[0.03] rounded-full group-hover:scale-150 transition-transform duration-700" />
      <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-black/[0.02] rounded-full group-hover:scale-150 transition-transform duration-700" />

      <div className="relative z-10 flex flex-col items-center gap-4 p-8 sm:p-10 md:p-12">
        {/* Icon container */}
        <div className="relative">
          <div className={`w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 rounded-full ${iconBg} flex items-center justify-center ${iconShadow} group-hover:${iconShadowHover} group-hover:scale-110 transition-all duration-500`}>
            <IconComp
              size={56}
              weight="fill"
              className="text-white drop-shadow-md group-hover:rotate-12 transition-transform duration-500 sm:w-16 sm:h-16"
            />
          </div>
          {/* Pulse ring */}
          <div className="absolute inset-0 rounded-full border-2 border-current opacity-20 animate-ping" style={{ color: 'inherit' }} />
        </div>

        {/* Text */}
        <div className="text-center">
          <h3 className="font-display font-black text-2xl sm:text-3xl md:text-4xl text-brand-dark tracking-tight uppercase">
            {title}
          </h3>
          <p className="text-gray-500 text-sm mt-2 max-w-xs mx-auto">
            {description}
          </p>
        </div>

        {/* Subcategory pills */}
        {subcategories.length > 0 && (
          <div className="flex flex-wrap justify-center gap-2 mt-1">
            {subcategories.map((sub) => (
              <span
                key={sub}
                className={`text-[11px] font-semibold ${pillTextColor} ${pillBgColor} px-3 py-1 rounded-full border ${pillBorderColor}`}
              >
                {sub}
              </span>
            ))}
          </div>
        )}

        {/* CTA */}
        <div className={`flex items-center gap-2 ${ctaColor} font-bold text-sm uppercase tracking-wider mt-2 group-hover:gap-3 transition-all duration-300`}>
          <span>Explorar Categoria</span>
          <ArrowRight size={18} weight="bold" className="group-hover:translate-x-1 transition-transform duration-300" />
        </div>
      </div>
    </Link>
  );
}

export function CategoryGrid() {
  return (
    <section className="py-12 sm:py-16 bg-white border-b border-gray-100">
      <div className="container mx-auto px-4 max-w-[1400px]">
        <div className="text-center mb-8 sm:mb-10">
          <h2 className="font-display font-black text-2xl md:text-3xl text-brand-dark tracking-tight">
            Navegue por <span className="text-brand-forest">Categoria</span>
          </h2>
          <p className="text-gray-500 text-sm mt-2">Encontre tudo para seus animais com facilidade</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {/* PETS */}
          <CategoryCard
            href="/categorias/pets"
            icon={PawPrint}
            title="PETS"
            description="Rações, petiscos, acessórios, higiene e muito mais para cães e gatos"
            subcategories={["Rações Cães", "Rações Gato", "Petiscos", "Acessórios", "Higiene & Banho"]}
            gradient="bg-gradient-to-br from-brand-forest/5 via-emerald-50 to-brand-gold/10"
            borderColor="border-brand-forest/10 hover:border-brand-forest/30"
            iconBg="bg-gradient-to-br from-brand-forest to-brand-forest-dark"
            iconShadow="shadow-[0_8px_30px_rgba(45,106,30,0.35)]"
            iconShadowHover="shadow-[0_12px_40px_rgba(45,106,30,0.5)]"
            pillTextColor="text-brand-forest/70"
            pillBgColor="bg-brand-forest/[0.08]"
            pillBorderColor="border-brand-forest/10"
            ctaColor="text-brand-forest"
          />

          {/* PÁSSAROS */}
          <CategoryCard
            href="/categorias/passaros"
            icon={Bird}
            title="PÁSSAROS"
            description="Gaiolas, rações, acessórios e tudo para a criação e cuidado de aves"
            subcategories={["Gaiolas", "Pássaros ON"]}
            gradient="bg-gradient-to-br from-sky-50 via-blue-50 to-cyan-50"
            borderColor="border-sky-200/50 hover:border-sky-400/50"
            iconBg="bg-gradient-to-br from-sky-500 to-blue-600"
            iconShadow="shadow-[0_8px_30px_rgba(14,165,233,0.35)]"
            iconShadowHover="shadow-[0_12px_40px_rgba(14,165,233,0.5)]"
            pillTextColor="text-sky-600/80"
            pillBgColor="bg-sky-100/60"
            pillBorderColor="border-sky-200/60"
            ctaColor="text-sky-600"
          />

          {/* PEIXES */}
          <CategoryCard
            href="/categorias/peixes"
            icon={FishSimple}
            title="PEIXES"
            description="Rações, aquários, acessórios e produtos para o cuidado dos seus peixes"
            subcategories={[]}
            gradient="bg-gradient-to-br from-teal-50 via-cyan-50 to-emerald-50"
            borderColor="border-teal-200/50 hover:border-teal-400/50"
            iconBg="bg-gradient-to-br from-teal-500 to-cyan-600"
            iconShadow="shadow-[0_8px_30px_rgba(20,184,166,0.35)]"
            iconShadowHover="shadow-[0_12px_40px_rgba(20,184,166,0.5)]"
            pillTextColor="text-teal-600/80"
            pillBgColor="bg-teal-100/60"
            pillBorderColor="border-teal-200/60"
            ctaColor="text-teal-600"
          />
        </div>
      </div>
    </section>
  );
}
