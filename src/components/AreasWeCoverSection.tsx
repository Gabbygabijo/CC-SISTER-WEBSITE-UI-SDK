import { motion } from 'motion/react';
import { MapImage } from '../assets/images';
import { SERVICE_AREAS, type ServiceArea } from '../data/serviceAreas';
import { EASE_OUT, VIEWPORT_ONCE } from '../lib/motion';
import { Container } from './Container';
import { LocationPinIcon } from './Icons';

function AreaListColumn({ areas }: { areas: ServiceArea[] }) {
  return (
    <ul className="flex flex-col gap-3">
      {areas.map((area) => (
        <li
          key={area.id}
          className="inline-flex items-center gap-1.5 text-[15px] text-ink-body sm:text-[16px]"
        >
          <LocationPinIcon className="h-4.5 w-4.5 shrink-0 text-ink-strong" />
          <span className="font-normal">{area.name}</span>
        </li>
      ))}
    </ul>
  );
}

export function AreasWeCoverSection() {
  const leftColumnAreas = SERVICE_AREAS.filter((area) => area.column === 1);
  const rightColumnAreas = SERVICE_AREAS.filter((area) => area.column === 2);

  return (
    <section
      id="areas"
      className="scroll-mt-12 bg-surface-areas py-14 sm:py-16 lg:py-15.5"
    >
      <Container>
        <div className="mx-auto grid max-w-295 grid-cols-1 items-center gap-9 lg:grid-cols-[minmax(0,1fr)_600px] lg:gap-12 xl:grid-cols-[minmax(0,1fr)_640px] xl:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.5, ease: EASE_OUT }}
          >
            <h2 className="type-section-title text-center text-[26px] leading-[1.22] sm:text-[32px] lg:text-left lg:text-[36px] lg:leading-11">
              Areas We Cover
            </h2>

            <p className="mt-4 max-w-120 text-[15px] leading-normal text-ink-body sm:text-[16px]">
              We provide professional Residential cleaning services across
              London, including:
            </p>

            <div className="mt-5 grid max-w-96 grid-cols-2 gap-x-6 gap-y-2.5 sm:gap-x-11">
              <AreaListColumn areas={leftColumnAreas} />
              <AreaListColumn areas={rightColumnAreas} />
            </div>

            <p className="mt-6 max-w-99 text-[15px] leading-normal text-ink-body sm:text-[16px]">
              If you’re nearby but don’t see your area listed, feel free to{' '}
              <a
                href="#contact"
                className="font-medium text-ink underline decoration-brand underline-offset-4 transition-colors hover:text-brand-hover"
              >
                get in touch
              </a>
              .
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.55, delay: 0.08, ease: EASE_OUT }}
          >
            <img
              src={MapImage}
              alt="Map of South West and West London cleaning service areas"
              className="aspect-2378/1720 h-90 w-full rounded-card-lg border border-brand/25 object-cover shadow-xs sm:h-105 lg:h-112.5 xl:h-116"
            />
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
