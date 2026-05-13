"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Button } from "@/components/ui/button";
import { AnimatedCounter } from "@/components/animated-counter";
import { BentoGrid, BentoGridItem } from "@/components/bento-grid";
import { Marquee } from "@/components/marquee";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  Server,
  Cloud,
  Settings,
  Headset,
  BookOpen,
  ArrowRight,
  ShieldCheck,
  Award,
  Users,
  Sparkles,
  Briefcase,
  BarChart,
  Plug,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const products = [
  {
    title: "Tally Prime Silver",
    description: "Single user edition for standalone PCs. Perfect for small businesses.",
    header: (
      <motion.div 
        whileHover={{ scale: 1.05 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        className="flex flex-1 w-full h-full min-h-[8rem] rounded-xl bg-gradient-to-br from-neutral-200 dark:from-neutral-900 dark:to-neutral-800 to-neutral-100 overflow-hidden relative group"
      >
        <div className="absolute inset-0 bg-white/20 dark:bg-black/20 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out"></div>
        <Settings className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 text-neutral-400 opacity-50 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500" />
      </motion.div>
    ),
    icon: <Settings className="h-4 w-4 text-neutral-500" />,
  },
  {
    title: "Tally Prime Gold",
    description: "Unlimited users on a local area network (LAN). Ideal for enterprises.",
    header: (
      <motion.div 
        whileHover={{ scale: 1.05 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        className="flex flex-1 w-full h-full min-h-[8rem] rounded-xl bg-gradient-to-br from-amber-200 dark:from-amber-900 dark:to-amber-800 to-amber-100 overflow-hidden relative group"
      >
         <div className="absolute inset-0 bg-white/20 dark:bg-black/20 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out"></div>
         <Users className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 text-amber-500/50 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500" />
      </motion.div>
    ),
    icon: <Users className="h-4 w-4 text-neutral-500" />,
  },
  {
    title: "Tally Prime Server",
    description: "Enterprise-class product that provides fast, secure data access.",
    header: (
      <motion.div 
        whileHover={{ scale: 1.05 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        className="flex flex-1 w-full h-full min-h-[8rem] rounded-xl bg-gradient-to-br from-blue-200 dark:from-blue-900 dark:to-blue-800 to-blue-100 overflow-hidden relative group"
      >
         <div className="absolute inset-0 bg-white/20 dark:bg-black/20 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out"></div>
         <Server className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 text-blue-500/50 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500" />
      </motion.div>
    ),
    icon: <Server className="h-4 w-4 text-neutral-500" />,
  },
];

const reviews = [
  { name: "Shahid Ali", username: "@shahid_ops", body: "From installation to ongoing support, the team provided excellent guidance." },
  { name: "Anita Nair", username: "@anita_finance", body: "Their Tally synchronization and remote access solutions are truly reliable." },
  { name: "Ravi Menon", username: "@ravi_biz", body: "Transformed the way we handle accounting. Seamless and error-free." },
  { name: "John Doe", username: "@john_mfg", body: "The custom TDL modules saved us hundreds of hours every month." },
  { name: "Priya S.", username: "@priya_retail", body: "Excellent training provided to our staff. Highly recommended!" },
];

const ReviewCard = ({ name, username, body }: { name: string; username: string; body: string }) => {
  return (
    <figure className="relative w-72 cursor-pointer overflow-hidden rounded-xl border p-6 border-gray-950/[.1] bg-gray-950/[.01] hover:bg-gray-950/[.05] dark:border-gray-50/[.1] dark:bg-gray-50/[.10] dark:hover:bg-gray-50/[.15] transition-all duration-300 hover:scale-105 hover:shadow-xl">
      <div className="flex flex-row items-center gap-2">
        <div className="flex flex-col">
          <figcaption className="text-sm font-medium dark:text-white">{name}</figcaption>
          <p className="text-xs font-medium dark:text-white/40">{username}</p>
        </div>
      </div>
      <blockquote className="mt-4 text-sm leading-relaxed">{body}</blockquote>
    </figure>
  );
};

export default function Home() {
  const containerRef = useRef(null);
  const heroRef = useRef(null);
  const statsRef = useRef(null);
  const servicesRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: containerRef });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Magnetic Hero Text
      const heroTexts = gsap.utils.toArray(".hero-text");
      gsap.from(heroTexts, {
        y: 100,
        opacity: 0,
        rotationX: -45,
        transformOrigin: "0% 50% -50",
        duration: 1.2,
        stagger: 0.15,
        ease: "power4.out",
        delay: 0.2,
      });

      // Stats Section Stagger
      gsap.from(".stat-card", {
        scrollTrigger: { trigger: statsRef.current, start: "top 85%" },
        y: 50,
        opacity: 0,
        scale: 0.9,
        duration: 0.8,
        stagger: 0.15,
        ease: "back.out(1.5)",
      });
      
      // Products Section
      gsap.from(".product-card", {
        scrollTrigger: { trigger: "#products", start: "top 80%" },
        y: 40,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: "power3.out",
      });

      // Services Cards
      gsap.from(".service-item", {
        scrollTrigger: { trigger: servicesRef.current, start: "top 80%" },
        y: 50,
        opacity: 0,
        scale: 0.95,
        duration: 0.7,
        stagger: {
          each: 0.1,
          grid: "auto",
          from: "start"
        },
        ease: "back.out(1.2)",
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="flex flex-col items-center justify-center min-h-screen overflow-x-hidden">
      {/* Hero Section with Parallax */}
      <section ref={heroRef} className="w-full relative min-h-[90vh] flex flex-col items-center justify-center text-center overflow-hidden">
        {/* Animated Background */}
        <motion.div style={{ y, opacity }} className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-white dark:bg-black bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:24px_36px]"></div>
          {/* Decorative Orbs */}
          <motion.div 
            animate={{ scale: [1, 1.2, 1], rotate: [0, 90, 0] }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute top-[20%] left-[20%] w-[40rem] h-[40rem] bg-primary/20 dark:bg-primary/10 rounded-full blur-[120px] mix-blend-multiply" 
          />
          <motion.div 
            animate={{ scale: [1, 1.5, 1], rotate: [0, -90, 0] }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
            className="absolute bottom-[10%] right-[10%] w-[30rem] h-[30rem] bg-blue-500/20 dark:bg-blue-500/10 rounded-full blur-[100px] mix-blend-multiply" 
          />
        </motion.div>
        
        <div className="container px-4 md:px-6 relative z-10">
          <div className="inline-flex items-center rounded-full border px-3 py-1 text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent bg-secondary text-secondary-foreground shadow-sm hover:bg-secondary/80 mb-8 hero-text backdrop-blur-sm bg-white/50 dark:bg-black/50 border-white/20">
            <Sparkles className="w-4 h-4 mr-2 text-primary" />
            Five-Star Certified Tally Partner
          </div>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tight mb-8 hero-text text-balance leading-tight">
            Empower Your Business<br className="hidden lg:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-blue-500 to-indigo-600 animate-gradient-x">
              {" "}Advanced Solutions
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-10 max-w-[48rem] mx-auto hero-text text-balance">
            We provide expert Tally Prime sales, seamless implementation, tailored customizations, and comprehensive training.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center hero-text">
            <Button size="lg" className="h-14 px-8 text-lg gap-2 rounded-full shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/40 transition-all hover:-translate-y-1">
              Get Started <ArrowRight className="w-5 h-5" />
            </Button>
            <Button size="lg" variant="outline" className="h-14 px-8 text-lg rounded-full backdrop-blur-sm bg-white/5 dark:bg-black/5 border-primary/20 hover:bg-primary/10 transition-all hover:-translate-y-1">
              Book a Consultation
            </Button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section ref={statsRef} className="w-full py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/5 -skew-y-2 origin-left -z-10"></div>
        <div className="container px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
            <div className="stat-card flex flex-col items-center justify-center space-y-3">
              <h3 className="text-5xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-br from-foreground to-foreground/50 flex drop-shadow-sm">
                <AnimatedCounter value={20} />+
              </h3>
              <p className="text-base font-semibold text-muted-foreground uppercase tracking-widest">Years Experience</p>
            </div>
            <div className="stat-card flex flex-col items-center justify-center space-y-3">
              <h3 className="text-5xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-br from-foreground to-foreground/50 flex drop-shadow-sm">
                <AnimatedCounter value={1000} />+
              </h3>
              <p className="text-base font-semibold text-muted-foreground uppercase tracking-widest">Satisfied Clients</p>
            </div>
            <div className="stat-card flex flex-col items-center justify-center space-y-3">
              <h3 className="text-5xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-br from-foreground to-foreground/50 flex drop-shadow-sm">
                <AnimatedCounter value={5000} />+
              </h3>
              <p className="text-base font-semibold text-muted-foreground uppercase tracking-widest">Installations</p>
            </div>
            <div className="stat-card flex flex-col items-center justify-center space-y-3">
              <h3 className="text-5xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-br from-foreground to-foreground/50 flex drop-shadow-sm">
                <AnimatedCounter value={24} />/7
              </h3>
              <p className="text-base font-semibold text-muted-foreground uppercase tracking-widest">Support</p>
            </div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="w-full py-32">
        <div className="container px-4">
          <div className="flex flex-col items-center text-center mb-16">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-bold tracking-tight mb-6"
            >
              Our Tally Products
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-muted-foreground max-w-[800px] text-xl"
            >
              Explore our range of Tally Prime solutions designed to scale with your business needs.
            </motion.p>
          </div>
          
          <div className="product-card">
            <BentoGrid className="max-w-6xl mx-auto">
              {products.map((item, i) => (
                <BentoGridItem
                  key={i}
                  title={item.title}
                  description={item.description}
                  header={item.header}
                  icon={item.icon}
                  className={cn(i === 0 || i === 3 ? "md:col-span-1" : "", "hover:border-primary/50 transition-colors")}
                />
              ))}
            </BentoGrid>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" ref={servicesRef} className="w-full py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent -z-10"></div>
        <div className="container px-4">
          <div className="flex flex-col items-center text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6 text-foreground">
              Our <span className="text-primary">Expertise</span>
            </h2>
            <p className="text-muted-foreground max-w-[800px] text-xl">
              From implementation to custom TDL modules, we ensure your business runs at peak efficiency.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-border/50 max-w-6xl mx-auto overflow-hidden rounded-[2rem] border border-border/50 shadow-sm">
            {[
              { Icon: Settings, title: "Implementation & Setup", desc: "Complete Tally setup, from installation to configuration." },
              { Icon: ShieldCheck, title: "Customization (TDL)", desc: "Tailor Tally to suit your unique business needs with custom modules." },
              { Icon: Cloud, title: "Data Synchronization", desc: "Manage and consolidate business data from multiple locations." },
              { Icon: Headset, title: "Onsite & Remote Support", desc: "Professional services designed to keep your application running smoothly." },
              { Icon: BookOpen, title: "Corporate Training", desc: "Comprehensive training sessions on the features of Tally Prime." },
              { Icon: Server, title: "Cloud Hosting", desc: "Secure Tally data hosting and server migration on cloud platforms." },
              { Icon: Briefcase, title: "Annual Maintenance (AMC)", desc: "Priority support and regular updates to ensure continuous business operations." },
              { Icon: BarChart, title: "Business Analytics", desc: "Customized reporting and dashboards to help you make data-driven decisions." },
              { Icon: Plug, title: "Integration Services", desc: "Seamless integration with third-party apps, APIs, and WhatsApp Business." },
            ].map(({ Icon, title, desc }, index) => (
              <div 
                key={index} 
                className="service-item relative flex flex-col p-8 sm:p-10 bg-background hover:bg-muted/30 transition-colors duration-500 group"
              >
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-full border border-primary/20 bg-primary/5 text-primary group-hover:scale-110 group-hover:bg-primary group-hover:text-primary-foreground group-hover:shadow-lg group-hover:shadow-primary/25 transition-all duration-500">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mb-3 text-xl font-semibold text-foreground tracking-tight">{title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{desc}</p>
                
                <div className="absolute top-8 right-8 opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500">
                  <ArrowRight className="h-5 w-5 text-primary/40" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Marquee Testimonials */}
      <section className="w-full py-32 overflow-hidden">
        <div className="container px-4 text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold tracking-tight mb-6"
          >
            Loved by Businesses
          </motion.h2>
          <p className="text-muted-foreground max-w-[800px] mx-auto text-xl">
            See what our clients have to say about our Tally services and support.
          </p>
        </div>
        <div className="relative flex h-[350px] w-full flex-col items-center justify-center overflow-hidden">
          <Marquee pauseOnHover className="[--duration:25s] py-4">
            {reviews.map((review) => (
              <ReviewCard key={review.username} {...review} />
            ))}
          </Marquee>
          <Marquee reverse pauseOnHover className="[--duration:25s] py-4">
            {reviews.map((review) => (
              <ReviewCard key={review.username} {...review} />
            ))}
          </Marquee>
          <div className="pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-background to-transparent z-10"></div>
          <div className="pointer-events-none absolute inset-y-0 right-0 w-1/4 bg-gradient-to-l from-background to-transparent z-10"></div>
        </div>
      </section>

      {/* About Us Section */}
      <section id="about" className="w-full py-24 bg-background relative overflow-hidden border-t">
        <div className="container px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <div>
                <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground mb-4">
                  About <span className="text-primary">Tally Partner</span>
                </h2>
                <div className="h-1.5 w-20 bg-primary rounded-full"></div>
              </div>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Established as a Five-Star Certified Tally Partner, we have been at the forefront of delivering cutting-edge accounting, inventory, and statutory automation solutions for over two decades.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Our mission is to empower businesses—from growing startups to large enterprises—with robust Tally Prime implementations, bespoke customizations, and reliable cloud solutions. We combine technical expertise with deep industry knowledge to optimize your operations.
              </p>
              <div className="flex gap-4 pt-2">
                <Button className="rounded-full shadow-md hover:shadow-lg transition-all">Get in Touch</Button>
                <Button variant="outline" className="rounded-full">Read Our Story</Button>
              </div>
            </div>
            
            <div className="relative">
              <div className="aspect-square md:aspect-[4/3] lg:aspect-square rounded-[2.5rem] bg-gradient-to-br from-primary/5 to-blue-500/5 border border-primary/10 relative p-8 shadow-2xl shadow-primary/5">
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:24px_24px] rounded-[2.5rem]"></div>
                
                <div className="w-full h-full rounded-[1.5rem] bg-background border shadow-sm relative overflow-hidden flex flex-col items-center justify-center text-center p-8">
                  <div className="absolute top-0 right-0 -mt-8 -mr-8 w-32 h-32 bg-primary/20 blur-3xl rounded-full"></div>
                  <div className="absolute bottom-0 left-0 -mb-8 -ml-8 w-32 h-32 bg-blue-500/20 blur-3xl rounded-full"></div>
                  
                  <Award className="w-20 h-20 text-primary mb-6 relative z-10" />
                  <h3 className="text-3xl font-extrabold relative z-10 mb-2">Five-Star Partner</h3>
                  <p className="text-muted-foreground relative z-10">Recognized for delivering excellence and trusted by thousands of businesses globally.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

// Add a simple utility function locally for cn since it might not be imported 
function cn(...classes: (string | undefined | null | false)[]) {
  return classes.filter(Boolean).join(" ");
}
