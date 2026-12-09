import { useState } from 'react';
import { ArrowRight, Check, Copy, Download, Mail, Phone, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface ContactFooterSectionProps {
  modalOpen: boolean;
  onOpenModal: () => void;
  onCloseModal: () => void;
}

export function ContactFooterSection({
  modalOpen,
  onOpenModal,
  onCloseModal,
}: ContactFooterSectionProps) {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [projectTopic, setProjectTopic] = useState('OutSystems O11 / ODC');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!senderName.trim() || !senderEmail.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  const resetModal = () => {
    setSubmitted(false);
    setSenderName('');
    setSenderEmail('');
    setMessage('');
    onCloseModal();
  };

  const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    `Portfolio Inquiry — ${projectTopic}`
  )}&body=${encodeURIComponent(
    `Hi Gokulnath,\n\nMy name is ${senderName || '[Your Name]'} (${senderEmail || '[Your Email]'}).\n\n${message || 'I would love to connect regarding a project or opportunity.'}`
  )}`;

  return (
    <>
      <section id="contact" className="py-24 lg:py-32">
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-3xl">
            <h2 className="font-display text-[clamp(2.35rem,5.2vw,4.25rem)] font-extrabold leading-[1.06] tracking-tight text-zinc-950 [text-wrap:balance] dark:text-white">
              Got a project?
              <br />
              <span className="text-zinc-400 dark:text-zinc-500">
                Let&apos;s build it together.
              </span>
            </h2>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
              OutSystems 11 &amp; ODC applications, RAG &amp; REST API workflows, SQL &amp; Power BI
              dashboards, and responsive web portals. Tell me what you&apos;re building and I&apos;ll
              get back to you promptly.
            </p>

            {/* Primary & Secondary Actions */}
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onOpenModal}
                className="inline-flex h-12 items-center gap-2.5 rounded-full bg-zinc-950 px-6 text-sm font-semibold text-white transition-colors hover:bg-zinc-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200 whitespace-nowrap cursor-pointer"
              >
                <span>Start a project</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex h-12 items-center gap-2 rounded-full border border-zinc-300 px-5 text-sm font-medium text-zinc-800 transition-colors hover:border-zinc-400 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-200 dark:hover:border-zinc-600 dark:hover:bg-zinc-900 whitespace-nowrap cursor-pointer"
              >
                {copiedEmail ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                    <span>Copied {PROFILE.email}</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" aria-hidden="true" />
                    <span>{PROFILE.email}</span>
                  </>
                )}
              </button>

              <a
                href={PROFILE.resumePdf}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center gap-2 px-2 text-sm font-medium text-zinc-600 underline-offset-4 transition-colors hover:text-zinc-950 hover:underline dark:text-zinc-400 dark:hover:text-white whitespace-nowrap"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Resume PDF</span>
              </a>
            </div>
          </div>

          {/* Direct Contact Details & Minimal Footer */}
          <footer className="mt-20 flex flex-col justify-between gap-6 border-t border-zinc-200/80 pt-8 text-xs text-zinc-500 dark:border-zinc-800/80 dark:text-zinc-400 sm:flex-row sm:items-center">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <span className="font-display font-bold text-zinc-950 dark:text-white">
                {PROFILE.initials}.
              </span>
              <span>{PROFILE.fullName}</span>
              <span aria-hidden="true">·</span>
              <span>{PROFILE.location}</span>
              <span aria-hidden="true">·</span>
              <a
                href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                className="font-mono-tabular transition-colors hover:text-zinc-950 dark:hover:text-white"
              >
                {PROFILE.phone}
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-6">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium transition-colors hover:text-zinc-950 dark:hover:text-white"
              >
                GitHub
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium transition-colors hover:text-zinc-950 dark:hover:text-white"
              >
                LinkedIn
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                className="font-medium transition-colors hover:text-zinc-950 dark:hover:text-white"
              >
                Email
              </a>
              <a
                href={PROFILE.resumePdf}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium transition-colors hover:text-zinc-950 dark:hover:text-white"
              >
                Resume
              </a>
            </div>
          </footer>
        </div>
      </section>

      {/* Interactive Start a Project / Contact Modal */}
      {modalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="contact-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/60 p-4 backdrop-blur-xs"
          onClick={(e) => {
            if (e.target === e.currentTarget) resetModal();
          }}
        >
          <div className="w-full max-w-lg rounded-2xl border border-zinc-200 bg-white p-6 shadow-2xl dark:border-zinc-800 dark:bg-[#121621] sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3
                  id="contact-modal-title"
                  className="font-display text-xl font-bold text-zinc-950 dark:text-white"
                >
                  Start a conversation
                </h3>
                <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
                  Reach out directly for OutSystems roles, web portals, or data analytics projects.
                </p>
              </div>
              <button
                type="button"
                onClick={resetModal}
                aria-label="Close contact dialog"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-950 dark:hover:bg-zinc-800 dark:hover:text-white cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Direct Quick Info */}
            <div className="mt-5 flex flex-wrap items-center gap-4 border-y border-zinc-200/80 py-3 text-xs text-zinc-600 dark:border-zinc-800 dark:text-zinc-400">
              <span className="inline-flex items-center gap-1.5">
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                {PROFILE.email}
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono-tabular">
                <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                {PROFILE.phone}
              </span>
            </div>

            {submitted ? (
              <div className="mt-6 space-y-5">
                <div className="rounded-xl bg-zinc-50 p-5 dark:bg-zinc-900/70">
                  <p className="font-display text-base font-bold text-zinc-950 dark:text-white">
                    Message drafted for {PROFILE.fullName}
                  </p>
                  <p className="mt-1.5 text-sm text-zinc-600 dark:text-zinc-400">
                    Your inquiry about <span className="font-medium text-zinc-900 dark:text-white">{projectTopic}</span> is ready. Launch your email client below or copy {PROFILE.email} directly.
                  </p>
                </div>
                <div className="flex flex-wrap items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={resetModal}
                    className="rounded-lg border border-zinc-300 px-4 py-2 text-xs font-medium text-zinc-700 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800 cursor-pointer"
                  >
                    Close
                  </button>
                  <a
                    href={mailtoHref}
                    className="inline-flex items-center gap-2 rounded-lg bg-zinc-950 px-4 py-2 text-xs font-semibold text-white hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
                  >
                    <span>Open Email App</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium text-zinc-700 dark:text-zinc-300"
                    >
                      Your name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      placeholder="Recruiter or founder name"
                      className="mt-1.5 w-full rounded-lg border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-950 outline-none transition-colors focus:border-blue-600 dark:border-zinc-700 dark:bg-zinc-900 dark:text-white dark:focus:border-blue-400"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-medium text-zinc-700 dark:text-zinc-300"
                    >
                      Email address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={senderEmail}
                      onChange={(e) => setSenderEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="mt-1.5 w-full rounded-lg border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-950 outline-none transition-colors focus:border-blue-600 dark:border-zinc-700 dark:bg-zinc-900 dark:text-white dark:focus:border-blue-400"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-topic"
                    className="block text-xs font-medium text-zinc-700 dark:text-zinc-300"
                  >
                    Topic
                  </label>
                  <select
                    id="contact-topic"
                    value={projectTopic}
                    onChange={(e) => setProjectTopic(e.target.value)}
                    className="mt-1.5 w-full rounded-lg border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-950 outline-none transition-colors focus:border-blue-600 dark:border-zinc-700 dark:bg-zinc-900 dark:text-white dark:focus:border-blue-400"
                  >
                    <option>OutSystems O11 / ODC</option>
                    <option>Web Development &amp; SQL</option>
                    <option>AI / RAG &amp; REST API Integration</option>
                    <option>Data Analytics &amp; Power BI</option>
                    <option>Full-Time Role / Internship</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium text-zinc-700 dark:text-zinc-300"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={3}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share a quick note about the role or project..."
                    className="mt-1.5 w-full resize-none rounded-lg border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-950 outline-none transition-colors focus:border-blue-600 dark:border-zinc-700 dark:bg-zinc-900 dark:text-white dark:focus:border-blue-400"
                  />
                </div>

                <div className="flex items-center justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={resetModal}
                    className="rounded-lg border border-zinc-300 px-4 py-2.5 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800 cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-lg bg-zinc-950 px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200 cursor-pointer"
                  >
                    <span>Prepare Email</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}
