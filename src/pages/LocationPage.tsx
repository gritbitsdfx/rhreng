import { useState, type FormEvent } from 'react';
import {
  ArrowDown,
  ArrowRight,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  MapPin,
  Navigation,
  Phone,
  Truck,
} from 'lucide-react';
import { EngineeringImage } from '../components/EngineeringImage';
import { COMPANY, IMAGES } from '../data/rhrData';

interface LocationErrors {
  name?: string;
  phone?: string;
  details?: string;
}

export function LocationPage() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [details, setDetails] = useState('');
  const [errors, setErrors] = useState<LocationErrors>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const handleCopyAddress = () => {
    const address = COMPANY.addressFull;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(address).catch(() => {
        // Fallback below if clipboard permission is denied
      });
    } else {
      const textarea = document.createElement('textarea');
      textarea.value = address;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'absolute';
      textarea.style.left = '-9999px';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
      } finally {
        document.body.removeChild(textarea);
      }
    }

    setCopied(true);
    window.setTimeout(() => {
      setCopied(false);
    }, 2500);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: LocationErrors = {};

    if (!name.trim()) {
      nextErrors.name = 'Enter your name and company.';
    }
    const cleanPhone = phone.trim();
    if (!cleanPhone || cleanPhone.replace(/[^\d+]/g, '').length < 7) {
      nextErrors.phone = 'Enter a valid contact phone number.';
    }
    if (!details.trim()) {
      nextErrors.details = 'Describe your truck/trailer repair or machining requirements.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setSubmittedRef(`LOC-${String(Date.now()).slice(-4)}`);
    setName('');
    setPhone('');
    setDetails('');
  };

  return (
    <>
      {/* Page Header Band */}
      <section className="border-b border-outline-variant bg-surface-container-lowest py-section">
        <div className="max-w-7xl mx-auto px-page-margin flex flex-col gap-gutter-md">
          <div className="inline-flex items-center gap-gutter-sm self-start px-3 py-1.5 bg-surface-container border border-outline-variant rounded-sm">
            <span className="w-2 h-2 bg-secondary rounded-none shrink-0" aria-hidden="true" />
            <span className="font-mono text-label-sm uppercase text-primary tabular-nums">
              13 LONGCLAW DR, MILNERTON, CAPE TOWN, 7441
            </span>
          </div>

          <h1 className="font-display text-display-md-mobile md:text-display-md text-on-surface uppercase text-balance">
            Contact &amp; Workshop Location
          </h1>

          <p className="font-body text-body-lg text-on-surface-variant text-pretty max-w-prose">
            Bring your commercial trucks, trailers, or mechanical components directly to our
            Milnerton workshop, or call our shop desk to schedule bay time.
          </p>
        </div>
      </section>

      {/* Key Contact, Address & Operating Hours Grid */}
      <section className="border-b border-outline-variant bg-surface py-section">
        <div className="max-w-7xl mx-auto px-page-margin flex flex-col gap-gutter-xl">
          <div className="grid grid-cols-1 lg:grid-cols-3 border border-outline-variant bg-surface-container rounded-sm divide-y lg:divide-y-0 lg:divide-x divide-outline-variant">
            {/* Address Cell */}
            <div className="p-gutter-xl flex flex-col justify-between gap-gutter-lg">
              <div className="flex flex-col gap-gutter-sm">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-label-sm uppercase text-secondary">
                    WORKSHOP ADDRESS
                  </span>
                  <MapPin className="w-6 h-6 text-primary shrink-0" aria-hidden="true" />
                </div>
                <h2 className="font-headline text-headline-md text-on-surface">
                  {COMPANY.addressShort}
                </h2>
                <p className="font-body text-body-md text-on-surface-variant">
                  {COMPANY.addressRegion}
                </p>
                <p className="font-body text-body-md text-on-surface-variant text-pretty">
                  Located in the Milnerton / Montague Gardens industrial hub with wide-gate access
                  for interlink trucks and trailers.
                </p>
              </div>
              <div className="pt-gutter-md border-t border-outline-variant flex items-center justify-between gap-gutter-md">
                <button
                  type="button"
                  onClick={handleCopyAddress}
                  className="inline-flex items-center gap-gutter-xs font-label text-label-lg uppercase text-primary hover:text-secondary transition-colors duration-state-change ease-state-change cursor-pointer"
                >
                  {copied ? (
                    <Check className="w-4 h-4 text-secondary" aria-hidden="true" />
                  ) : (
                    <Copy className="w-4 h-4" aria-hidden="true" />
                  )}
                  <span>Copy Address</span>
                </button>
                {copied && (
                  <span
                    role="status"
                    className="font-mono text-label-sm uppercase text-secondary"
                  >
                    COPIED
                  </span>
                )}
              </div>
            </div>

            {/* Phone & Direct Desk Cell */}
            <div className="p-gutter-xl flex flex-col justify-between gap-gutter-lg">
              <div className="flex flex-col gap-gutter-sm">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-label-sm uppercase text-secondary">
                    DIRECT PHONE
                  </span>
                  <Phone className="w-6 h-6 text-secondary shrink-0" aria-hidden="true" />
                </div>
                <a
                  href={COMPANY.phoneHref}
                  className="font-headline text-headline-md text-on-surface hover:text-secondary transition-colors duration-state-change ease-state-change tabular-nums"
                >
                  {COMPANY.phoneDisplay}
                </a>
                <p className="font-body text-body-md text-on-surface-variant text-pretty">
                  Speak directly with our workshop supervisor for truck &amp; trailer repair
                  scheduling, breakdown coordination, or machining lead times.
                </p>
              </div>
              <div className="pt-gutter-md border-t border-outline-variant">
                <a
                  href={COMPANY.phoneHref}
                  className="inline-flex items-center gap-gutter-sm font-label text-label-lg uppercase text-secondary hover:text-on-surface transition-colors duration-state-change ease-state-change"
                >
                  <span>Call Workshop Now</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Operating Hours Cell */}
            <div className="p-gutter-xl flex flex-col justify-between gap-gutter-lg">
              <div className="flex flex-col gap-gutter-sm">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-label-sm uppercase text-secondary">
                    OPERATING HOURS
                  </span>
                  <Clock className="w-6 h-6 text-primary shrink-0" aria-hidden="true" />
                </div>
                <h2 className="font-headline text-headline-md text-on-surface">
                  Workshop Schedule
                </h2>
                <ul className="flex flex-col gap-gutter-sm pt-gutter-xs font-mono text-mono-md tabular-nums">
                  <li className="flex items-center justify-between border-b border-outline-variant pb-gutter-xs">
                    <span className="text-on-surface-variant">Mon – Thu</span>
                    <span className="text-on-surface">7:00 AM – 4:30 PM</span>
                  </li>
                  <li className="flex items-center justify-between border-b border-outline-variant pb-gutter-xs">
                    <span className="text-on-surface-variant">Friday</span>
                    <span className="text-on-surface">7:00 AM – 3:00 PM</span>
                  </li>
                  <li className="flex items-center justify-between">
                    <span className="text-on-surface-variant">Sat – Sun</span>
                    <span className="text-outline">Closed</span>
                  </li>
                </ul>
              </div>
              <div className="pt-gutter-md border-t border-outline-variant">
                <span className="font-mono text-label-sm uppercase text-on-surface-variant">
                  SAST (UTC+2) • BY APPOINTMENT OR DROP-IN
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Facility Map & Heavy-Haul Approach */}
      <section className="border-b border-outline-variant bg-surface-container-low py-section">
        <div className="max-w-7xl mx-auto px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-stretch">
          {/* Map Visual */}
          <div className="lg:col-span-7 border border-outline-variant bg-surface-container rounded-sm overflow-hidden flex flex-col">
            <div className="aspect-video w-full bg-surface-container-lowest overflow-hidden flex-1">
              <EngineeringImage
                src={IMAGES.milnertonMap.src}
                alt={IMAGES.milnertonMap.alt}
                fallbackTitle={IMAGES.milnertonMap.fallbackTitle}
                fallbackMeta={IMAGES.milnertonMap.fallbackMeta}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-gutter-lg border-t border-outline-variant flex flex-wrap items-center justify-between gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-mono text-label-sm uppercase text-secondary">
                  GPS &amp; STREET REFERENCE
                </span>
                <span className="font-mono text-mono-md text-on-surface tabular-nums">
                  13 LONGCLAW DR, MILNERTON, CAPE TOWN, 7441
                </span>
              </div>
              <span className="font-mono text-label-sm uppercase text-primary tabular-nums">
                MONTAGUE GARDENS CORRIDOR
              </span>
            </div>
          </div>

          {/* Heavy Truck Access & Directions */}
          <div className="lg:col-span-5 border border-outline-variant bg-surface-container rounded-sm p-gutter-xl flex flex-col justify-between gap-gutter-lg">
            <div className="flex flex-col gap-gutter-md">
              <span className="font-mono text-label-sm uppercase text-secondary">
                DIRECTIONS &amp; YARD ACCESS
              </span>
              <h2 className="font-headline text-headline-md text-on-surface uppercase">
                Heavy Truck &amp; Trailer Approach
              </h2>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                Easily accessible from the N7 highway and Bosmansdam Road, avoiding tight
                residential turns for long-wheelbase rigs and articulated trailers.
              </p>

              <div className="flex flex-col gap-gutter-md pt-gutter-sm">
                <div className="flex items-start gap-gutter-md border-t border-outline-variant pt-gutter-md">
                  <Navigation
                    className="w-5 h-5 text-primary shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div className="flex flex-col gap-gutter-xs">
                    <span className="font-title text-title-md text-on-surface">
                      From N7 / Bosmansdam Rd
                    </span>
                    <span className="font-body text-body-md text-on-surface-variant">
                      Turn onto Montague Drive, continue into Longclaw Drive; facility gate is on
                      No. 13.
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-gutter-md border-t border-outline-variant pt-gutter-md">
                  <Truck className="w-5 h-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="flex flex-col gap-gutter-xs">
                    <span className="font-title text-title-md text-on-surface">
                      Trailer Staging &amp; Clearance
                    </span>
                    <span className="font-body text-body-md text-on-surface-variant">
                      High-clearance workshop bays and level hardstand yard for unhitching and
                      turnaround.
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <a
              href="#inquiry"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('inquiry')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 bg-surface-container-high border border-outline text-primary rounded-sm font-label text-label-lg uppercase tracking-wider hover:border-secondary hover:text-on-surface transition-colors duration-state-change ease-state-change"
            >
              <span>Send Workshop Message</span>
              <ArrowDown className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* Direct Workshop Inquiry Form */}
      <section id="inquiry" className="scroll-mt-28 bg-surface py-section">
        <div className="max-w-4xl mx-auto px-page-margin">
          <div className="bg-surface-container border border-outline-variant rounded-sm p-gutter-xl">
            <form
              id="location-inquiry-form"
              onSubmit={handleSubmit}
              className="flex flex-col gap-gutter-lg"
              noValidate
            >
              <div className="border-b border-outline-variant pb-gutter-md flex flex-col gap-gutter-xs">
                <span className="font-mono text-label-sm uppercase text-secondary">
                  BOOKING &amp; RFQ DESK
                </span>
                <h2 className="font-headline text-headline-md text-on-surface uppercase">
                  Message the Milnerton Workshop
                </h2>
                <p className="font-body text-body-md text-on-surface-variant">
                  Share your truck or trailer repair requirements or attach job details for a
                  direct call back during shop hours.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
                <label className="flex flex-col gap-gutter-xs w-full">
                  <span className="font-mono text-label-sm uppercase text-primary">
                    Your Name &amp; Company
                  </span>
                  <input
                    id="loc-name"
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
                    Contact Phone Number
                  </span>
                  <div className="relative flex items-center">
                    <Phone
                      aria-hidden="true"
                      className="w-5 h-5 absolute left-gutter-md text-on-surface-variant pointer-events-none"
                    />
                    <input
                      id="loc-phone"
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
                  Repair or Engineering Scope
                </span>
                <textarea
                  id="loc-details"
                  rows={4}
                  required
                  value={details}
                  onChange={(e) => {
                    setDetails(e.target.value);
                    if (errors.details) setErrors((prev) => ({ ...prev, details: undefined }));
                  }}
                  placeholder="Describe truck/trailer model, repair needed, or machining specifications..."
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
                    received for 13 Longclaw Dr, Milnerton. For urgent bay booking, call{' '}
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
