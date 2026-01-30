import { ArrowUpRightIcon, StarIcon } from "lucide-react";
import SectionHeader from "../common/section-header";
import { Button } from "../ui/button";
import Link from "next/link";


export default function FeaturedProducts() {
    return (
        <section className="py-20 bg-muted-30">
            <div className="wrapper">
                <div className="flex items-center justify-between mb-8">
                    <SectionHeader
                        title="Destaques do Dia"
                        icon={StarIcon}
                        description="As melhores escolhas da nossa comunidade esta semana" />
                    <Button variant="outline" asChild className="hidden sm:flex">
                        <Link href="/explore">Ver Todos <ArrowUpRightIcon className="size-4"/></Link>
                    </Button>
                </div>
            </div>
        </section>
    )
}