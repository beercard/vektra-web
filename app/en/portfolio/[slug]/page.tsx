import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowRight } from "lucide-react"
import { Trayectoria } from "@/components/sections/trayectoria"
import { ContactFormSection } from "@/components/sections/contact-form-section"
import { GalleryLightbox } from "@/components/sections/gallery-lightbox"
import { ViewTracker } from "@/components/analytics/view-tracker"
import { ImagenTrabajo } from "@/components/trabajos/imagen-trabajo"
import { tieneFoto } from "@/lib/fotos"
import { dictionaries } from "@/lib/dictionaries"
import { direccionesDe, url } from "@/lib/rutas"
import { buscarTrabajo, resumen } from "@/lib/trabajos"

export const dynamic = "force-dynamic"

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const encontrado = await buscarTrabajo((await params).slug, "en")
  if (!encontrado) return { title: "Project not found" }
  const { title, slug, image, categoryLabel, description: breve } = encontrado.project
  // Muchas son una frase corta que se repite entre trabajos: con el nombre y el rubro cada página dice de qué es.
  const description = breve.length < 100 ? `${title}: ${breve} A ${categoryLabel.toLowerCase()} project by Vektra.` : resumen(breve)
  const ruta = `/en/portfolio/${slug}`
  return {
    title: `${title} | ${categoryLabel}`,
    description,
    alternates: direccionesDe(ruta),
    openGraph: {
      title,
      description,
      type: "article",
      url: url(ruta),
      images: [image.startsWith("http") ? image : "/og.png"],
    },
  }
}

export default async function ProjectDetailEn({ params }: Props) {
  const encontrado = await buscarTrabajo((await params).slug, "en")
  if (!encontrado) notFound()
  const { project, relatedProjects } = encontrado
  const galleryImages = (project.gallery ?? []).filter(tieneFoto)
  const clientName = project.client ?? project.title
  const dict = dictionaries.en

  return (
    <>
      <ViewTracker slug={project.slug} type="project" />
      <section className="relative h-[300px] md:h-[350px] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('/images/hero1.webp')" }}
        />
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 text-center px-4">
          <p className="text-[#00DEC7] text-sm uppercase tracking-[0.3em] mb-3">
            {project.categoryLabel}
          </p>
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
            {project.title}
          </h1>
          <p className="text-white/80 text-lg md:text-xl max-w-2xl mx-auto">
            {project.description}
          </p>
        </div>
      </section>

      <section className="py-12 lg:py-16 bg-white">
        <div className="mx-auto max-w-5xl px-4 lg:px-8">
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl bg-gray-100">
            <ImagenTrabajo trabajo={project} sizes="(max-width: 1024px) 100vw, 960px" priority />
          </div>
          <div className="mt-8 rounded-2xl bg-white shadow-lg ring-1 ring-black/5 transition-shadow duration-300 hover:shadow-2xl">
            <div className="grid gap-6 p-6 sm:p-8 md:grid-cols-2 lg:grid-cols-3">
              <div className="lg:col-span-2">
                <p className="text-xs uppercase tracking-[0.35em] text-gray-400">Work</p>
                <p className="mt-4 text-base md:text-lg text-gray-600 leading-relaxed">
                  {project.description}
                </p>
              </div>
              <div className="space-y-6">
                <div>
                  <p className="text-xs uppercase tracking-[0.35em] text-gray-400">Client</p>
                  <p className="mt-3 text-base md:text-lg text-gray-700">{clientName}</p>
                </div>
                {project.website?.url ? (
                  <div>
                    <p className="text-xs uppercase tracking-[0.35em] text-gray-400">Website Link</p>
                    <a
                      href={project.website.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex text-base md:text-lg text-black hover:text-[#00DEC7] transition-colors"
                    >
                      {project.website.label || project.website.url}
                    </a>
                  </div>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      </section>

      {galleryImages.length > 0 && (
        <section className="py-12 lg:py-16 bg-gray-50">
          <div className="mx-auto max-w-6xl px-4 lg:px-8">
            <div className="text-center mb-10">
              <h2 className="text-3xl md:text-4xl font-bold text-black">Project Images</h2>
              <p className="mt-2 text-gray-500 uppercase tracking-[0.3em] text-sm">
                Work Overview
              </p>
            </div>
            <GalleryLightbox images={galleryImages} title={project.title} />
          </div>
        </section>
      )}

      <section className="py-12 lg:py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-black">Related Work</h2>
            <p className="mt-2 text-gray-500 uppercase tracking-[0.3em] text-sm">
              {project.categoryLabel}
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {relatedProjects.map((item) => (
              <Link
                key={item.id}
                href={`/en/portfolio/${item.slug}`}
                className="group bg-white border border-gray-100 rounded-xl overflow-hidden hover:shadow-lg transition-all duration-300"
              >
                <div className="relative aspect-[4/3] bg-gray-100">
                  <ImagenTrabajo trabajo={item} sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw" />
                </div>
                <div className="p-5">
                  <p className="text-xs uppercase tracking-[0.3em] text-gray-500">{item.categoryLabel}</p>
                  <h3 className="mt-2 text-lg font-bold text-black group-hover:text-[#00DEC7] transition-colors">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-gray-600 line-clamp-2">{item.description}</p>
                  <span className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-black group-hover:text-[#00DEC7]">
                    View Work
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Trayectoria dict={dict.trayectoria} />

      <ContactFormSection dict={dict.contactForm} />
    </>
  )
}
