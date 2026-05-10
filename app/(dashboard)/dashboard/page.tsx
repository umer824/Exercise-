import { 
  Plus, 
  TrendingUp, 
  Clock, 
  BookOpen,
  ArrowRight
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold font-serif">Welcome back, Scholar</h1>
        <p className="text-muted-foreground">Ready to transform your learning materials today?</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: "Learning Streak", value: "5 Days", icon: TrendingUp, color: "text-orange-500" },
          { label: "Study Time", value: "12.4 hrs", icon: Clock, color: "text-blue-500" },
          { label: "Materials", value: "24", icon: BookOpen, color: "text-green-500" },
        ].map((stat) => (
          <div key={stat.label} className="p-6 rounded-2xl bg-card border shadow-sm flex items-center gap-4">
            <div className={`p-3 rounded-xl bg-muted ${stat.color}`}>
              <stat.icon size={24} />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
              <p className="text-2xl font-bold">{stat.value}</p>
            </div>
          </div>
        ))}
        
        <Link href="/dashboard/new" className="p-6 rounded-2xl bg-primary text-primary-foreground shadow-sm flex items-center justify-between group hover:bg-primary/90 transition-all">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-xl bg-white/20">
              <Plus size={24} />
            </div>
            <span className="font-bold text-lg">New Material</span>
          </div>
          <ArrowRight className="opacity-0 group-hover:opacity-100 transition-all -translate-x-4 group-hover:translate-x-0" size={20} />
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold">Recent Materials</h2>
            <Link href="/library" className="text-sm text-primary hover:underline">View All</Link>
          </div>
          
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="p-4 rounded-xl bg-card border shadow-sm hover:shadow-md transition-all flex items-center justify-between group">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-16 bg-muted rounded-md overflow-hidden flex items-center justify-center">
                    <BookOpen className="text-muted-foreground/50" size={20} />
                  </div>
                  <div>
                    <h3 className="font-medium group-hover:text-primary transition-colors">Introduction to Quantum Mechanics</h3>
                    <p className="text-xs text-muted-foreground">PDF • Uploaded 2 days ago</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-2 w-24 bg-muted rounded-full overflow-hidden">
                    <div className="h-full bg-primary w-2/3" />
                  </div>
                  <span className="text-xs font-medium">65%</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <h2 className="text-xl font-bold">Quick Actions</h2>
          <div className="grid grid-cols-2 gap-4">
            {["Quizzes", "Flashcards", "Summaries", "Chat"].map((action) => (
              <button key={action} className="p-4 rounded-xl bg-muted/50 hover:bg-muted border text-center transition-all">
                <span className="text-sm font-medium">{action}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
