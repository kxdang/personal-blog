import { PageSEO } from '@/components/SEO'
import siteMetadata from '@/data/siteMetadata'
import Link from '@/components/Link'

const sections = [
  {
    emoji: '📚',
    title: 'Learning & Retention',
    intro:
      'The biggest shift in how I learn. Claude Code runs directly on my Obsidian vault, turning rough notes into pedagogical explainers and pressure-testing what I think I know. Every day I resurface a random old note, so past learning keeps coming back instead of quietly rotting.',
    tools: [
      {
        name: 'Obsidian',
        description:
          'My notetaking and learning hub. A daily random note resurfaces something I wrote months ago, which has done more for retention than any rereading ever did.',
        url: 'https://obsidian.md',
      },
      {
        name: 'Claude Code',
        description:
          'CLI-based AI pair programmer that also works directly on my notes, generating explainers and quizzing me on concepts I captured but never fully digested.',
        url: 'https://claude.com/claude-code',
      },
    ],
  },
  {
    emoji: '🏠',
    title: 'Self-Hosted & Homelab',
    intro:
      'The tools I am proudest of are the ones I built myself. These run as Docker containers on my Proxmox homelab, served from a mini PC in my living room behind Cloudflare Zero Trust.',
    tools: [
      {
        name: 'Budget Tracker',
        description:
          'Real-time budget tracker built with Next.js, PocketBase, n8n, and a local LLM. Transactions appear minutes after a card is charged, and no financial data ever leaves my network.',
        url: '/blog/building-budget-tracker',
      },
      {
        name: "🧠 Kien's Brain",
        description:
          'A read-only reader for my Obsidian vault that I can pull up on my phone anywhere. Every day it resurfaces a random note, quizzes me on a random section with active recall, and pairs notes with interactive HTML learners that Claude Code generates with diagrams to explain the concepts. It syncs from my vault every 5 minutes, and my encrypted notes stay encrypted and never show up in it.',
      },
      {
        name: 'Tempo',
        description:
          'My own time and habit tracking app. Built for exactly how I want to track my days, no subscription, no feature bloat.',
      },
      {
        name: 'n8n',
        description:
          'Self-hosted workflow automation that glues everything together: email scraping, local AI categorization, and Telegram alerts, all without writing pipeline code.',
        url: 'https://n8n.io',
      },
    ],
  },
  {
    emoji: '⚡',
    title: 'Building',
    intro:
      'I build strictly with Claude Code on Opus 5.5 now. No IDE, just several agents working in parallel terminals, each on its own task, so I am reviewing and steering instead of typing every line.',
    tools: [
      {
        name: 'Claude Code + cmux',
        description:
          'My whole dev setup. cmux lets me run multiple Claude Code agents side by side, one building a feature, one fixing a bug, one writing docs, for as much output as possible.',
        url: 'https://claude.com/claude-code',
      },
      {
        name: 'Claude Code Remote',
        description:
          'My live projects are maintained from a Mac mini running 24/7 with a cmux session in the background. With Claude Code remote I can adjust code on the fly and fix client issues from my phone when I am away from my desk.',
      },
      {
        name: 'Static Personal Apps',
        description:
          'I like having Claude Code generate small static apps just for me, plain HTML I open on my phone. My favourite is my travel companion app that helps me plan each day of a trip. Blog post coming soon.',
      },
    ],
  },
  {
    emoji: '🧪',
    title: 'Currently Trying',
    intro:
      'cmux is still my daily driver, but running several agents at once has become the bottleneck, and a wave of new tools is built for exactly that. I am trying these three side by side to see which one earns a permanent spot. Whichever wins, I will write up what I learned.',
    tools: [
      {
        name: 'Orca',
        description:
          'A desktop workspace that runs Claude Code and other agents side by side, each in its own git worktree, and pings me when one finishes or needs my input.',
        url: 'https://github.com/stablyai/orca',
      },
      {
        name: 'Herdr',
        description:
          'A terminal multiplexer built for coding agents. It shows at a glance whether each one is working, blocked, or done, and lets agents open panes and hand prompts to each other.',
        url: 'https://github.com/naaive/herdr',
      },
      {
        name: 'Rex',
        description:
          'A modern terminal from the makers of Ghostty that makes every machine feel local. It runs on Mac, iPhone and iPad, so a session on the Mac mini feels like it is running right in front of me.',
        url: 'https://www.superlogical.com/rex',
      },
    ],
  },
  {
    emoji: '🎙️',
    title: 'Capturing Ideas',
    intro:
      'Most of my ideas show up while I am nowhere near a keyboard. Dictation turns scattered thoughts into notes before they evaporate. I type at roughly 80 to 100 words per minute, but with dictation I can get thoughts down at around 150. Once you get used to that speed, going back to typing everything out feels painfully slow. I dictate purely offline now, so nothing I say leaves my machine.',
    tools: [
      {
        name: 'VoiceInk',
        description:
          'My permanent dictation tool. Runs fully offline and locally for privacy. After trying SuperWhisper and Wispr Flow, I stuck with VoiceInk because the pricing and feature set are very close to both.',
        url: 'https://tryvoiceink.com',
      },
    ],
  },
]

function ToolCard({ tool }) {
  const cardClasses =
    'group p-5 rounded-lg border border-gray-200 dark:border-gray-700 transition-all bg-white dark:bg-gray-800'
  const content = (
    <>
      <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-2 group-hover:text-primary-500 dark:group-hover:text-primary-400 transition-colors flex items-center gap-1.5">
        {tool.name}
        {tool.url && (
          <svg
            className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
            />
          </svg>
        )}
      </h3>
      <p className="text-sm text-gray-600 dark:text-gray-300">{tool.description}</p>
    </>
  )

  if (!tool.url) {
    return <div className={cardClasses}>{content}</div>
  }

  return (
    <Link
      href={tool.url}
      className={`${cardClasses} hover:border-primary-500 dark:hover:border-primary-400 hover:shadow-md`}
    >
      {content}
    </Link>
  )
}

export default function Tools() {
  return (
    <>
      <PageSEO title={`Tools - ${siteMetadata.author}`} description="My productivity stack" />
      <div className="divide-y divide-gray-200 dark:divide-gray-700">
        <div className="space-y-2 pt-6 pb-8 md:space-y-5">
          <h1 className="text-3xl font-extrabold leading-9 tracking-tight text-gray-900 dark:text-gray-100 sm:text-4xl sm:leading-10 md:text-6xl md:leading-14">
            🛠️ My Stack
          </h1>
          <div className="max-w-3xl space-y-4">
            <p className="text-lg leading-7 text-gray-600 dark:text-gray-300">
              This is less a list of apps and more the system behind how I stay productive: how I
              learn and actually retain things, how I capture ideas before they disappear, and the
              apps I have built for myself when nothing off the shelf fit.
            </p>
          </div>
        </div>

        <div className="py-12">
          {sections.map((section) => (
            <div key={section.title} className="mb-12 last:mb-0">
              <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-4 flex items-center gap-2">
                <span className="text-2xl">{section.emoji}</span>
                {section.title}
              </h2>
              {section.intro && (
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-4 max-w-3xl">
                  {section.intro}
                </p>
              )}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {section.tools.map((tool) => (
                  <ToolCard key={tool.name} tool={tool} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}
