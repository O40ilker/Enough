import { useState } from "react"
import { motion } from "framer-motion"
import { 
  Smartphone, 
  Instagram, 
  Timer, 
  Brain, 
  MapPin, 
  Users, 
  Unlock, 
  CheckCircle2, 
  AlertCircle,
  ShieldCheck,
  Layout,
  MessageSquare,
  Sparkles,
  Heart
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { toast } from "sonner"

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
}

const stagger = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
}

export function HomePage() {
  const [email, setEmail] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return
    
    toast.success("You're on the list! We'll notify you when Enough launches.")
    setEmail("")
  }

  return (
    <div className="min-h-screen bg-background font-sans selection:bg-purple-100 selection:text-purple-900">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-20 pb-32 lg:pt-32 lg:pb-48">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-gradient-to-b from-purple-100/50 to-transparent rounded-full blur-3xl opacity-50" />
          <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-blue-50/50 rounded-full blur-3xl opacity-50" />
        </div>

        <div className="container px-4 mx-auto">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
            <motion.div 
              className="flex-1 text-center lg:text-left"
              initial="initial"
              animate="animate"
              variants={stagger}
            >
              <motion.div variants={fadeIn} className="inline-block mb-4">
                <Badge variant="secondary" className="px-4 py-1 text-sm font-medium bg-purple-50 text-purple-700 border-purple-100">
                  Coming Soon to Android & iOS
                </Badge>
              </motion.div>
              
              <motion.h1 
                variants={fadeIn}
                className="text-5xl lg:text-7xl font-bold tracking-tight text-foreground mb-6"
              >
                Your Phone Doesn't Control You. <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-blue-600">You Do.</span>
              </motion.h1>
              
              <motion.p 
                variants={fadeIn}
                className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto lg:mx-0 leading-relaxed"
              >
                Enough is the smart focus app that understands you're human. Not rigid. Not punishing. Just helpful. Take back your time, one intentional moment at a time.
              </motion.p>

              <motion.div variants={fadeIn} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto lg:mx-0">
                <form onSubmit={handleSubmit} className="flex w-full gap-2">
                  <Input 
                    type="email" 
                    placeholder="Enter your email" 
                    className="h-12 bg-white/80 backdrop-blur-sm border-purple-100 focus:ring-purple-500"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                  <Button type="submit" size="lg" className="bg-purple-600 hover:bg-purple-700 text-white px-8 h-12 shadow-lg shadow-purple-200">
                    Join Waitlist
                  </Button>
                </form>
              </motion.div>

              <motion.div variants={fadeIn} className="mt-8 flex items-center justify-center lg:justify-start gap-4">
                <div className="flex -space-x-2">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="w-8 h-8 rounded-full border-2 border-background bg-muted flex items-center justify-center overflow-hidden">
                      <img src={`https://i.pravatar.cc/100?u=${i}`} alt="User" />
                    </div>
                  ))}
                </div>
                <p className="text-sm text-muted-foreground font-medium">
                  Join <span className="text-foreground font-bold">2,400+</span> people taking back their time
                </p>
              </motion.div>
            </motion.div>

            <motion.div 
              className="flex-1 relative"
              initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="relative mx-auto w-[280px] h-[580px] bg-slate-900 rounded-[3rem] border-[8px] border-slate-800 shadow-2xl overflow-hidden">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-slate-800 rounded-b-2xl z-20" />
                <div className="absolute inset-0 bg-gradient-to-br from-purple-500 to-blue-600 p-6 flex flex-col justify-between text-white">
                  <div className="mt-12 space-y-4">
                    <div className="h-12 w-12 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center">
                      <Timer className="w-6 h-6" />
                    </div>
                    <h3 className="text-2xl font-bold">Focus Mode</h3>
                    <p className="text-white/80 text-sm">You have 15 minutes left of deep work.</p>
                  </div>
                  
                  <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-4 mb-4 border border-white/20">
                    <p className="text-xs font-medium uppercase tracking-wider opacity-70 mb-2">Intent Check</p>
                    <p className="text-sm font-medium">"Why are you opening Instagram?"</p>
                    <div className="mt-3 flex gap-2">
                      <div className="h-8 flex-1 bg-white/20 rounded-lg" />
                      <div className="h-8 flex-1 bg-white/20 rounded-lg" />
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Decorative elements */}
              <div className="absolute -top-10 -right-10 w-32 h-32 bg-yellow-200/30 rounded-full blur-2xl animate-pulse" />
              <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-purple-300/20 rounded-full blur-3xl" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-24 bg-slate-50">
        <div className="container px-4 mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Sound familiar?</h2>
            <p className="text-muted-foreground text-lg">We've all been there. Willpower alone isn't enough.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: <Instagram className="w-6 h-6 text-pink-500" />,
                text: "Opened Instagram 'just for a second'... 45 minutes later...",
                bg: "bg-pink-50"
              },
              {
                icon: <Smartphone className="w-6 h-6 text-blue-500" />,
                text: "Deleted TikTok. Downloaded it again. Repeat every single week.",
                bg: "bg-blue-50"
              },
              {
                icon: <AlertCircle className="w-6 h-6 text-orange-500" />,
                text: "You KNOW you're wasting time. But your brain wants that hit.",
                bg: "bg-orange-50"
              }
            ].map((item, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -5 }}
                className={`p-8 rounded-3xl ${item.bg} border border-white shadow-sm`}
              >
                <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm mb-6">
                  {item.icon}
                </div>
                <p className="text-lg font-medium leading-relaxed text-slate-800">
                  "{item.text}"
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24">
        <div className="container px-4 mx-auto">
          <div className="flex flex-col lg:flex-row items-end justify-between mb-16 gap-6">
            <div className="max-w-2xl">
              <Badge className="mb-4 bg-purple-100 text-purple-700 hover:bg-purple-100 border-none">The Enough Way</Badge>
              <h2 className="text-4xl lg:text-5xl font-bold">How Enough is Different</h2>
            </div>
            <p className="text-muted-foreground text-lg lg:max-w-xs">
              Built for humans, not robots. We don't just block; we help you understand your habits.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Intent Check",
                desc: "A gentle popup that asks 'Why are you opening this?' before the app loads. Makes you pause and reflect.",
                icon: <MessageSquare className="w-6 h-6" />,
                color: "text-purple-600",
                bg: "bg-purple-50"
              },
              {
                title: "Smart Blocking",
                desc: "Block apps but keep emergency overrides. Need a 2-minute unlock? We've got you, but we'll hold you to it.",
                icon: <ShieldCheck className="w-6 h-6" />,
                color: "text-blue-600",
                bg: "bg-blue-50"
              },
              {
                title: "Context Awareness",
                desc: "Stricter during work hours, relaxed in the evenings. Enough adapts to your schedule automatically.",
                icon: <Layout className="w-6 h-6" />,
                color: "text-emerald-600",
                bg: "bg-emerald-50"
              },
              {
                title: "Quick Focus Mode",
                desc: "One tap to start a 25, 45, or 60-minute session. A beautiful countdown keeps you on track.",
                icon: <Timer className="w-6 h-6" />,
                color: "text-orange-600",
                bg: "bg-orange-50"
              },
              {
                title: "Daily Reflection",
                desc: "Insightful stats that matter. 'You tried opening TikTok 17 times. You saved 1h 20m today.'",
                icon: <Brain className="w-6 h-6" />,
                color: "text-indigo-600",
                bg: "bg-indigo-50"
              }
            ].map((feature, i) => (
              <Card key={i} className="border-none shadow-xl shadow-slate-100/50 overflow-hidden group">
                <CardHeader className="pb-4">
                  <div className={`w-12 h-12 ${feature.bg} ${feature.color} rounded-2xl flex items-center justify-center mb-4 transition-transform group-hover:scale-110 duration-300`}>
                    {feature.icon}
                  </div>
                  <CardTitle className="text-2xl">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">
                    {feature.desc}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Coming Soon Section */}
      <section className="py-24 bg-slate-900 text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-purple-600/20 rounded-full blur-[120px] -mr-48 -mt-48" />
        
        <div className="container px-4 mx-auto relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">On the Roadmap</h2>
            <p className="text-slate-400">The future of focus is intelligent and supportive.</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {[
              { title: "AI Behavior Learning", icon: <Brain className="w-5 h-5" /> },
              { title: "Location Rules", icon: <MapPin className="w-5 h-5" /> },
              { title: "Accountability Mode", icon: <Users className="w-5 h-5" /> },
              { title: "Dopamine Replacement", icon: <Sparkles className="w-5 h-5" /> },
              { title: "Friction Unlock", icon: <Unlock className="w-5 h-5" /> }
            ].map((item, i) => (
              <div key={i} className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm hover:bg-white/10 transition-colors">
                <div className="w-10 h-10 rounded-xl bg-purple-500/20 flex items-center justify-center mb-4 text-purple-400">
                  {item.icon}
                </div>
                <h4 className="font-semibold text-sm leading-tight">{item.title}</h4>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-24">
        <div className="container px-4 mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Simple, transparent pricing</h2>
            <p className="text-muted-foreground">Start for free, upgrade when you're ready.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Free Tier */}
            <Card className="relative overflow-hidden border-2 border-slate-100 hover:border-purple-100 transition-colors">
              <CardHeader className="p-8">
                <CardTitle className="text-2xl">Enough Free</CardTitle>
                <CardDescription>Essential tools to start your journey.</CardDescription>
                <div className="mt-4 flex items-baseline">
                  <span className="text-5xl font-bold">€0</span>
                  <span className="ml-1 text-muted-foreground">/forever</span>
                </div>
              </CardHeader>
              <CardContent className="px-8 pb-8">
                <ul className="space-y-4">
                  {[
                    "Basic app blocking",
                    "Unlimited Focus sessions",
                    "Daily usage stats",
                    "Standard Intent Checks"
                  ].map((feature, i) => (
                    <li key={i} className="flex items-center gap-3">
                      <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter className="px-8 pb-8">
                <Button variant="outline" className="w-full h-12">Get Started</Button>
              </CardFooter>
            </Card>

            {/* Pro Tier */}
            <Card className="relative overflow-hidden border-2 border-purple-200 shadow-2xl shadow-purple-100">
              <div className="absolute top-0 right-0 bg-purple-600 text-white px-4 py-1 rounded-bl-xl text-xs font-bold uppercase tracking-widest">
                Most Popular
              </div>
              <CardHeader className="p-8">
                <CardTitle className="text-2xl">Enough Pro</CardTitle>
                <CardDescription>The ultimate focus companion.</CardDescription>
                <div className="mt-4 flex items-baseline">
                  <span className="text-5xl font-bold">€5</span>
                  <span className="ml-1 text-muted-foreground">/month</span>
                </div>
                <Badge className="mt-4 w-fit bg-orange-100 text-orange-700 hover:bg-orange-100 border-none">
                  Early supporters get 50% off forever
                </Badge>
              </CardHeader>
              <CardContent className="px-8 pb-8">
                <ul className="space-y-4">
                  {[
                    "Everything in Free",
                    "Advanced AI habit insights",
                    "Location-based focus rules",
                    "Cross-device sync",
                    "Priority access to new features",
                    "Accountability partner mode"
                  ].map((feature, i) => (
                    <li key={i} className="flex items-center gap-3">
                      <CheckCircle2 className="w-5 h-5 text-purple-500" />
                      <span className="font-medium">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter className="px-8 pb-8">
                <Button className="w-full h-12 bg-purple-600 hover:bg-purple-700 shadow-lg shadow-purple-200">
                  Go Pro
                </Button>
              </CardFooter>
            </Card>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-24 relative">
        <div className="container px-4 mx-auto">
          <div className="bg-gradient-to-br from-purple-600 to-blue-700 rounded-[3rem] p-8 md:p-16 text-center text-white relative overflow-hidden shadow-3xl shadow-purple-200">
            {/* Background pattern */}
            <div className="absolute inset-0 opacity-10 pointer-events-none">
              <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-from)_0%,_transparent_100%)]" />
            </div>
            
            <div className="relative z-10 max-w-3xl mx-auto">
              <h2 className="text-4xl lg:text-6xl font-bold mb-6">Ready to take back your time?</h2>
              <p className="text-purple-100 text-xl mb-10 opacity-90">
                Be the first to know when we launch on Android (iOS coming later). Join thousands of others on the waitlist.
              </p>
              
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                <Input 
                  type="email" 
                  placeholder="Enter your email" 
                  className="h-14 bg-white/10 backdrop-blur-md border-white/20 text-white placeholder:text-white/60 focus:ring-white"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                <Button type="submit" size="lg" className="bg-white text-purple-600 hover:bg-slate-100 h-14 px-8 font-bold text-lg">
                  Get Early Access
                </Button>
              </form>
              
              <p className="mt-6 text-sm text-purple-200/80">
                No spam. Only major updates. Unsubscribe anytime.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-slate-100">
        <div className="container px-4 mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-purple-600 rounded-lg flex items-center justify-center text-white font-bold">E</div>
              <span className="text-xl font-bold tracking-tight">Enough</span>
            </div>
            
            <div className="flex items-center gap-8 text-sm font-medium text-muted-foreground">
              <a href="#" className="hover:text-purple-600 transition-colors">Twitter</a>
              <a href="#" className="hover:text-purple-600 transition-colors">Instagram</a>
              <a href="#" className="hover:text-purple-600 transition-colors">Privacy</a>
              <a href="#" className="hover:text-purple-600 transition-colors">Terms</a>
            </div>
            
            <div className="flex items-center gap-1 text-sm text-muted-foreground">
              <span>Made with</span>
              <Heart className="w-4 h-4 text-red-400 fill-red-400" />
              <span>by Enough Team</span>
            </div>
          </div>
          
          <div className="mt-12 text-center text-xs text-muted-foreground">
            © {new Date().getFullYear()} Enough Focus. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  )
}
