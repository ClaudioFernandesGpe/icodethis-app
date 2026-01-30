import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
    ArrowRightIcon,
    EyeIcon,
    RocketIcon,
    SparklesIcon,
    UsersIcon,
} from "lucide-react";
import Link from "next/link";
import StatsCard from "./stats-card";

export default function HeroSection() {
    const LiveBadge = () => {
        return (
            <Badge variant="outline" className="px-4 py-2 text-xs lg:text-sm backdrop-blur-sm mb-8">
                <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-pink-700 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-pink-700" />
                </span>
                <span className="text-muted-foreground text-sm">
                    Junte-se a comunidade de criadores.
                </span>
            </Badge>
        )
    }

    const statsData = [
        {
            icon: RocketIcon, value: "2.5K+", label: "Projetos Compartilhados"
        },
        {
            icon: UsersIcon, value: "1K+", label: "Desenvolvedores Ativos", hasBorder: true
        },
        {
            icon: EyeIcon, value: "50K+", label: "Visitantes Mensais"
        }
    ]

    return (
        <section className="relative overflow-hidden bg-linear-to-b from-background via-background to-muted/20">
            <div className="wrapper">
                <div className="flex flex-col justify-center items-center lg:py-24 py-12 text-center">
                    <LiveBadge />
                    <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 tracking-tight max-w-5xl">Compartilhe o que você construiu e descubra o que está sendo lançado.</h1>
                    <p className="text-lg sm:text-xl text-muted-foreground mb-8 leading-relaxed max-w-2xl">Uma plataforma comunitária para criadores mostrarem seus aplicativos, ferramentas de IA,
                        produtos SaaS e projetos criativos. Lançamentos autênticos,
                        construtores reais, feedback genuíno.</p>
                    <div className="flex flex-col sm:flex-row gap-4 mb-16">
                        <Button asChild size="lg" className="text-base px-8 shadow-lg">
                            <Link href="/submit">
                                <SparklesIcon size="5" />
                                Compartilhe Seu Projeto
                            </Link>
                        </Button>
                        <Button asChild size="lg" className="text-base px-8 shadow-lg" variant="secondary">
                            <Link href="/explore">
                                Explore Projetos
                                <ArrowRightIcon size="5" />
                            </Link>
                        </Button>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-12 w-full-2xl w-full">
                        {statsData.map((stat) => (
                            <StatsCard key={stat.label} {...stat} />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}