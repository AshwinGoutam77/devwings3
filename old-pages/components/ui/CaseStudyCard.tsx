import React from 'react';
import CountUp from 'react-countup';
import { ActionButton } from './Button';

export interface MetricItem {
  value: number | string;
  label: string;
  suffix?: string;
  icon?: React.ReactNode;
}

export interface CaseStudyCardProps {
  mainImage: string;
  logoImage: string;
  title: string;
  description: string;
  metrics?: MetricItem[];
  linkText: string;
  linkSlug: string;
  index: number;
  category?: string;
}

export const CaseStudyCard: React.FC<CaseStudyCardProps> = ({
  mainImage,
  logoImage,
  title,
  description,
  metrics = [],
  linkText,
  linkSlug,
  category
}) => {
  return (
    // Outer shell: large rounded corners + even inner padding (creates the "frame" look)
    <div className="w-full rounded-[28px] border border-slate-200/70 bg-white p-2.5 sm:p-3 shadow-xs hover:shadow-md transition-shadow duration-300">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-4 lg:gap-x-10 items-center">

        {/* Left Image Section: nested rounded panel with soft gradient background */}
        <div className="lg:col-span-5 relative w-full lg:self-stretch overflow-hidden rounded-[20px] bg-gradient-to-br from-primary/10 via-primary/5 to-white ring-1 ring-inset ring-primary/10 flex items-center justify-center">
          <img
            src={mainImage}
            alt={title || 'Case study'}
            title={title || 'Case study'}
            className="w-full h-auto max-h-80 lg:h-full lg:max-h-none object-cover transition-transform duration-500 hover:scale-[1.03]"
          />
        </div>

        {/* Right Content Section */}
        <div className="lg:col-span-7 flex flex-col justify-between space-y-6 px-3 pb-4 sm:px-5 sm:pb-5 lg:py-6 lg:pr-7 lg:pl-0">

          {/* Header: Logo & Category */}
          <div className="flex items-center gap-3 sm:gap-4">
            <img
              src={logoImage}
              alt={title || 'Logo'}
              title={title || 'Logo'}
              className="h-7 sm:h-8 max-w-28 sm:max-w-40 object-contain shrink min-w-0"
            />
            {category && (
              <>
                <span className="text-slate-300 font-light text-xl shrink-0">|</span>
                <span className="bg-primary/5 text-primary text-xs sm:text-sm font-medium px-3 sm:px-4 py-1.5 rounded-full whitespace-nowrap shrink-0">
                  {category}
                </span>
              </>
            )}
          </div>
          <div className="space-y-3">
            <h3 className="text-xl sm:text-2xl leading-[1.25]">
              {title}
            </h3>
            <p className="text-base sm:text-lg leading-relaxed">
              {description}
            </p>
          </div>

          {/* Metrics Section */}
          {metrics.length > 0 && (
            <div className="grid md:grid-cols-3 grid-cols-2 gap-2 sm:gap-4 rounded-2xl bg-surface border border-slate-100 py-4 px-2 sm:my-2">
              {metrics.map((metric, idx) => {
                const numericValue =
                  typeof metric.value === 'number'
                    ? metric.value
                    : parseInt(metric.value, 10);
                return (
                  <div
                    key={idx}
                    className={`flex flex-col justify-start pl-2 sm:pl-4 border-slate-200 ${idx === 0 ? "" : idx % 2 === 1 ? "border-l" : "md:border-l"}`}
                  >
                    <div className="flex items-center gap-1.5 sm:gap-2 font-bold text-2xl sm:text-4xl">
                      {metric.icon && <span className="text-lg w-10 h-10 rounded-xl bg-primary/10 justify-center items-center sm:text-2xl text-primary sm:flex hidden">{metric.icon}</span>}
                      <span className="tabular-nums">
                        <CountUp end={isNaN(numericValue) ? 0 : numericValue} duration={2.5} />
                        {metric.suffix ?? '+'}
                      </span>
                    </div>
                    <p className="text-slate-500 text-sm font-medium mt-1 sm:leading-normal">
                      {metric.label}
                    </p>
                  </div>
                );
              })}
            </div>
          )}

          {/* Call to Action Link (only when a case study page exists) */}
          {linkSlug && (
            <div className="mt-4">
              <ActionButton slug={linkSlug}>
                Read Case Study
              </ActionButton>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CaseStudyCard;