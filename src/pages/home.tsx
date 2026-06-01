import { Bot } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function HomePage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto text-center space-y-8 animate-fade-up">
        <div className="flex justify-center">
          <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center">
            <Bot className="h-8 w-8 text-primary" />
          </div>
        </div>

        <div className="space-y-4">
          <h1 className="text-5xl font-bold tracking-tight">
            React + Vite Starter
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            An AI-first frontend boilerplate. Delete this page and start building
            your app. Ask your AI assistant to help you get started.
          </p>
        </div>

        <div className="flex items-center justify-center gap-4">
          <Button size="lg" asChild>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer">
              View on GitHub
            </a>
          </Button>
          <Button variant="outline" size="lg" asChild>
            <a href="https://vitejs.dev" target="_blank" rel="noopener noreferrer">
              Vite Docs
            </a>
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-8 text-left">
          {[
            {
              title: 'React 19 + Vite',
              desc: 'Fast builds, instant HMR, modern React features out of the box.',
            },
            {
              title: 'shadcn/ui + Tailwind v4',
              desc: 'Beautiful components with a consistent design system.',
            },
            {
              title: 'AI-first workflow',
              desc: 'Figma MCP, custom skills, and agent conventions pre-configured.',
            },
          ].map(({ title, desc }) => (
            <div key={title} className="p-4 rounded-lg border bg-card card-interactive">
              <h3 className="font-semibold mb-2">{title}</h3>
              <p className="text-sm text-muted-foreground">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
