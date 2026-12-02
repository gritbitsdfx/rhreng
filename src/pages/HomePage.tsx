import { useEffect, useState, type FormEvent } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Cog,
  MapPin,
  Phone,
  Truck,
  Wrench,
} from 'lucide-react';
import { EngineeringImage } from '../components/EngineeringImage';
import {
  COMPANY,
  DIVISION_OPTIONS,
  HERO_METRICS,
  IMAGES,
  LEADERSHIP_TEAM,
  SPEC_MATRIX,
  type DivisionId,
  type PageRoute,
} from '../data/rhrData';

interface HomePageProps {
  selectedDivision: DivisionId;
  onSelectDivision: (division: DivisionId) => void;
  onNavigate: (page: PageRoute, sectionId?: string) => void;
}

interface InquiryErrors {
  name?: string;
  phone?: string;
  details?: string;
}

export function HomePage({
  selectedDivision,
  onSelectDivision,
  onNavigate,
}: HomePageProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [division, setDivision] = useState<DivisionId>(selectedDivision);
  const [details, setDetails] = useState('');
  const [errors, setErrors] = useState<InquiryErrors>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    setDivision(selectedDivision);
  }, [selectedDivision]);

  const handleScheduleDivision = (div: DivisionId) => {
    onSelectDivision(div);
    setDivision(div);
    setSubmittedRef(null);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: InquiryErrors = {};

    if (!name.trim()) {
      nextErrors.name = 'Enter your name and company.';
    }
    const cleanPhone = phone.trim();
    if (!cleanPhone || cleanPhone.replace(/[^\d+]/g, '').length < 7) {
      nextErrors.phone = 'Enter a valid direct phone number.';
    }
    if (!details.trim()) {
      nextErrors.details = 'Describe your unit, trailer, or machining requirements.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    const ticketCode = `RHR-${String(Date.now()).slice(-4)}`;
    setSubmittedRef(ticketCode);
    setName('');
    setPhone('');
    setDetails('');
  };

  return (
    <>
      {/* High-Impact Hero Section */}
      <section className="relative border-b border-outline-variant bg-surface-container-lowest overflow-hidden">
        <div className="relative max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 min-h-[600px]">
          {/* Left Content Column */}
          <div className="lg:col-span-7 relative z-10 px-page-margin py-section flex flex-col justify-center gap-gutter-lg bg-surface-container-lowest/90 lg:bg-transparent">
            <div className="inline-flex items-center gap-gutter-sm self-start px-3 py-1.5 bg-surface-container border border-outline-variant rounded-sm">
              <span className="w-2 h-2 bg-secondary rounded-none shrink-0" aria-hidden="true" />
              <span className="font-mono text-label-sm uppercase text-primary tabular-nums">
                {COMPANY.tagline} • MILNERTON, CAPE TOWN
              </span>
            </div>

            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance uppercase">
              Heavy-Duty Engineering Built for Zero Downtime
            </h1>

            <p className="font-body text-body-lg text-on-surface-variant text-pretty max-w-prose">
              RHR Engineering PTY LTD is a mechanical engineering facility in Milnerton, Cape Town
              specializing in heavy-duty truck and trailer repairs alongside precision machining.
              When commercial rigs or plant equipment stop, our technicians get you back on the
              road.
            </p>

            <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-sm">
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 bg-secondary text-on-secondary rounded-sm font-label text-label-lg uppercase tracking-wider hover:bg-secondary-container hover:text-on-secondary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-colors duration-state-change ease-state-change cursor-pointer whitespace-nowrap"
              >
                <span>Contact Shop Directly</span>
              </a>

              <a
                href="#services"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 bg-surface-container border border-outline text-primary rounded-sm font-label text-label-lg uppercase tracking-wider hover:bg-surface-container-high hover:border-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-colors duration-state-change ease-state-change cursor-pointer whitespace-nowrap"
              >
                <span>View Shop Services</span>
              </a>
            </div>
          </div>

          {/* Right Machinery Visual Column */}
          <div className="lg:col-span-5 relative min-h-[340px] lg:min-h-full border-t lg:border-t-0 lg:border-l border-outline-variant">
            <EngineeringImage
              src={IMAGES.heroMachinery.src}
              alt={IMAGES.heroMachinery.alt}
              fallbackTitle={IMAGES.heroMachinery.fallbackTitle}
              fallbackMeta={IMAGES.heroMachinery.fallbackMeta}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest via-transparent to-transparent lg:bg-gradient-to-r lg:from-surface-container-lowest/80 lg:via-transparent lg:to-transparent pointer-events-none" />
            <div className="absolute bottom-gutter-lg left-gutter-lg right-gutter-lg bg-surface-container-lowest/95 border border-outline-variant p-gutter-md rounded-sm flex items-center justify-between gap-gutter-md">
              <div className="flex flex-col">
                <span className="font-mono text-label-sm uppercase text-secondary">
                  ACTIVE FLOOR CAPACITY
                </span>
                <span className="font-title text-title-md text-on-surface tabular-nums">
                  65,000 SQ FT // 24-HOUR BAY TURNAROUND
                </span>
              </div>
              <Cog className="w-6 h-6 text-primary shrink-0" aria-hidden="true" />
            </div>
          </div>
        </div>

        {/* Structural Key Metrics Grid */}
        <div className="border-t border-outline-variant bg-surface-container-low">
          <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 divide-x divide-outline-variant">
            {HERO_METRICS.map((metric) => (
              <div key={metric.label} className="p-gutter-lg flex flex-col gap-gutter-xs">
                <span className="font-mono text-label-sm uppercase text-on-surface-variant">
                  {metric.label}
                </span>
                <span
                  className={`font-headline text-headline-lg-mobile md:text-headline-lg tabular-nums ${
                    metric.tone === 'primary'
                      ? 'text-primary'
                      : metric.tone === 'secondary'
                        ? 'text-secondary'
                        : 'text-on-surface'
                  }`}
                >
                  {metric.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Services Section */}
      <section id="services" className="scroll-mt-28 border-b border-outline-variant bg-surface py-section">
        <div className="max-w-7xl mx-auto px-page-margin flex flex-col gap-gutter-xl">
          {/* Section Header */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-end border-b border-outline-variant pb-gutter-lg">
            <div className="lg:col-span-7 flex flex-col gap-gutter-sm">
              <span className="font-mono text-label-sm uppercase text-secondary">
                CORE INDUSTRIAL DIVISIONS
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance uppercase">
                Truck Repair &amp; Precision Manufacturing
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                Every division operates on strict industrial tolerances and scheduled turnaround
                commitments, backed by in-house metallurgical testing and full-frame alignment rigs.
              </p>
            </div>
          </div>

          {/* Primary 2-Column Photo Feature Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-lg items-stretch">
            <article className="flex flex-col bg-surface-container border border-outline-variant rounded-sm overflow-hidden h-full">
              <div className="aspect-[4/3] w-full bg-surface-container-lowest overflow-hidden border-b border-outline-variant">
                <EngineeringImage
                  src={IMAGES.truckRepair.src}
                  alt={IMAGES.truckRepair.alt}
                  fallbackTitle={IMAGES.truckRepair.fallbackTitle}
                  fallbackMeta={IMAGES.truckRepair.fallbackMeta}
                  className="w-full h-full object-cover"
                />
              </div>
              <header className="px-gutter-lg pt-gutter-lg pb-gutter-sm flex flex-col gap-gutter-xs">
                <span className="font-mono text-label-sm uppercase text-secondary tabular-nums">
                  DIVISION 01 // TRUCKS &amp; TRAILERS
                </span>
                <h3 className="font-headline text-headline-md text-on-surface uppercase">
                  Heavy-Duty Truck &amp; Trailer Repair
                </h3>
              </header>
              <div className="px-gutter-lg pb-gutter-lg flex-1 flex flex-col justify-between gap-gutter-lg">
                <p className="font-body text-body-md text-on-surface-variant text-pretty">
                  Complete commercial truck and trailer mechanical repairs, powertrain rebuilds,
                  suspension &amp; axle servicing, air-brake systems, and chassis straightening for
                  Western Cape fleets.
                </p>
                <div className="pt-gutter-md border-t border-outline-variant grid grid-cols-2 gap-gutter-md">
                  <div className="flex flex-col">
                    <span className="font-mono text-label-sm uppercase text-on-surface-variant">
                      BAY CLEARANCE
                    </span>
                    <span className="font-mono text-mono-md text-on-surface tabular-nums">
                      18 FT DOORS
                    </span>
                  </div>
                  <div className="flex flex-col">
                    <span className="font-mono text-label-sm uppercase text-on-surface-variant">
                      DIAGNOSTICS
                    </span>
                    <span className="font-mono text-mono-md text-on-surface">
                      CUMMINS / CAT / DETROIT
                    </span>
                  </div>
                </div>
              </div>
            </article>

            <article className="flex flex-col bg-surface-container border border-outline-variant rounded-sm overflow-hidden h-full">
              <div className="aspect-[4/3] w-full bg-surface-container-lowest overflow-hidden border-b border-outline-variant">
                <EngineeringImage
                  src={IMAGES.precisionCnc.src}
                  alt={IMAGES.precisionCnc.alt}
                  fallbackTitle={IMAGES.precisionCnc.fallbackTitle}
                  fallbackMeta={IMAGES.precisionCnc.fallbackMeta}
                  className="w-full h-full object-cover"
                />
              </div>
              <header className="px-gutter-lg pt-gutter-lg pb-gutter-sm flex flex-col gap-gutter-xs">
                <span className="font-mono text-label-sm uppercase text-secondary tabular-nums">
                  DIVISION 02 // CNC &amp; TOOLING
                </span>
                <h3 className="font-headline text-headline-md text-on-surface uppercase">
                  Precision CNC Manufacturing
                </h3>
              </header>
              <div className="px-gutter-lg pb-gutter-lg flex-1 flex flex-col justify-between gap-gutter-lg">
                <p className="font-body text-body-md text-on-surface-variant text-pretty">
                  Multi-axis CNC milling, large-bore turning, custom spline cutting, and
                  reverse-engineered replacement shafts machined from 4140 chromoly, stainless, and
                  hardened tool steels.
                </p>
                <div className="pt-gutter-md border-t border-outline-variant grid grid-cols-2 gap-gutter-md">
                  <div className="flex flex-col">
                    <span className="font-mono text-label-sm uppercase text-on-surface-variant">
                      REPEATABILITY
                    </span>
                    <span className="font-mono text-mono-md text-on-surface tabular-nums">
                      ±0.0005 INCH
                    </span>
                  </div>
                  <div className="flex flex-col">
                    <span className="font-mono text-label-sm uppercase text-on-surface-variant">
                      MAX SWING
                    </span>
                    <span className="font-mono text-mono-md text-on-surface tabular-nums">
                      48 IN × 160 IN
                    </span>
                  </div>
                </div>
              </div>
            </article>
          </div>

          {/* Secondary 2-Column Supporting Capabilities Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
            <article className="flex flex-col justify-between bg-surface-container border border-outline-variant rounded-sm p-gutter-lg gap-gutter-md h-full">
              <header className="flex items-start justify-between gap-gutter-md">
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-mono text-label-sm uppercase text-primary tabular-nums">
                    DIVISION 03 // HYDRAULICS &amp; WELDING
                  </span>
                  <h3 className="font-title text-title-lg text-on-surface uppercase">
                    Structural Steel &amp; Hydraulic Rebuild
                  </h3>
                </div>
                <Wrench className="w-6 h-6 text-primary shrink-0" aria-hidden="true" />
              </header>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                AWS D1.1 certified structural welding, heavy crane boom repair, custom hydraulic
                cylinder honing, and high-pressure hose assembly tested up to 10,000 PSI.
              </p>
              <footer className="pt-gutter-sm border-t border-outline-variant flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => handleScheduleDivision('hydraulics')}
                  className="inline-flex items-center gap-gutter-sm font-label text-label-lg uppercase text-secondary hover:text-on-surface transition-colors duration-state-change ease-state-change cursor-pointer"
                >
                  <span>Schedule Hydraulic Bay</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </footer>
            </article>

            <article className="flex flex-col justify-between bg-surface-container border border-outline-variant rounded-sm p-gutter-lg gap-gutter-md h-full">
              <header className="flex items-start justify-between gap-gutter-md">
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-mono text-label-sm uppercase text-primary tabular-nums">
                    DIVISION 04 // MOBILE FIELD UNIT
                  </span>
                  <h3 className="font-title text-title-lg text-on-surface uppercase">
                    24/7 Emergency Roadside &amp; Plant Dispatch
                  </h3>
                </div>
                <Truck className="w-6 h-6 text-secondary shrink-0" aria-hidden="true" />
              </header>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                Fully equipped mobile service rigs carrying onboard air compressors, Lincoln
                welders, and hydraulic crimpers for roadside Class 8 breakdowns and on-site plant
                millwright work.
              </p>
              <footer className="pt-gutter-sm border-t border-outline-variant flex items-center justify-between">
                <a
                  href={COMPANY.phoneHref}
                  className="inline-flex items-center gap-gutter-sm font-label text-label-lg uppercase text-secondary hover:text-on-surface transition-colors duration-state-change ease-state-change tabular-nums"
                >
                  <span>Call Mobile Rig: {COMPANY.phoneDisplay}</span>
                  <Phone className="w-4 h-4" aria-hidden="true" />
                </a>
              </footer>
            </article>
          </div>
        </div>
      </section>

      {/* Machining & Shop Specifications Matrix */}
      <section
        id="capabilities"
        className="scroll-mt-28 border-b border-outline-variant bg-surface-container-low py-section"
      >
        <div className="max-w-7xl mx-auto px-page-margin flex flex-col gap-gutter-xl">
          <div className="flex flex-col gap-gutter-sm max-w-2xl">
            <span className="font-mono text-label-sm uppercase text-primary">
              EQUIPMENT &amp; TOLERANCE MATRIX
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface uppercase text-balance">
              Built for Heavy Tonnage &amp; Tight Tolerances
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 border border-outline-variant bg-surface-container divide-y md:divide-y-0 md:divide-x divide-outline-variant">
            {SPEC_MATRIX.map((category) => (
              <div key={category.kicker} className="p-gutter-lg flex flex-col gap-gutter-md">
                <span className="font-mono text-label-sm uppercase text-secondary">
                  {category.kicker}
                </span>
                <h3 className="font-title text-title-lg text-on-surface">{category.title}</h3>
                <ul className="flex flex-col gap-gutter-sm font-mono text-mono-md text-on-surface-variant tabular-nums">
                  {category.rows.map((row, index) => (
                    <li
                      key={row.label}
                      className={`flex justify-between gap-gutter-sm ${
                        index < category.rows.length - 1
                          ? 'border-b border-outline-variant pb-gutter-xs'
                          : ''
                      }`}
                    >
                      <span>{row.label}</span>
                      <span className="text-on-surface text-right">{row.value}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Company History & Team Section */}
      <section id="heritage" className="scroll-mt-28 border-b border-outline-variant bg-surface py-section">
        <div className="max-w-7xl mx-auto px-page-margin flex flex-col gap-gutter-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            {/* Left Photo */}
            <div className="lg:col-span-6 border border-outline-variant rounded-sm overflow-hidden bg-surface-container-lowest">
              <div className="aspect-video w-full overflow-hidden">
                <EngineeringImage
                  src={IMAGES.teamHeritage.src}
                  alt={IMAGES.teamHeritage.alt}
                  fallbackTitle={IMAGES.teamHeritage.fallbackTitle}
                  fallbackMeta={IMAGES.teamHeritage.fallbackMeta}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-gutter-md border-t border-outline-variant bg-surface-container flex flex-wrap items-center justify-between gap-gutter-sm">
                <span className="font-mono text-label-sm uppercase text-primary tabular-nums">
                  {COMPANY.locationBanner}
                </span>
                <span className="font-mono text-label-sm uppercase text-on-surface-variant">
                  ESTABLISHED WORKSHOP
                </span>
              </div>
            </div>

            {/* Right History Narrative */}
            <div className="lg:col-span-6 flex flex-col gap-gutter-md">
              <span className="font-mono text-label-sm uppercase text-secondary">
                COMPANY HISTORY &amp; LEADERSHIP
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface uppercase text-balance">
                Trusted Mechanical Engineering for Trucks &amp; Trailers
              </h2>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                Operating from 13 Longclaw Dr in Milnerton, Cape Town, RHR Engineering PTY LTD
                serves Western Cape logistics fleets, hauliers, and industrial contractors with
                dedicated truck and trailer repair bays alongside full mechanical engineering.
              </p>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                Our shop floor is led by hands-on engineers and veteran diesel technicians who sign
                off on every weld, tolerance report, and engine dyno sheet before a truck or
                machined assembly leaves the bay.
              </p>
            </div>
          </div>

          {/* Leadership Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
            {LEADERSHIP_TEAM.map((member) => (
              <article
                key={member.name}
                className="bg-surface-container border border-outline-variant rounded-sm p-gutter-lg flex flex-col gap-gutter-sm"
              >
                <div className="flex items-center justify-between border-b border-outline-variant pb-gutter-sm gap-gutter-sm">
                  <span className="font-mono text-label-sm uppercase text-secondary">
                    {member.role}
                  </span>
                  <span className="font-mono text-label-sm text-on-surface-variant tabular-nums shrink-0">
                    {member.exp}
                  </span>
                </div>
                <h3 className="font-title text-title-lg text-on-surface">{member.name}</h3>
                <p className="font-body text-body-md text-on-surface-variant text-pretty">
                  {member.bio}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Direct Shop Contact & Dispatch Section */}
      <section id="contact" className="scroll-mt-28 bg-surface-container-low py-section">
        <div className="max-w-7xl mx-auto px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          {/* Left Direct Contact Info */}
          <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-gutter-sm">
              <span className="font-mono text-label-sm uppercase text-secondary">
                DIRECT SHOP CONTACT
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface uppercase text-balance">
                Reach the Shop Floor Directly
              </h2>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                Skip automated call trees. Speak directly with our bay supervisor for emergency
                truck repair or send part prints to our machining desk.
              </p>
            </div>

            <div className="border border-outline-variant bg-surface-container rounded-sm divide-y divide-outline-variant">
              <div className="p-gutter-lg flex items-start gap-gutter-md">
                <Phone className="w-6 h-6 text-secondary shrink-0 mt-0.5" aria-hidden="true" />
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-mono text-label-sm uppercase text-on-surface-variant">
                    SHOP DESK &amp; BOOKINGS
                  </span>
                  <a
                    href={COMPANY.phoneHref}
                    className="font-headline text-title-lg text-on-surface hover:text-secondary transition-colors duration-state-change ease-state-change tabular-nums"
                  >
                    {COMPANY.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="p-gutter-lg flex items-start gap-gutter-md">
                <MapPin className="w-6 h-6 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-mono text-label-sm uppercase text-on-surface-variant">
                    FACILITY ADDRESS
                  </span>
                  <span className="font-title text-title-md text-on-surface">
                    {COMPANY.addressFull}
                  </span>
                  <span className="font-body text-body-md text-on-surface-variant">
                    {COMPANY.corridorNote}
                  </span>
                  <button
                    type="button"
                    onClick={() => onNavigate('location', 'top')}
                    className="mt-1 self-start inline-flex items-center gap-gutter-xs font-label text-label-lg uppercase text-secondary hover:text-on-surface transition-colors duration-state-change ease-state-change cursor-pointer"
                  >
                    <span>View Yard Map &amp; Approach</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="p-gutter-lg flex items-start gap-gutter-md">
                <Clock className="w-6 h-6 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-mono text-label-sm uppercase text-on-surface-variant">
                    SHOP HOURS
                  </span>
                  <span className="font-mono text-mono-md text-on-surface tabular-nums">
                    {COMPANY.hoursMonThu}
                  </span>
                  <span className="font-mono text-mono-md text-on-surface-variant tabular-nums">
                    {COMPANY.hoursFri}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Direct Inquiry Form */}
          <div className="lg:col-span-7 bg-surface-container border border-outline-variant rounded-sm p-gutter-xl">
            <form id="shop-inquiry-form" onSubmit={handleSubmit} className="flex flex-col gap-gutter-lg" noValidate>
              <div className="border-b border-outline-variant pb-gutter-md flex flex-col gap-gutter-xs">
                <h3 className="font-headline text-headline-md text-on-surface uppercase">
                  Direct Shop Inquiry
                </h3>
                <p className="font-body text-body-md text-on-surface-variant">
                  Messages route straight to our Milnerton workshop supervisor for truck &amp;
                  trailer bookings or machining quotes.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
                <label className="flex flex-col gap-gutter-xs w-full">
                  <span className="font-mono text-label-sm uppercase text-primary">
                    Your Name &amp; Company
                  </span>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    placeholder="e.g. Johan van der Merwe — Cape Haulage"
                    aria-invalid={Boolean(errors.name)}
                    className={`w-full px-gutter-md py-3 bg-surface-container-lowest border rounded-sm font-body text-body-md text-on-surface placeholder:text-outline focus:border-secondary focus:ring-1 focus:ring-secondary focus:outline-none transition-colors duration-state-change ease-state-change ${
                      errors.name ? 'border-error' : 'border-outline-variant'
                    }`}
                  />
                  {errors.name && (
                    <span className="font-mono text-label-sm text-error">{errors.name}</span>
                  )}
                </label>

                <label className="flex flex-col gap-gutter-xs w-full">
                  <span className="font-mono text-label-sm uppercase text-primary">
                    Direct Phone Number
                  </span>
                  <div className="relative flex items-center">
                    <Phone
                      aria-hidden="true"
                      className="w-5 h-5 absolute left-gutter-md text-on-surface-variant pointer-events-none"
                    />
                    <input
                      id="contact-phone"
                      type="tel"
                      inputMode="tel"
                      required
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                      }}
                      placeholder="+27 21 612 0939"
                      aria-invalid={Boolean(errors.phone)}
                      className={`w-full pl-11 pr-gutter-md py-3 bg-surface-container-lowest border rounded-sm font-body text-body-md text-on-surface placeholder:text-outline focus:border-secondary focus:ring-1 focus:ring-secondary focus:outline-none transition-colors duration-state-change ease-state-change tabular-nums ${
                        errors.phone ? 'border-error' : 'border-outline-variant'
                      }`}
                    />
                  </div>
                  {errors.phone && (
                    <span className="font-mono text-label-sm text-error">{errors.phone}</span>
                  )}
                </label>
              </div>

              <label className="flex flex-col gap-gutter-xs w-full">
                <span className="font-mono text-label-sm uppercase text-primary">
                  Service Division
                </span>
                <select
                  id="contact-division"
                  value={division}
                  onChange={(e) => {
                    const nextDiv = e.target.value as DivisionId;
                    setDivision(nextDiv);
                    onSelectDivision(nextDiv);
                  }}
                  className="w-full px-gutter-md py-3 bg-surface-container-lowest border border-outline-variant rounded-sm font-body text-body-md text-on-surface focus:border-secondary focus:ring-1 focus:ring-secondary focus:outline-none transition-colors duration-state-change ease-state-change"
                >
                  {DIVISION_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </label>

              <label className="flex flex-col gap-gutter-xs w-full">
                <span className="font-mono text-label-sm uppercase text-primary">
                  Unit, Trailer, or Part Details
                </span>
                <textarea
                  id="contact-details"
                  rows={4}
                  required
                  value={details}
                  onChange={(e) => {
                    setDetails(e.target.value);
                    if (errors.details) setErrors((prev) => ({ ...prev, details: undefined }));
                  }}
                  placeholder="Describe truck/trailer unit, fault or repair scope, or machining requirements..."
                  aria-invalid={Boolean(errors.details)}
                  className={`w-full px-gutter-md py-3 bg-surface-container-lowest border rounded-sm font-body text-body-md text-on-surface placeholder:text-outline focus:border-secondary focus:ring-1 focus:ring-secondary focus:outline-none transition-colors duration-state-change ease-state-change ${
                    errors.details ? 'border-error' : 'border-outline-variant'
                  }`}
                />
                {errors.details && (
                  <span className="font-mono text-label-sm text-error">{errors.details}</span>
                )}
              </label>

              <div className="flex flex-wrap items-center justify-between gap-gutter-md pt-gutter-sm">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 bg-secondary text-on-secondary rounded-sm font-label text-label-lg uppercase tracking-wider hover:bg-secondary-container hover:text-on-secondary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-colors duration-state-change ease-state-change cursor-pointer"
                >
                  <span>Send Shop Inquiry</span>
                </button>
                <span className="font-mono text-label-sm uppercase text-on-surface-variant tabular-nums">
                  {COMPANY.hoursShort}
                </span>
              </div>

              {submittedRef && (
                <div
                  role="status"
                  aria-live="polite"
                  className="p-gutter-md bg-surface-container-lowest border border-secondary rounded-sm flex items-start gap-gutter-sm"
                >
                  <CheckCircle2
                    className="w-5 h-5 text-secondary shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <p className="font-body text-body-md text-on-surface">
                    Inquiry <span className="font-mono text-primary tabular-nums">{submittedRef}</span>{' '}
                    logged for the Milnerton shop supervisor. For immediate bay booking, call{' '}
                    <a
                      href={COMPANY.phoneHref}
                      className="font-mono text-secondary hover:underline tabular-nums"
                    >
                      {COMPANY.phoneDisplay}
                    </a>
                    .
                  </p>
                </div>
              )}
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
