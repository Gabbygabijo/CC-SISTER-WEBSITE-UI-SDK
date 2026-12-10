import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from '@ui-sdk/react/collapsible';
import { ChevronDownIcon, CircleMinusIcon } from './Icons';

export interface ResidentialService {
  id: string;
  title: string;
  price?: {
    amount: string;
    unit: string;
  };
  description: string;
  included: string[];
}

interface ServiceAccordionItemProps {
  service: ResidentialService;
  isExpanded: boolean;
  onOpenChange: (id: string, open: boolean) => void;
  showDivider?: boolean;
}

export function ServiceAccordionItem({
  service,
  isExpanded,
  onOpenChange,
  showDivider = true,
}: ServiceAccordionItemProps) {
  return (
    <Collapsible
      open={isExpanded}
      onOpenChange={(open) => onOpenChange(service.id, open)}
      className={[
        'py-6 first:pt-0 sm:py-7',
        showDivider ? 'border-b border-line' : 'pb-0',
      ].join(' ')}
    >
      <div className="flex flex-wrap items-center gap-x-3.5 gap-y-2">
        <h3 className="type-card-title text-[20px] sm:text-[22px] lg:text-[24px]">
          {service.title}
        </h3>

        {service.price && (
          <span className="inline-flex shrink-0 items-baseline gap-1 rounded-card-sm border border-brand/75 bg-surface px-3 py-1.5 text-ink">
            <span className="text-[18px] font-semibold leading-none sm:text-[20px]">
              {service.price.amount}
            </span>
            <span className="text-[11px] font-normal leading-none text-ink-body sm:text-[12px]">
              {service.price.unit}
            </span>
          </span>
        )}
      </div>

      <p className="mt-2.5 text-[15px] font-normal leading-normal text-ink-body sm:mt-3 sm:text-[16px]">
        {service.description}
      </p>

      <CollapsibleTrigger className="group mt-3 inline-flex min-h-0 w-auto cursor-pointer items-center gap-1.25 border-0 bg-transparent p-0 text-left text-[15px] font-semibold leading-[1.49] text-brand transition-colors hover:bg-transparent hover:text-brand-hover active:scale-[0.98] sm:mt-3.5 sm:text-[16px]">
        <span aria-hidden="true">What is typically included</span>
        <span className="sr-only">
          What is typically included for {service.title}
        </span>
        <ChevronDownIcon className="h-5 w-5 transition-transform duration-200 group-data-open:rotate-180" />
      </CollapsibleTrigger>

      <CollapsiblePanel className="overflow-hidden text-inherit">
        <ul className="mt-4 grid grid-cols-1 gap-x-9.25 gap-y-3.5 sm:mt-5 sm:grid-flow-col sm:grid-cols-2 sm:grid-rows-2">
          {service.included.map((item) => (
            <li
              key={item}
              className="flex items-center gap-2.25 text-[15px] leading-[1.45] text-ink-body transition-transform duration-150 hover:translate-x-1 sm:text-[16px]"
            >
              <CircleMinusIcon className="h-5 w-5 shrink-0 text-brand" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </CollapsiblePanel>
    </Collapsible>
  );
}
