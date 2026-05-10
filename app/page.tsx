import Link from "next/link";
import { GraduationCap, ArrowRight, Sparkles, Brain, Mic, Layout } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background selection:bg-primary/20">
      {/* Hero Section */}
      <header className="px-4 lg:px-6 h-20 flex items-center border-b glass fixed top-0 w-full z-50">
        <Link className="flex items-center justify-center gap-2" href="#">
          <div className="bg-primary p-2 rounded-xl text-primary-foreground">
            <GraduationCap className="h-6 w-6" />
          </div>
          <span className="text-2xl font-bold tracking-tight font-serif">LearnForge</span>
        </Link>
        <nav className="ml-auto flex gap-4 sm:gap-6 items-center">
          <Link className="text-sm font-medium hover:text-primary transition-colors" href="#features">
            Features
          </Link>
          <Link href="/sign-in">
            <Button variant="ghost" className="rounded-xl">Log in</Button>
          </Link>
          <Link href="/sign-up">
            <Button className="rounded-xl px-6">Get Started</Button>
          </Link>
        </nav>
      </header>

      <main className="flex-1 pt-20">
        <section className="w-full py-24 md:py-32 lg:py-48 px-4 flex flex-col items-center text-center relative overflow-hidden">
          {/* Animated Background Orbs */}
          <div className="absolute top-0 -left-4 w-72 h-72 bg-primary/20 rounded-full blur-[100px] animate-pulse" />
          <div className="absolute bottom-0 -right-4 w-96 h-96 bg-accent/20 rounded-full blur-[100px] animate-pulse delay-700" />
          
          <div className="container px-4 md:px-6 relative z-10">
            <div className="flex flex-col items-center space-y-8">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary text-secondary-foreground text-sm font-medium border border-primary/20 animate-bounce">
                <Sparkles size={16} />
                <span>AI-Powered Learning is here</span>
              </div>
              
              <h1 className="text-5xl md:text-7xl font-bold tracking-tighter font-serif max-w-4xl leading-[1.1]">
                Master Any Topic with <span className="text-primary italic">AI Precision</span>
              </h1>
              
              <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl/relaxed lg:text-2xl/relaxed">
                Transform PDFs, videos, and notes into interactive study tools. 
                Summaries, quizzes, mind maps, and podcasts — all in one click.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/sign-up">
                  <Button size="lg" className="rounded-2xl px-10 text-lg h-14 group">
                    Start Learning Free
                    <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
                <Link href="#features">
                  <Button size="lg" variant="outline" className="rounded-2xl px-10 text-lg h-14">
                    Explore Features
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section id="features" className="w-full py-24 bg-muted/30">
          <div className="container px-4 md:px-6 mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                { 
                  title: "Smart Summaries", 
                  desc: "Get 3-tier summaries from executive briefs to detailed section breakdowns.",
                  icon: Layout,
                  color: "bg-blue-500/10 text-blue-600"
                },
                { 
                  title: "AI Podcasts", 
                  desc: "Listen to your study material as a conversational podcast with natural AI voices.",
                  icon: Mic,
                  color: "bg-purple-500/10 text-purple-600"
                },
                { 
                  title: "Interactive Mind Maps", 
                  desc: "Visualize complex concepts with auto-generated, interactive JSON tree structures.",
                  icon: Brain,
                  color: "bg-green-500/10 text-green-600"
                },
              ].map((feature, i) => (
                <div key={i} className="p-8 rounded-3xl bg-card border shadow-sm hover:shadow-xl transition-all group">
                  <div className={`w-12 h-12 rounded-2xl ${feature.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                    <feature.icon size={24} />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {feature.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="w-full py-12 border-t px-4 md:px-6">
        <div className="container mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <GraduationCap className="text-primary" />
            <span className="font-bold font-serif">LearnForge</span>
          </div>
          <p className="text-sm text-muted-foreground">© 2026 LearnForge AI. All rights reserved.</p>
          <div className="flex gap-6">
            <Link className="text-sm hover:underline underline-offset-4" href="#">Terms</Link>
            <Link className="text-sm hover:underline underline-offset-4" href="#">Privacy</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
