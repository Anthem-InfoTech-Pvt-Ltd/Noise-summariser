'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'
import Link from 'next/link'
import {
  Mic,
  Upload,
  Languages,
  Sparkles,
  Music,
  Download,
  History,
  ArrowRight,
  FileText,
  Headphones,
  CheckCircle2,
} from 'lucide-react'

const FEATURES = [
  {
    icon: Upload,
    title: 'Upload or Record',
    text: 'Drop an audio file or speak straight into your microphone. Both work in seconds.',
  },
  {
    icon: Languages,
    title: 'Multi-language',
    text: 'Transcribe Hindi, English, Punjabi and Urdu. Hindi lyrics come out in Devanagari.',
  },
  {
    icon: Sparkles,
    title: 'AI Summaries',
    text: 'Get clear bullet-point summaries of voice notes, talks and conversations.',
  },
  {
    icon: Music,
    title: 'Song Lyrics',
    text: 'Works on songs too. Get the lyrics and a summary of the theme and mood.',
  },
  {
    icon: Download,
    title: 'Copy and Download',
    text: 'Copy the transcript or summary, or download everything as a text file.',
  },
  {
    icon: History,
    title: 'Saved History',
    text: 'Log in to keep every result in your history and open it anytime.',
  },
]

const STEPS = [
  {
    icon: Mic,
    title: 'Upload or record',
    text: 'Add an audio file or record your voice right in the browser.',
  },
  {
    icon: FileText,
    title: 'AI transcribes it',
    text: 'Speech is converted into an accurate script in your chosen language.',
  },
  {
    icon: Sparkles,
    title: 'Get your summary',
    text: 'Read the transcript, see the key points, then copy or download them.',
  },
]

const USE_CASES = [
  'Voice notes',
  'Lectures',
  'Meetings',
  'Interviews',
  'Song lyrics',
  'Podcasts',
  'Ideas and reminders',
  'Hindi songs',
  'Speeches',
]

const CSS = `
html { scroll-behavior: smooth; }
@keyframes lp-wave { 0%, 100% { transform: scaleY(0.25); } 50% { transform: scaleY(1); } }
@keyframes lp-float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-14px); } }
@keyframes lp-blob { 0%, 100% { transform: translate(0, 0) scale(1); } 33% { transform: translate(30px, -40px) scale(1.1); } 66% { transform: translate(-25px, 25px) scale(0.95); } }
@keyframes lp-gradient { 0%, 100% { background-position: 0% 50%; } 50% { background-position: 100% 50%; } }
@keyframes lp-marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
@keyframes lp-fade-up { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: translateY(0); } }
@keyframes lp-ring { 0% { transform: scale(1); opacity: 0.5; } 100% { transform: scale(1.9); opacity: 0; } }
.lp-wave { animation: lp-wave 1.2s ease-in-out infinite; transform-origin: center; }
.lp-float { animation: lp-float 6s ease-in-out infinite; }
.lp-float-delay { animation: lp-float 7s ease-in-out 1.5s infinite; }
.lp-blob { animation: lp-blob 14s ease-in-out infinite; }
.lp-blob-slow { animation: lp-blob 20s ease-in-out 2s infinite reverse; }
.lp-gradient { animation: lp-gradient 6s ease infinite; }
.lp-marquee { animation: lp-marquee 28s linear infinite; }
.lp-fade-up { animation: lp-fade-up 0.8s ease-out both; }
.lp-ring { animation: lp-ring 2s ease-out infinite; }
@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  .lp-wave, .lp-float, .lp-float-delay, .lp-blob, .lp-blob-slow, .lp-gradient, .lp-marquee, .lp-ring { animation: none !important; }
  .lp-fade-up { animation: none !important; opacity: 1; }
}
`

const primaryBtn =
  'inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-3 text-base font-semibold text-primary-foreground shadow-lg shadow-primary/30 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-primary/40'

const secondaryBtn =
  'inline-flex items-center justify-center gap-2 rounded-full border border-border bg-card/60 px-7 py-3 text-base font-semibold text-foreground backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/50 hover:bg-card'

function Reveal({
  children,
  delay = 0,
  className = '',
}: {
  children: ReactNode
  delay?: number
  className?: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.15 }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none ${
        visible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
      } ${className}`}
    >
      {children}
    </div>
  )
}

function Waveform({ bars = 40, className = '' }: { bars?: number; className?: string }) {
  return (
    <div aria-hidden className={`flex items-center justify-center gap-[3px] ${className}`}>
      {Array.from({ length: bars }).map((_, i) => {
        const height = Math.round(30 + Math.abs(Math.sin(i * 0.7)) * 70)
        return (
          <span
            key={i}
            className="lp-wave w-[3px] rounded-full bg-primary"
            style={{ height: `${height}%`, animationDelay: `${(i % 12) * 90}ms` }}
          />
        )
      })}
    </div>
  )
}

function SectionHeading({
  eyebrow,
  title,
  text,
}: {
  eyebrow: string
  title: string
  text: string
}) {
  return (
    <div className="mx-auto max-w-2xl space-y-3 text-center">
      <span className="inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
        {eyebrow}
      </span>
      <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">{title}</h2>
      <p className="text-muted-foreground">{text}</p>
    </div>
  )
}

export default function LandingPage() {
  const [scrolled, setScrolled] = useState(false)

  // Email verify ya reset password ka link home pe aaye to tool page pe bhej do (hash ke saath)
  useEffect(() => {
    const hash = window.location.hash
    if (
      hash.includes('access_token=') ||
      hash.includes('type=recovery') ||
      hash.includes('error_code=')
    ) {
      window.location.replace('/summarizer' + hash)
    }
  }, [])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <main className="min-h-screen overflow-x-hidden bg-background text-foreground">
      <style>{CSS}</style>

      {/* Navbar */}
      <nav
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'border-b border-border bg-background/80 backdrop-blur-lg'
            : 'border-b border-transparent'
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
          <Link href="/" className="flex items-center gap-2">
            <span className="rounded-lg bg-primary p-2 shadow-md shadow-primary/30">
              <Mic className="h-5 w-5 text-primary-foreground" />
            </span>
            <span className="text-lg font-bold">
              AI Voice <span className="text-primary">Summariser</span>
            </span>
          </Link>

          <div className="hidden items-center gap-8 text-sm font-medium text-muted-foreground md:flex">
            <a href="#features" className="transition-colors hover:text-foreground">
              Features
            </a>
            <a href="#how-it-works" className="transition-colors hover:text-foreground">
              How it works
            </a>
            <a href="#use-cases" className="transition-colors hover:text-foreground">
              Use cases
            </a>
          </div>

          <Link
            href="/summarizer"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground shadow-md shadow-primary/30 transition-all hover:-translate-y-0.5 hover:shadow-lg"
          >
            Try it now
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative px-4 pb-20 pt-32 sm:px-6 sm:pt-40">
        {/* Animated background blobs */}
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
          <div className="lp-blob absolute -left-24 top-10 h-72 w-72 rounded-full bg-primary/20 blur-3xl" />
          <div className="lp-blob-slow absolute -right-20 top-40 h-80 w-80 rounded-full bg-primary/15 blur-3xl" />
          <div className="lp-blob absolute bottom-0 left-1/3 h-64 w-64 rounded-full bg-primary/10 blur-3xl" />
        </div>

        <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-2">
          <div className="space-y-7 text-center lg:text-left">
            <div
              className="lp-fade-up inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary"
              style={{ animationDelay: '0ms' }}
            >
              <Sparkles className="h-4 w-4" />
              Powered by AI
            </div>

            <h1
              className="lp-fade-up text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl"
              style={{ animationDelay: '120ms' }}
            >
              Turn your voice into{' '}
              <span className="lp-gradient bg-gradient-to-r from-primary via-primary/50 to-primary bg-[length:200%_auto] bg-clip-text text-transparent">
                text and summaries
              </span>
            </h1>

            <p
              className="lp-fade-up mx-auto max-w-xl text-lg text-muted-foreground lg:mx-0"
              style={{ animationDelay: '240ms' }}
            >
              Upload an audio file or record your voice. Get an accurate transcript in Hindi,
              English, Punjabi or Urdu, plus a short AI summary, in seconds.
            </p>

            <div
              className="lp-fade-up flex flex-col items-center gap-4 sm:flex-row sm:justify-center lg:justify-start"
              style={{ animationDelay: '360ms' }}
            >
              <Link href="/summarizer" className={primaryBtn}>
                <span className="relative flex h-5 w-5 items-center justify-center">
                  <span className="lp-ring absolute inset-0 rounded-full bg-primary-foreground/60" />
                  <Mic className="relative h-5 w-5" />
                </span>
                Try it now
              </Link>
              <a href="#how-it-works" className={secondaryBtn}>
                See how it works
              </a>
            </div>

            <p
              className="lp-fade-up text-sm text-muted-foreground"
              style={{ animationDelay: '480ms' }}
            >
              No sign-up needed. Log in only if you want to save your history.
            </p>
          </div>

          {/* Floating demo card */}
          <div className="lp-fade-up relative mx-auto w-full max-w-md" style={{ animationDelay: '300ms' }}>
            <div className="lp-float relative rounded-2xl border border-border bg-card/80 p-5 shadow-2xl shadow-primary/10 backdrop-blur">
              <div className="flex items-center gap-3">
                <span className="rounded-full bg-primary p-2.5">
                  <Mic className="h-4 w-4 text-primary-foreground" />
                </span>
                <div className="flex-1">
                  <p className="text-sm font-semibold">Team meeting.mp3</p>
                  <p className="text-xs text-muted-foreground">0:42 · English</p>
                </div>
                <span className="rounded-md bg-primary/10 px-2 py-1 text-xs font-semibold text-primary">
                  EN
                </span>
              </div>

              <Waveform bars={36} className="mt-4 h-14" />

              <div className="mt-4 space-y-2 border-t border-border pt-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Transcript
                </p>
                <p className="lp-fade-up text-sm text-foreground/80" style={{ animationDelay: '900ms' }}>
                  Let&apos;s finalise the launch plan by Friday and share the draft with the team.
                </p>
                <p className="lp-fade-up text-sm text-foreground/80" style={{ animationDelay: '1300ms' }}>
                  Priya will handle design, and I will prepare the demo.
                </p>
              </div>

              <div className="mt-4 space-y-2 border-t border-border pt-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Summary
                </p>
                {['Launch plan to be finalised by Friday', 'Design and demo tasks assigned'].map(
                  (item, i) => (
                    <p
                      key={item}
                      className="lp-fade-up flex items-start gap-2 text-sm"
                      style={{ animationDelay: `${1800 + i * 400}ms` }}
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" />
                      {item}
                    </p>
                  )
                )}
              </div>
            </div>

            <div className="lp-float-delay absolute -right-3 -top-5 rounded-xl border border-border bg-card px-3 py-2 text-sm font-semibold shadow-lg">
              हिन्दी
            </div>
            <div className="lp-float absolute -bottom-5 -left-3 flex items-center gap-2 rounded-xl border border-border bg-card px-3 py-2 text-sm font-semibold shadow-lg">
              <Sparkles className="h-4 w-4 text-primary" />
              Summary ready
            </div>
          </div>
        </div>
      </section>

      {/* Quick stats */}
      <section className="px-4 sm:px-6">
        <div className="mx-auto grid max-w-5xl grid-cols-2 gap-4 rounded-2xl border border-border bg-card/60 p-6 backdrop-blur sm:grid-cols-4">
          {[
            { value: '4', label: 'Languages' },
            { value: '2', label: 'Ways to add audio' },
            { value: '25MB', label: 'Max file size' },
            { value: 'Free', label: 'To try as a guest' },
          ].map((stat, i) => (
            <Reveal key={stat.label} delay={i * 100} className="text-center">
              <p className="text-3xl font-bold text-primary">{stat.value}</p>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Features */}
      <section id="features" className="scroll-mt-20 px-4 py-24 sm:px-6">
        <Reveal>
          <SectionHeading
            eyebrow="Features"
            title="Everything you need to turn audio into text"
            text="Simple to use, built for voice notes, talks, interviews and even songs."
          />
        </Reveal>

        <div className="mx-auto mt-14 grid max-w-6xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature, i) => (
            <Reveal key={feature.title} delay={(i % 3) * 120}>
              <div className="group h-full rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-2 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/10">
                <div className="mb-4 inline-flex rounded-xl bg-primary/10 p-3 transition-all duration-300 group-hover:rotate-6 group-hover:scale-110 group-hover:bg-primary">
                  <feature.icon className="h-6 w-6 text-primary transition-colors duration-300 group-hover:text-primary-foreground" />
                </div>
                <h3 className="mb-2 text-lg font-semibold">{feature.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{feature.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="scroll-mt-20 bg-muted/40 px-4 py-24 sm:px-6">
        <Reveal>
          <SectionHeading
            eyebrow="How it works"
            title="Three simple steps"
            text="From voice to a clean summary without any setup."
          />
        </Reveal>

        <div className="relative mx-auto mt-16 grid max-w-5xl gap-10 md:grid-cols-3">
          <div
            aria-hidden
            className="absolute left-[16%] right-[16%] top-8 hidden h-0.5 border-t-2 border-dashed border-primary/30 md:block"
          />
          {STEPS.map((step, i) => (
            <Reveal key={step.title} delay={i * 180} className="relative text-center">
              <div className="relative mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg shadow-primary/30">
                <step.icon className="h-7 w-7" />
                <span className="absolute -right-1 -top-1 flex h-6 w-6 items-center justify-center rounded-full border-2 border-background bg-card text-xs font-bold text-primary">
                  {i + 1}
                </span>
              </div>
              <h3 className="mb-2 text-lg font-semibold">{step.title}</h3>
              <p className="mx-auto max-w-xs text-sm text-muted-foreground">{step.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Use cases marquee */}
      <section id="use-cases" className="scroll-mt-20 overflow-hidden py-24">
        <Reveal>
          <SectionHeading
            eyebrow="Use cases"
            title="Made for every kind of audio"
            text="If someone is speaking or singing, it can be turned into text."
          />
        </Reveal>

        <div className="relative mt-12">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-background to-transparent"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-background to-transparent"
          />
          <div className="lp-marquee flex w-max gap-4">
            {[...USE_CASES, ...USE_CASES].map((item, i) => (
              <span
                key={`${item}-${i}`}
                className="flex items-center gap-2 whitespace-nowrap rounded-full border border-border bg-card px-6 py-3 text-sm font-medium shadow-sm"
              >
                <Headphones className="h-4 w-4 text-primary" />
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 pb-24 sm:px-6">
        <Reveal>
          <div className="relative mx-auto max-w-4xl overflow-hidden rounded-3xl bg-primary px-6 py-14 text-center text-primary-foreground shadow-2xl shadow-primary/30 sm:px-12">
            <div aria-hidden className="absolute inset-0 opacity-20">
              <Waveform bars={70} className="h-full" />
            </div>
            <div className="relative space-y-5">
              <h2 className="text-3xl font-bold sm:text-4xl">Ready to try it?</h2>
              <p className="mx-auto max-w-xl text-primary-foreground/80">
                Upload a file or record your voice and see your transcript and summary in seconds.
              </p>
              <Link
                href="/summarizer"
                className="inline-flex items-center gap-2 rounded-full bg-background px-8 py-3 text-base font-semibold text-foreground shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl"
              >
                Start now
                <ArrowRight className="h-5 w-5" />
              </Link>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Footer */}
      <footer className="border-t border-border px-4 py-8 text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} AI Voice Summariser. Turn voice into text, instantly.
      </footer>
    </main>
  )
}