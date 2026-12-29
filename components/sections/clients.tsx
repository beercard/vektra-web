"use client"

import Image from "next/image"
import { useLanguage } from "@/lib/i18n"
import { type Dictionary } from "@/lib/dictionaries"

const clientLogos = [
  "ARQ.webp",
  "Amate-white-logo.webp",
  "Blooming logo.webp",
  "DANPAL-LOGO-300x231.webp",
  "GR-logo-pde.webp",
  "LOGO CLAUDIANI NEGRO.webp",
  "LOGO-UNAMOR.webp",
  "LOGOKOMSA.webp",
  "LOGO_arqom.webp",
  "Lagoon_logo.webp",
  "Logo Chispa CR.webp",
  "Logo-forte.webp",
  "Logo-freire.svg",
  "Logo-patagonia steel frmae.webp",
  "Logo-quantumboost.webp",
  "Logo_Remont_.png.webp",
  "Logo_Spa_clinicfsc.webp",
  "Logotipo-horizontal-beige.webp",
  "N_Rinova_logo.webp",
  "OV-LOGO-H.webp",
  "UNIPLAZA LOGO.webp",
  "Union_Logo_1-300.webp",
  "VHGlogo-web.webp",
  "agua viva logo.webp",
  "app-logo-toroomy.webp",
  "cropped-CPC-LOGO-FINAL.webp",
  "flatrockfarm-logo.jpg",
  "freire asociados logo.webp",
  "logo auraimage.webp",
  "logo blue beach bali.webp",
  "logo cabanaclub.webp",
  "logo concretar web.webp",
  "logo cr jewelry.webp",
  "logo vialplus.webp",
  "logo vibrar mkt.webp",
  "logo-bens.webp",
  "logo-blucoversp.webp",
  "logo-celmify.webp",
  "logo-centenarioshopping.webp",
  "logo-completo-mg.webp",
  "logo-el transito hotel.webp",
  "logo-mentionfyus.svg",
  "logo-minetrax-white-1024x512.webp",
  "logo-natos-y-waor-blanco-final.webp",
  "logo-northmotors.webp",
  "logo-sarmiento.webp",
  "logo-skyx technologies.webp",
  "logo-smoke-300x205.webp",
  "logo-solucionesfragox.webp",
  "logo_perros_callejeros.avif",
  "mentionfyjjl-logo-1.webp",
  "move-save-logo.webp",
  "patagonia construcciones-logo.webp",
  "remax-tradicion-logo.jpg",
  "rie logo.webp",
  "toinvesto-logo-white.webp",
  "unicel logo.webp",
  "worldhenna_logo_new.webp"
]

interface ClientsProps {
  dict?: Dictionary["clients"]
}

export function Clients({ dict }: ClientsProps) {
  const { t: contextT } = useLanguage()
  const t = dict || contextT.clients

  return (
    <section className="py-20 md:py-28 bg-[#00DEC7] overflow-hidden">
      <div className="mx-auto max-w-[1400px] px-4 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-black mb-4">
            {t.title}
          </h2>
          <p className="text-sm font-medium text-black/70 uppercase tracking-[0.3em]">
            {t.subtitle}
          </p>
        </div>
        
        {/* Infinite Marquee */}
        <div className="relative w-full overflow-hidden mask-gradient">
          <div className="flex w-max animate-marquee gap-12 md:gap-20 hover:[animation-play-state:paused]">
            {[...clientLogos, ...clientLogos].map((logo, index) => {
              const isWhiteLogo = logo.toLowerCase().includes('white') || logo.toLowerCase().includes('blanco') || logo.toLowerCase().includes('negative')
              const isJpg = logo.toLowerCase().endsWith(".jpg") || logo.toLowerCase().endsWith(".jpeg")
              
              return (
                <div
                  key={`${logo}-${index}`}
                  className="relative flex h-[100px] w-[180px] flex-shrink-0 items-center justify-center"
                >
                  <Image
                    src={`/logos-clients/${logo}`}
                    alt={logo.split('.')[0].replace(/-/g, ' ')}
                    width={180}
                    height={100}
                    sizes="200px"
                    className={`max-h-[70%] max-w-[85%] w-auto h-auto object-contain transition-all duration-300
                      ${isWhiteLogo 
                        ? 'brightness-0 opacity-90' 
                        : isJpg
                          ? 'mix-blend-multiply grayscale contrast-125 opacity-80'
                          : 'grayscale opacity-80'} 
                      hover:filter-none hover:opacity-100 hover:mix-blend-normal hover:brightness-100 hover:invert-0 hover:grayscale-0`}
                  />
                </div>
              )
            })}
          </div>
        </div>
      </div>

      <style jsx>{`
        .mask-gradient {
          mask-image: linear-gradient(
            to right,
            transparent,
            black 10%,
            black 90%,
            transparent
          );
        }
        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-marquee {
          animation: marquee 80s linear infinite;
        }
      `}</style>
    </section>
  )
}
