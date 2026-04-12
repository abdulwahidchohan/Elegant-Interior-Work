import { portfolioProjects } from "@/lib/portfolio-data";
import { notFound } from "next/navigation";
import Image from "next/image";
import { BeforeAfterSlider } from "@/components/portfolio/before-after-slider";
import { Reveal } from "@/components/reveal";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function ProjectPage({ params }: PageProps) {
  const { id } = await params;
  const project = portfolioProjects.find((p) => p.id === id);

  if (!project) {
    notFound();
  }

  return (
    <div className="min-h-screen pt-20">
      <div className="container mx-auto px-4 py-12">
        <Reveal>
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            {project.title}
          </h1>
        </Reveal>
        <Reveal delay={0.08}>
          <p className="text-muted-foreground text-lg mb-8">{project.description}</p>
        </Reveal>
        <Reveal className="relative aspect-video w-full mb-8" delay={0.12}>
          <Image
            src={project.imageUrl}
            alt={project.title}
            fill
            sizes="100vw"
            className="object-cover rounded-2xl"
            placeholder="blur"
            blurDataURL={project.blurDataURL}
          />
        </Reveal>
        {project.beforeImageUrl && project.afterImageUrl && (
          <Reveal className="mb-12" delay={0.18}>
            <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold mb-6">Before & After</h2>
            <BeforeAfterSlider
              beforeImage={project.beforeImageUrl}
              afterImage={project.afterImageUrl}
              beforeLabel="Before"
              afterLabel="After"
            />
          </Reveal>
        )}
      </div>
    </div>
  );
}
