"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel"

export type ProjectPhase = {
  src: string
  phase: string
  caption?: string
}

type ProjectGalleryProps = {
  images: ProjectPhase[]
  alt: string
}

/**
 * Carrusel de fases embebido dentro de la tarjeta de un proyecto.
 * Reutiliza el Carousel (embla) de shadcn ubicado en components/ui/carousel.tsx.
 */
export function ProjectGallery({ images, alt }: ProjectGalleryProps) {
  const [api, setApi] = useState<CarouselApi>()
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    if (!api) return
    setCurrent(api.selectedScrollSnap())
    const onSelect = () => setCurrent(api.selectedScrollSnap())
    api.on("select", onSelect)
    api.on("reInit", onSelect)
    return () => {
      api.off("select", onSelect)
    }
  }, [api])

  return (
    <Carousel
      setApi={setApi}
      opts={{ loop: true }}
      className="h-full w-full"
      // El carrusel captura las flechas del teclado; evitamos que se propaguen al abrir la tarjeta.
      onClick={(e) => e.stopPropagation()}
    >
      <CarouselContent className="ml-0 h-48">
        {images.map((image, index) => (
          <CarouselItem key={index} className="relative h-48 pl-0">
            <Image
              src={image.src}
              alt={`${alt} — ${image.phase}`}
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
            {/* Etiqueta de la fase */}
            <div className="absolute bottom-3 left-3 right-12 z-10">
              <span className="inline-block rounded-full bg-[#B13BFF]/90 px-3 py-1 text-xs font-semibold text-black">
                {image.phase}
              </span>
              {image.caption && (
                <p className="mt-1 text-xs text-gray-200 line-clamp-1 drop-shadow">
                  {image.caption}
                </p>
              )}
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>

      {/* Controles reposicionados dentro de la tarjeta (por defecto quedarían fuera) */}
      <CarouselPrevious className="left-2 z-20 h-8 w-8 border-none bg-black/50 text-white hover:bg-[#B13BFF] hover:text-black" />
      <CarouselNext className="right-2 z-20 h-8 w-8 border-none bg-black/50 text-white hover:bg-[#B13BFF] hover:text-black" />

      {/* Indicadores de posición */}
      <div className="absolute top-3 left-1/2 z-10 flex -translate-x-1/2 gap-1.5">
        {images.map((_, index) => (
          <button
            key={index}
            type="button"
            aria-label={`Ir a la fase ${index + 1}`}
            onClick={(e) => {
              e.stopPropagation()
              api?.scrollTo(index)
            }}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              current === index ? "w-5 bg-[#B13BFF]" : "w-1.5 bg-white/50"
            }`}
          />
        ))}
      </div>
    </Carousel>
  )
}
