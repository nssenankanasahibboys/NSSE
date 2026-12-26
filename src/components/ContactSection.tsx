import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import { SCHOOL_LINKS } from '../config/school';
import { FacebookIcon, InstagramIcon } from './SocialIcons';
import { APPLE_SPRING, Reveal } from './Reveal';

interface ContactSectionProps {
  ctaButtonRef: React.RefObject<HTMLAnchorElement | null>;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ ctaButtonRef }) => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="contact"
      className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-white"
    >
      <div className="max-w-7xl mx-auto">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.1em] uppercase text-[#609342]">
              Contact &amp; Admission
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-[-0.03em] text-[#1C563B] leading-[1.09] [text-wrap:balance]">
              Let&apos;s Start a Conversation.
            </h2>
            <p className="mt-4 text-[16px] sm:text-[17px] text-[#15241C]/68 leading-[1.65]">
              Have questions about admission? Our team is here to help. Contact us to learn more
              about the admission process and available opportunities.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-8 items-stretch">
          {/* Left Column: Clean Pearl Contact Hub with Maps & Social Channels */}
          <Reveal delay={0.05} scale={0.985} className="lg:col-span-6 flex">
            <div className="w-full rounded-[28px] bg-[#F4F7F0] border border-[#15241C]/7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6">
              <div>
                <h3 className="font-display text-2xl font-bold tracking-[-0.025em] text-[#15241C]">
                  Nawaz Sharif School of Eminence (NSSE)
                </h3>
                <p className="mt-1 text-sm text-[#1D6F45] font-medium">Nankana Sahib, Pakistan</p>
              </div>

              <div className="divide-y divide-[#15241C]/10 border-y border-[#15241C]/10">
                <div className="py-5 flex items-start gap-4">
                  <MapPin
                    className="w-5 h-5 text-[#1D6F45] mt-0.5 shrink-0"
                    strokeWidth={1.65}
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.09em] text-[#15241C]/52">
                      Campus Location
                    </p>
                    <p className="mt-1 text-[15px] font-medium text-[#15241C]">
                      {SCHOOL_LINKS.address}
                    </p>
                  </div>
                </div>

                <div className="py-5 flex items-start gap-4">
                  <Phone
                    className="w-5 h-5 text-[#1D6F45] mt-0.5 shrink-0"
                    strokeWidth={1.65}
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.09em] text-[#15241C]/52">
                      Phone Number
                    </p>
                    <a
                      href={SCHOOL_LINKS.phoneHref}
                      className="mt-1 inline-block text-base font-medium tabular-nums text-[#15241C] hover:text-[#1D6F45] transition-colors"
                    >
                      {SCHOOL_LINKS.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="py-5 flex items-start gap-4">
                  <Mail
                    className="w-5 h-5 text-[#1D6F45] mt-0.5 shrink-0"
                    strokeWidth={1.65}
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.09em] text-[#15241C]/52">
                      Email Address
                    </p>
                    <a
                      href={SCHOOL_LINKS.emailHref}
                      className="mt-1 inline-block text-[15px] sm:text-base font-medium text-[#15241C] hover:text-[#1D6F45] transition-colors break-all"
                    >
                      {SCHOOL_LINKS.emailDisplay}
                    </a>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <motion.a
                  href={SCHOOL_LINKS.campusMap}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.985 }}
                  transition={APPLE_SPRING}
                  className="apple-bento-card group flex items-center justify-between gap-4 rounded-2xl bg-white px-5 py-4"
                >
                  <div>
                    <p className="text-sm font-semibold text-[#15241C] group-hover:text-[#1D6F45] transition-colors">
                      Open Campus Location in Maps
                    </p>
                    <p className="mt-0.5 text-xs text-[#15241C]/58">
                      {SCHOOL_LINKS.plusCode}
                    </p>
                  </div>
                  <ArrowUpRight
                    className="w-4 h-4 text-[#1D6F45] shrink-0 transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    strokeWidth={1.85}
                    aria-hidden="true"
                  />
                </motion.a>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <motion.a
                    href={SCHOOL_LINKS.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                    transition={APPLE_SPRING}
                    className="apple-bento-card group flex items-center justify-between gap-3 rounded-2xl bg-white px-4 py-3.5"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-[#F4F7F0] text-[#1D6F45] shrink-0 transition-colors group-hover:bg-[#1D6F45] group-hover:text-white">
                        <InstagramIcon className="w-4 h-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-[#15241C] group-hover:text-[#1D6F45] transition-colors">
                          Instagram
                        </p>
                        <p className="text-[11.5px] text-[#15241C]/56 truncate">
                          @nsse.nankana.sahib_boys
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight
                      className="w-3.5 h-3.5 text-[#1D6F45] shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      strokeWidth={1.9}
                      aria-hidden="true"
                    />
                  </motion.a>

                  <motion.a
                    href={SCHOOL_LINKS.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                    transition={APPLE_SPRING}
                    className="apple-bento-card group flex items-center justify-between gap-3 rounded-2xl bg-white px-4 py-3.5"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-[#F4F7F0] text-[#1D6F45] shrink-0 transition-colors group-hover:bg-[#1D6F45] group-hover:text-white">
                        <FacebookIcon className="w-4 h-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-[#15241C] group-hover:text-[#1D6F45] transition-colors">
                          Facebook
                        </p>
                        <p className="text-[11.5px] text-[#15241C]/56 truncate">
                          Official Campus Page
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight
                      className="w-3.5 h-3.5 text-[#1D6F45] shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      strokeWidth={1.9}
                      aria-hidden="true"
                    />
                  </motion.a>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right Column: Official NSSE Forest Green Registration Card */}
          <Reveal delay={0.1} scale={0.985} className="lg:col-span-6 flex">
            <div className="nsse-green-surface relative w-full rounded-[28px] bg-[#1D6F45] text-white p-6 sm:p-8 lg:p-10 flex flex-col justify-between overflow-hidden">
              <div className="relative space-y-5">
                <p className="text-xs font-semibold tracking-[0.1em] uppercase text-[#C2DA5E]">
                  Online Admission Form
                </p>

                <h3 className="font-display text-2xl sm:text-[2.1rem] font-bold tracking-[-0.028em] text-white leading-[1.12] [text-wrap:balance]">
                  Apply Online for Admission at NSSE
                </h3>

                <p className="text-[15.5px] sm:text-base text-white/86 leading-[1.65] max-w-lg">
                  Submit your child&apos;s admission details directly through the official Nawaz
                  Sharif School of Eminence online admission form. Seats are limited — please
                  complete the form to begin the admission inquiry process.
                </p>
              </div>

              <div className="relative mt-10 pt-8 border-t border-white/18 space-y-4">
                <motion.a
                  ref={ctaButtonRef}
                  href={SCHOOL_LINKS.admissionForm}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                  transition={APPLE_SPRING}
                  className="group inline-flex w-full sm:w-auto items-center justify-center gap-2.5 min-h-[52px] px-8 py-3.5 rounded-full bg-[#C2DA5E] hover:bg-[#ACCE4A] text-[#1C563B] text-[15px] font-semibold tracking-[-0.01em] transition-colors duration-200 whitespace-nowrap"
                >
                  <span>Online Registration Form</span>
                  <ExternalLink
                    className="w-4 h-4 shrink-0 transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                </motion.a>

                <p className="text-xs text-white/78 leading-relaxed">
                  Opens the official NSSE Google Form in a new tab. For direct assistance, call{' '}
                  <a
                    href={SCHOOL_LINKS.phoneHref}
                    className="text-white underline underline-offset-2 hover:text-[#C2DA5E] transition-colors"
                  >
                    {SCHOOL_LINKS.phoneDisplay}
                  </a>
                  .
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
