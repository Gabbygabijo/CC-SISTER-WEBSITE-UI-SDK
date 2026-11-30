import { Tabs, TabsList, TabsPanel, TabsTab } from '@ui-sdk/react/tabs';
import { Toggle, ToggleGroup } from '@ui-sdk/react/toggle';
import { motion } from 'motion/react';
import { lazy, Suspense, useState } from 'react';
import { MapImage } from '../assets/images';
import { SERVICE_AREAS, type ServiceArea } from '../data/serviceAreas';
import { EASE_OUT, VIEWPORT_ONCE } from '../lib/motion';
import { Container } from './Container';
import { LocationPinIcon } from './Icons';

const ServiceAreasMap = lazy(() =>
  import('./ServiceAreasMap').then((mod) => ({ default: mod.ServiceAreasMap })),
);

function AreaListButton({ area }: { area: ServiceArea }) {
  return (
    <Toggle
      value={area.id}
      className="group m-0 inline-flex h-auto w-fit cursor-pointer items-center gap-1.5 rounded-full border-0 bg-transparent px-2.5 py-1 text-left text-[15px] font-normal text-ink-body transition-[colors,transform] hover:translate-x-0.5 hover:bg-brand/15 hover:text-ink active:scale-[0.97] data-pressed:bg-brand data-pressed:text-white data-pressed:shadow-xs data-pressed:hover:bg-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:text-[16px]"
    >
      <LocationPinIcon className="h-4.5 w-4.5 shrink-0 text-ink-strong transition-colors group-hover:text-brand-hover group-data-pressed:text-white" />
      <span className="font-normal">{area.name}</span>
    </Toggle>
  );
}

export function AreasWeCoverSection() {
  const [activeAreaId, setActiveAreaId] = useState<string | null>(null);
  const [selectionNonce, setSelectionNonce] = useState(0);
  const [mapMode, setMapMode] = useState<'static' | 'interactive'>('static');

  const leftColumnAreas = SERVICE_AREAS.filter((area) => area.column === 1);
  const rightColumnAreas = SERVICE_AREAS.filter((area) => area.column === 2);

  const handleSelectArea = (id: string) => {
    setActiveAreaId(id);
    setSelectionNonce((n) => n + 1);
    setMapMode('interactive');
  };

  const handleResetView = () => {
    setActiveAreaId(null);
    setSelectionNonce((n) => n + 1);
  };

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

            <ToggleGroup
              value={activeAreaId ? [activeAreaId] : []}
              onValueChange={(next) => {
                const selected = next[0] ?? null;
                if (selected) {
                  handleSelectArea(selected);
                } else {
                  handleResetView();
                }
              }}
              aria-label="London service areas"
              className="-mx-2.5 mt-5 grid max-w-96 grid-cols-2 gap-x-6 gap-y-2.5 p-0 sm:gap-x-11"
            >
              <div className="flex flex-col gap-2">
                {leftColumnAreas.map((area) => (
                  <AreaListButton key={area.id} area={area} />
                ))}
              </div>

              <div className="flex flex-col gap-2">
                {rightColumnAreas.map((area) => (
                  <AreaListButton key={area.id} area={area} />
                ))}
              </div>
            </ToggleGroup>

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
            <Tabs
              value={mapMode}
              onValueChange={(value) => {
                if (value === 'static' || value === 'interactive') {
                  setMapMode(value);
                }
              }}
              className="flex flex-col gap-3"
            >
              <TabsList
                aria-label="Map view"
                className="flex items-center justify-end gap-1.5 border-b-0 text-[12px] font-medium"
              >
                <TabsTab
                  value="static"
                  className="mb-0 h-auto cursor-pointer rounded-full border-b-0 bg-surface/80 px-3.5 py-1.5 text-[12px] font-medium text-ink-body transition-colors hover:bg-surface hover:text-ink data-selected:bg-brand data-selected:text-white data-selected:shadow-xs data-selected:hover:bg-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                >
                  Static Image
                </TabsTab>
                <TabsTab
                  value="interactive"
                  className="mb-0 h-auto cursor-pointer rounded-full border-b-0 bg-surface/80 px-3.5 py-1.5 text-[12px] font-medium text-ink-body transition-colors hover:bg-surface hover:text-ink data-selected:bg-brand data-selected:text-white data-selected:shadow-xs data-selected:hover:bg-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                >
                  Live Interactive Map
                </TabsTab>
              </TabsList>

              <TabsPanel value="static" className="pt-0">
                <img
                  src={MapImage}
                  alt="Static preview of South West and West London cleaning service areas"
                  className="aspect-2378/1720 h-90 w-full rounded-card-lg border border-brand/25 object-cover shadow-xs sm:h-105 lg:h-112.5 xl:h-116"
                />
              </TabsPanel>

              <TabsPanel value="interactive" className="pt-0">
                <Suspense
                  fallback={
                    <div className="flex h-90 w-full items-center justify-center rounded-card-lg border border-brand/25 bg-surface-faq text-[14px] text-ink-body sm:h-105 lg:h-112.5 xl:h-116">
                      Loading coverage map…
                    </div>
                  }
                >
                  <ServiceAreasMap
                    areas={SERVICE_AREAS}
                    activeAreaId={activeAreaId}
                    selectionNonce={selectionNonce}
                    onSelectArea={handleSelectArea}
                    onResetView={handleResetView}
                  />
                </Suspense>
              </TabsPanel>
            </Tabs>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
