import fs from "node:fs";
import path from "node:path";
import Image from "next/image";
import { s14 } from "@/lib/content";
import { PhotoPlaceholder, photoToneClass } from "@/components/media/Photo";
import { estelaPhotos } from "@/lib/photos";
import { FrameLabel } from "@/components/system/refine";
import { GUTTER, Prose, Title } from "@/components/system/type";

/**
 * Foto da Estela: arquivo local em public/img/photo/estela/ (fora do git até a aprovação dela).
 * Enquanto não aprovada, só aparece onde o arquivo existe localmente; no deploy vira placeholder.
 */
const estela = estelaPhotos.sentada;
const estelaAvailable = fs.existsSync(path.join(process.cwd(), "public", estela.src));

/**
 * Seção 14 — página cheia ink. Pacote de dezembro: título no padrão único ("QUEM É /
 * ESTELA ALBANI", sem palavra monumental), só texto (sem anos nem linha do tempo) e o
 * retrato ao lado, apontado pelo texto.
 */
export function AboutEstela() {
  return (
    <section data-section="14" className="relative bg-ink-band text-paper">
      <div className={`${GUTTER} grid gap-10 pad-section lg:grid-cols-12 lg:gap-[3vw]`}>
        {/* Celular: rótulo no fluxo (não cobre o título); desktop: no canto da seção. */}
        <FrameLabel className="text-lilac max-lg:static max-lg:-mb-4 lg:top-7 lg:left-[4vw]">
          DIRETORA DE ELENCO E CULTURAL · MENTORA · CONSULTORA DE IMAGEM E CARREIRA · TERAPEUTA INTEGRATIVA
        </FrameLabel>
        <div className="lg:col-span-7">
          <Title lead={s14.lead} impact={s14.impact} leadClass="text-lilac" />
          <Prose paragraphs={s14.paragraphs} className="mt-8 max-w-[60ch]" />
        </div>
        <div data-cursor="photo" className="w-[70%] max-w-[340px] lg:col-span-4 lg:col-start-9 lg:w-full lg:max-w-none lg:self-center">
          {estelaAvailable ? (
            <Image
              src={estela.src}
              alt={estela.alt}
              width={estela.width}
              height={estela.height}
              sizes="(min-width: 1024px) 30vw, 70vw"
              className={`h-auto w-full ${photoToneClass(estela)}`}
            />
          ) : (
            <PhotoPlaceholder label="Foto da Estela aguardando aprovação" className="aspect-[1100/1888] w-full" />
          )}
        </div>
      </div>
    </section>
  );
}
