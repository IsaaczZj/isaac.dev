import { useState } from "react";
import { profile } from "../data/portfolio";
import CardContact from "./CardContact";
import {
  ArrowUpIcon,
  CheckIcon,
  CopyIcon,
  FileTextIcon,
  GithubIcon,
  LinkedinIcon,
  PhoneIcon,
} from "./Icons";
import Reveal from "./Reveal";

const Contacts = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <footer id="contato" className="relative overflow-hidden border-t border-line pt-28 sm:pt-36">
      <div
        className="pointer-events-none absolute -bottom-60 left-1/2 h-[480px] w-[900px] -translate-x-1/2 rounded-full bg-accent/[0.06] blur-[120px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="flex items-center gap-3 font-mono text-xs tracking-[0.18em] text-subtle uppercase">
            <span className="text-accent">05</span>
            <span className="h-px w-8 bg-line-strong" aria-hidden="true" />
            <span>Contato</span>
          </div>
        </Reveal>

        <Reveal delay={80}>
          <h2 className="text-balance mt-8 max-w-4xl text-[clamp(2.5rem,7vw,5.5rem)] leading-[0.98] font-medium tracking-[-0.045em] text-fg">
            Vamos construir algo{" "}
            <em className="font-serif font-normal text-accent-strong">juntos?</em>
          </h2>
        </Reveal>

        <Reveal delay={160}>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-muted">
            Aberto a conversar sobre projetos, oportunidades ou tecnologia. A forma mais
            rápida de me encontrar é por e-mail.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${profile.email}`}
              className="rounded-full bg-fg px-6 py-3 text-sm font-medium text-ink transition-all duration-300 hover:bg-white hover:shadow-[0_8px_30px_-10px_rgb(255_255_255/0.35)]"
            >
              {profile.email}
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 rounded-full border border-line-strong px-5 py-3 text-sm text-muted transition-colors duration-300 hover:border-fg/40 hover:bg-elevated hover:text-fg"
              aria-live="polite"
            >
              {copied ? (
                <>
                  <CheckIcon className="h-4 w-4 text-accent" />
                  Copiado
                </>
              ) : (
                <>
                  <CopyIcon className="h-4 w-4" />
                  Copiar e-mail
                </>
              )}
            </button>
          </div>
        </Reveal>

        <Reveal delay={120} className="mt-20 border-t border-line">
          <CardContact
            icon={<LinkedinIcon className="h-5 w-5" />}
            title="LinkedIn"
            subtitle={`in/${profile.linkedinHandle}`}
            link={profile.linkedinUrl}
          />
          <CardContact
            icon={<GithubIcon className="h-5 w-5" />}
            title="GitHub"
            subtitle={`github.com/${profile.githubHandle}`}
            link={profile.githubUrl}
          />
          <CardContact
            icon={<PhoneIcon className="h-5 w-5" />}
            title="WhatsApp"
            subtitle={profile.phoneDisplay}
            link={profile.whatsappUrl}
          />
          <CardContact
            icon={<FileTextIcon className="h-5 w-5" />}
            title="Currículo"
            subtitle="pdf"
            link={profile.resumeUrl}
          />
        </Reveal>

        <div className="mt-24 flex flex-col items-start justify-between gap-6 py-8 text-xs text-subtle sm:flex-row sm:items-center">
          <p className="font-mono">
            © {new Date().getFullYear()} {profile.name} — {profile.location}
          </p>
          <a
            href="#inicio"
            className="group inline-flex items-center gap-2 font-mono transition-colors duration-300 hover:text-fg"
          >
            Voltar ao topo
            <span className="flex h-7 w-7 items-center justify-center rounded-full border border-line transition-all duration-300 group-hover:-translate-y-0.5 group-hover:border-fg/40">
              <ArrowUpIcon className="h-3.5 w-3.5" />
            </span>
          </a>
        </div>
      </div>

      {/* Assinatura em tipografia grande */}
      <div className="pointer-events-none relative -mb-[0.12em] select-none overflow-hidden px-5 pt-4" aria-hidden="true">
        <p className="text-center whitespace-nowrap text-[clamp(2.75rem,10vw,9rem)] leading-[0.85] font-medium tracking-[-0.06em] text-surface">
          {profile.name}
        </p>
      </div>
    </footer>
  );
};

export default Contacts;
