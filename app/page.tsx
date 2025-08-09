"use client";
import { useCallback } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Particles from "react-tsparticles";
import { loadSlim } from "tsparticles-slim";
import type { Container, Engine } from "tsparticles-engine";
import {
  Zap,
  Smartphone,
  Globe,
  BarChart3,
  MessageCircle,
  Clock,
  Users,
  Star,
  ArrowRight,
  CheckCircle,
  Sparkles,
} from "lucide-react";
import { useRouter } from "next/navigation";
import {
  botPackages,
  landingPackages,
  particlesOptions,
  partners,
  processSteps,
} from "@/lib/data";
import ProcessSteps from "@/components/process-steps";
import Tooltip from "@/components/tooltip";

export default function FfontanaLanding() {
  const router = useRouter();
  const particlesInit = useCallback(async (engine: Engine) => {
    await loadSlim(engine);
  }, []);

  const particlesLoaded = useCallback(
    async (container: Container | undefined) => {},
    []
  );

  const handleClick = (destination: string) => {
    router.push(destination);
  };

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden relative">
      {/* TSParticles Background */}
      <Particles
        id="tsparticles"
        init={particlesInit}
        loaded={particlesLoaded}
        options={particlesOptions}
        className="absolute inset-0 z-0"
      />

      {/* All content with relative z-index to appear above particles */}
      <div className="relative z-20">
        {/* Hero Section */}
        <section className="relative min-h-screen flex items-center justify-center px-4">
          <div className="text-center max-w-4xl mx-auto">
            <div className="mb-8">
              <Badge className="bg-[#B13BFF]/20 text-[#B13BFF] border-[#B13BFF]/30 mb-4">
                ffontana.dev
              </Badge>
              <h1
                className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 p-3
               bg-gradient-to-r from-[#B13BFF] via-[#7D1EFF] to-[#471396]
               bg-clip-text text-transparent
               bg-[length:200%_200%] animate-wave"
              >
                Soluciones digitales personalizadas para tu negocio
              </h1>
              <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-2xl mx-auto">
                Creamos experiencias digitales únicas que combinan diseño
                atractivo y funcionalidad avanzada. Desde landing pages
                optimizadas hasta chatbots inteligentes, ¡Tenemos la solución
                perfecta para tu empresa!
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Tooltip content="Salir a WhatsApp" position="top">
                <Button
                  size="lg"
                  className="bg-[#B13BFF] hover:bg-[#A4DD00] text-black font-semibold px-8 py-4 rounded-full transition-all duration-300 hover:shadow-lg hover:shadow-[#B13BFF]/25 hover:scale-105"
                >
                  Solicitar asesoramiento
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Tooltip>
              <Tooltip
                content="Interactua con las demostraciones!"
                position="top"
              >
                <Button
                  size="lg"
                  onClick={() => handleClick("/showcase")}
                  variant="outline"
                  className="border-[#B13BFF] text-[#B13BFF] hover:bg-[#B13BFF] hover:text-black px-8 py-4 rounded-full transition-all duration-300 hover:shadow-lg hover:shadow-[#B13BFF]/25 bg-transparent"
                >
                  Ver ejemplos
                  <Sparkles className="ml-2 h-5 w-5" />
                </Button>
              </Tooltip>
            </div>
          </div>
        </section>

        {/* Landing Page Services */}
        <section className="py-20 px-4">
          <div data-aos="fade-in" className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-[#B13BFF] to-[#471396] bg-clip-text text-transparent">
                Landing Pages que Convierten
              </h2>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                Diseños optimizados para maximizar tus conversiones y hacer
                crecer tu negocio
              </p>
            </div>

            {/* Benefits */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
              {[
                {
                  icon: Globe,
                  title: "SEO Optimizado",
                  desc: "Posicionamiento garantizado",
                },
                {
                  icon: Smartphone,
                  title: "Mobile First",
                  desc: "Perfecto en todos los dispositivos",
                },
                {
                  icon: Zap,
                  title: "Carga Rápida",
                  desc: "Velocidad de carga optimizada",
                },
                {
                  icon: BarChart3,
                  title: "Analytics Ready",
                  desc: "Integración con CRM y métricas",
                },
              ].map((benefit, index) => (
                <div key={index} className="text-center group">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-[#B13BFF]/10 flex items-center justify-center group-hover:bg-[#B13BFF]/20 transition-all duration-300">
                    <benefit.icon className="h-8 w-8 text-[#B13BFF]" />
                  </div>
                  <h3 className="font-semibold text-[#B13BFF] mb-2">
                    {benefit.title}
                  </h3>
                  <p className="text-sm text-gray-400">{benefit.desc}</p>
                </div>
              ))}
            </div>

            {/* Process Steps */}
            <section className="py-20 px-4">
              <ProcessSteps
                title="Nuestro proceso para crear tu página web optimizada"
                steps={processSteps}
                layout="horizontal"
              />
            </section>

            {/* Packages */}
            <div className="grid md:grid-cols-3 gap-8">
              {landingPackages.map((pkg, index) => (
                <Card
                  key={index}
                  className={`bg-gray-900/50 border-gray-800 hover:border-[#B13BFF]/50 transition-all duration-300 ${
                    pkg.popular ? "ring-2 ring-[#B13BFF]/30 scale-105" : ""
                  }`}
                >
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <CardTitle className="text-[#B13BFF]">
                        {pkg.name}
                      </CardTitle>
                      {pkg.popular && (
                        <Badge className="bg-[#B13BFF] text-black">
                          Mejor valuado
                        </Badge>
                      )}
                    </div>
                    <div className="flex items-baseline gap-2">
                      <span className="text-3xl font-bold text-white">
                        {pkg.price}
                      </span>
                      <span className="text-gray-400">UYU</span>
                    </div>
                    <CardDescription className="text-[#B13BFF]">
                      Entrega: {pkg.delivery}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3">
                      {pkg.features.map((feature, i) => (
                        <li key={i} className="flex items-center gap-2">
                          <CheckCircle className="h-4 w-4 text-[#B13BFF]" />
                          <span className="text-sm text-gray-300">
                            {feature}
                          </span>
                        </li>
                      ))}
                    </ul>
                    <Button className="w-full mt-6 bg-[#B13BFF] hover:bg-[#A4DD00] text-black">
                      Elegir Plan
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* WhatsApp Bots with AI */}
        <section className="py-20 px-4 bg-gray-900/20">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-[#B13BFF] to-[#471396] bg-clip-text text-transparent">
                Bots con IA para WhatsApp
              </h2>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                Automatiza tus ventas y brinda soporte 24/7 con inteligencia
                artificial avanzada
              </p>
            </div>

            {/* Use Cases */}
            <div className="grid md:grid-cols-3 gap-8 mb-16">
              {[
                {
                  icon: MessageCircle,
                  title: "Automatización de Ventas",
                  desc: "Convierte leads en clientes automáticamente",
                },
                {
                  icon: Clock,
                  title: "Soporte 24/7",
                  desc: "Atiende a tus clientes en cualquier momento",
                },
                {
                  icon: Users,
                  title: "Generación de Leads",
                  desc: "Captura y califica prospectos de forma inteligente",
                },
              ].map((useCase, index) => (
                <div key={index} className="text-center group">
                  <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-[#B13BFF]/10 flex items-center justify-center group-hover:bg-[#B13BFF]/20 transition-all duration-300">
                    <useCase.icon className="h-10 w-10 text-[#B13BFF]" />
                  </div>
                  <h3 className="text-xl font-semibold text-[#B13BFF] mb-3">
                    {useCase.title}
                  </h3>
                  <p className="text-gray-400">{useCase.desc}</p>
                </div>
              ))}
            </div>

            {/* Bot Packages */}
            <div className="grid md:grid-cols-3 gap-8">
              {botPackages.map((pkg, index) => (
                <Card
                  key={index}
                  className={`bg-gray-900/50 border-gray-800 hover:border-[#B13BFF]/50 transition-all duration-300 ${
                    pkg.popular ? "ring-2 ring-[#B13BFF]/30 scale-105" : ""
                  }`}
                >
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <CardTitle className="text-[#B13BFF]">
                        {pkg.name}
                      </CardTitle>
                      {pkg.popular && (
                        <Badge className="bg-[#B13BFF] text-black">
                          Popular
                        </Badge>
                      )}
                    </div>
                    <div className="flex items-baseline gap-2">
                      <span className="text-3xl font-bold text-white">
                        {pkg.price}
                      </span>
                      <span className="text-gray-400">USD</span>
                    </div>
                    <CardDescription className="text-[#B13BFF]">
                      Entrega: {pkg.delivery}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3">
                      {pkg.features.map((feature, i) => (
                        <li key={i} className="flex items-center gap-2">
                          <CheckCircle className="h-4 w-4 text-[#B13BFF]" />
                          <span className="text-sm text-gray-300">
                            {feature}
                          </span>
                        </li>
                      ))}
                    </ul>
                    <Button className="w-full mt-6 bg-[#B13BFF] hover:bg-[#A4DD00] text-black">
                      Elegir Plan
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Clients Section */}
        <section className="py-20 px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-5xl font-bold mb-8 bg-gradient-to-r from-[#B13BFF] to-[#471396] bg-clip-text text-transparent">
              Sé nuestro primer caso de éxito
            </h2>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Únete a nosotros en este emocionante viaje. Conviértete en nuestro
              primer cliente destacado y obtén beneficios exclusivos.
            </p>
            <Button
              size="lg"
              className="bg-[#B13BFF] hover:bg-[#A4DD00] text-black font-semibold px-8 py-4 rounded-full transition-all duration-300 hover:shadow-lg hover:shadow-[#B13BFF]/25 hover:scale-105"
            >
              Quiero ser el primero
              <Star className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </section>

        {/* Partners Carousel */}
        <section className="py-16 px-4 bg-gray-900/20">
          <div className="max-w-7xl mx-auto">
            <h3 className="text-2xl font-bold text-center mb-12 text-[#B13BFF]">
              Integraciones con las mejores plataformas
            </h3>
            <div className="overflow-hidden">
              <div className="flex animate-scroll">
                {[...partners, ...partners].map((partner, index) => (
                  <div key={index} className="flex-shrink-0 mx-8">
                    <div className="w-32 h-16 bg-gray-800/50 rounded-lg flex items-center justify-center border border-gray-700 hover:border-[#B13BFF]/50 transition-all duration-300">
                      <span className="text-gray-400 font-semibold text-sm">
                        {partner}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials Placeholder */}
        <section className="py-20 px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-[#B13BFF] to-[#471396] bg-clip-text text-transparent">
              Lo que dicen nuestros clientes
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              {[1, 2, 3].map((i) => (
                <Card
                  key={i}
                  className="bg-gray-900/50 border-gray-800 hover:border-[#B13BFF]/50 transition-all duration-300"
                >
                  <CardContent className="p-6">
                    <div className="flex items-center gap-2 mb-4">
                      {[...Array(5)].map((_, j) => (
                        <Star
                          key={j}
                          className="h-4 w-4 text-[#B13BFF] fill-current"
                        />
                      ))}
                    </div>
                    <p className="text-gray-300 mb-4 italic">
                      "Próximamente testimonios de nuestros clientes
                      satisfechos..."
                    </p>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-[#B13BFF]/20 rounded-full flex items-center justify-center">
                        <Users className="h-5 w-5 text-[#B13BFF]" />
                      </div>
                      <div>
                        <p className="font-semibold text-[#B13BFF]">
                          Cliente {i}
                        </p>
                        <p className="text-sm text-gray-400">Empresa</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-20 px-4 bg-gradient-to-r from-gray-900 to-black">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-5xl font-bold mb-8 bg-gradient-to-r from-[#B13BFF] to-[#471396] bg-clip-text text-transparent">
              Tu próximo cliente está a un clic
            </h2>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              No esperes más. Transforma tu negocio con soluciones digitales que
              realmente funcionan.
            </p>
            <Button
              size="lg"
              className="bg-[#B13BFF] hover:bg-[#A4DD00] text-black font-semibold px-12 py-6 rounded-full transition-all duration-300 hover:shadow-lg hover:shadow-[#B13BFF]/25 hover:scale-105 text-lg"
            >
              Contactar por WhatsApp
              <MessageCircle className="ml-3 h-6 w-6" />
            </Button>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-8 px-4 border-t border-gray-800">
          <div className="max-w-7xl mx-auto text-center">
            <p className="text-gray-400">
              © 2024 ffontana.dev - Soluciones digitales personalizadas
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}
