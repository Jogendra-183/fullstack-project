import { motion, useScroll, useTransform } from "motion/react";
import {
  Sparkles,
  ArrowUpRight,
  ArrowRight,
  Globe,
  BookOpen,
  Sprout,
  Tractor,
  Star,
} from "lucide-react";
import Badge from "@/app/components/shared/Badge";
import Button from "@/app/components/shared/Button";
import { COLLECTIVES } from "@/data/products";
import { MARKET_PRICES } from "@/data/chartData";
import type { ViewType } from "@/types";

interface LandingPageProps {
  setView: (view: ViewType) => void;
  triggerSuccess: (title: string, message: string) => void;
}

const LandingPage = ({ setView, triggerSuccess: _triggerSuccess }: LandingPageProps) => {
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.2], [1, 0.95]);

  return (
    <div className="space-y-40 pb-40">
      <div className="fixed top-[88px] inset-x-0 bg-gradient-to-r from-[#2D5A27] via-emerald-700 to-[#2D5A27] text-white overflow-hidden whitespace-nowrap py-3 border-y border-white/10 z-40 shadow-xl">
        <motion.div
          animate={{ x: [0, -1000] }}
          transition={{
            repeat: Infinity,
            duration: 20,
            ease: "linear",
          }}
          className="inline-flex gap-20"
        >
          {[...MARKET_PRICES, ...MARKET_PRICES].map((m, i) => (
            <div
              key={i}
              className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.15em]"
            >
              <span className="opacity-80">{m.crop}:</span>
              <span className="font-black">{m.price}</span>
              <span
                className={`${m.trend === "up" ? "text-emerald-300" : "text-rose-300"} flex items-center gap-1`}
              >
                {m.trend === "up" ? "↗" : "↘"} {m.change}
              </span>
            </div>
          ))}
        </motion.div>
      </div>

      <motion.section
        style={{ opacity, scale }}
        className="relative pt-48 pb-20 px-8 container mx-auto text-center"
      >
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[800px] bg-gradient-to-b from-emerald-100/40 via-emerald-50/20 dark:from-emerald-950/20 dark:via-emerald-900/10 to-transparent -z-10 blur-[150px] rounded-full" />

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <Badge variant="premium" pulse>
            The Future of Value-Added Agriculture
          </Badge>

          <h1 className="text-8xl md:text-[11rem] font-serif font-bold bg-gradient-to-br from-stone-900 via-stone-800 to-stone-700 dark:from-white dark:via-stone-100 dark:to-stone-300 bg-clip-text text-transparent mt-12 leading-[0.85] tracking-tight">
            Legacy <br />
            <span className="italic bg-gradient-to-r from-[#2D5A27] via-emerald-600 to-green-500 bg-clip-text">
              Through Tech.
            </span>
          </h1>

          <p className="text-2xl text-stone-500 dark:text-stone-400 max-w-3xl mx-auto mt-12 leading-relaxed font-medium">
            Empowering rural farmers to process, brand, and export artisanal
            products globally with cutting-edge technology.
          </p>

          <div className="flex flex-wrap justify-center gap-6 mt-16">
            <Button
              variant="gradient"
              className="px-16 py-7 text-lg rounded-[2.5rem] shadow-2xl"
              onClick={() => setView("signup")}
            >
              Build Your Empire <Sparkles size={24} />
            </Button>
            <Button
              variant="secondary"
              className="px-16 py-7 text-lg rounded-[2.5rem]"
              onClick={() => setView("login")}
            >
              Explore Marketplace
            </Button>
          </div>

          <div className="flex items-center justify-center gap-12 mt-16">
            {[
              { value: "2,500+", label: "Farmers" },
              { value: "₹84.2Cr", label: "GMV" },
              { value: "156", label: "Collectives" },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + i * 0.1 }}
                className="text-center"
              >
                <p className="text-4xl font-serif font-bold bg-gradient-to-r from-[#2D5A27] to-emerald-600 bg-clip-text text-transparent">
                  {stat.value}
                </p>
                <p className="text-sm text-stone-500 uppercase tracking-widest font-black mt-2">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </motion.section>

      <section className="container mx-auto px-8">
        <div className="text-center mb-20">
          <Badge variant="success" pulse>
            Agricultural Innovation
          </Badge>
          <h2 className="text-6xl font-serif font-bold bg-gradient-to-br from-stone-900 to-stone-700 dark:from-white dark:to-stone-300 bg-clip-text text-transparent mt-6">
            Empowering Rural Futures
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            {
              icon: <Sprout size={28} />,
              title: "Value Addition",
              desc: "Transform raw crops into premium products with higher margins and global appeal.",
            },
            {
              icon: <BookOpen size={28} />,
              title: "Technical Support",
              desc: "Expert guidance on FSSAI compliance, certifications, and quality standards.",
            },
            {
              icon: <Tractor size={28} />,
              title: "Machinery Leasing",
              desc: "Access modern processing equipment through collective ownership models.",
            },
            {
              icon: <Globe size={28} />,
              title: "Market Access",
              desc: "Direct connections to international buyers and premium domestic markets.",
            },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -12, scale: 1.03 }}
              className="p-8 bg-gradient-to-br from-white via-stone-50/50 to-white dark:from-stone-900 dark:via-stone-900/50 dark:to-stone-950/50 rounded-[2.5rem] border border-stone-200/50 dark:border-stone-800/50 shadow-lg group hover:shadow-2xl transition-all duration-500 backdrop-blur-sm relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[#2D5A27]/5 to-emerald-500/5 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700" />

              <div className="relative w-16 h-16 bg-gradient-to-br from-emerald-50 to-emerald-100/50 dark:from-emerald-950/20 dark:to-emerald-900/10 text-[#2D5A27] rounded-2xl flex items-center justify-center mb-6 group-hover:bg-gradient-to-br group-hover:from-[#2D5A27] group-hover:to-emerald-700 group-hover:text-white transition-all duration-500 shadow-lg border border-emerald-200/50 dark:border-emerald-800/30 group-hover:scale-110 group-hover:rotate-6">
                {item.icon}
              </div>

              <h3 className="relative text-xl font-serif font-bold dark:text-white mb-3 group-hover:text-[#2D5A27] dark:group-hover:text-emerald-400 transition-colors">
                {item.title}
              </h3>
              <p className="relative text-sm text-stone-500 dark:text-stone-400 leading-relaxed">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="container mx-auto px-8">
        <div className="flex justify-between items-end mb-16">
          <div>
            <Badge variant="info" pulse>
              Verified Entrepreneurs
            </Badge>
            <h2 className="text-6xl font-serif font-bold bg-gradient-to-br from-stone-900 to-stone-700 dark:from-white dark:to-stone-300 bg-clip-text text-transparent mt-6">
              Featured Collectives
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {COLLECTIVES.map((c, idx) => (
            <motion.div
              key={c.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ y: -16, scale: 1.03 }}
              className="bg-gradient-to-br from-white to-stone-50/50 dark:from-stone-900 dark:to-stone-950/50 rounded-[3.5rem] overflow-hidden border border-stone-200/50 dark:border-stone-800/50 shadow-xl group hover:shadow-2xl transition-all duration-700 backdrop-blur-sm cursor-pointer"
            >
              <div className="h-72 relative overflow-hidden">
                <img
                  src={c.image}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  alt=""
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-900/95 via-stone-900/50 to-transparent" />
                <div className="absolute bottom-6 left-8 right-8">
                  <p className="text-3xl font-serif font-bold text-white leading-none mb-3">
                    {c.name}
                  </p>
                  <div className="flex items-center gap-2 mb-3">
                    <Badge variant="success">Verified</Badge>
                    <div className="flex items-center gap-1 text-white">
                      <Star
                        size={14}
                        className="fill-amber-400 text-amber-400"
                      />
                      <span className="text-sm font-bold">
                        {c.rating}
                      </span>
                    </div>
                  </div>
                  <p className="text-sm text-stone-300">
                    {c.members} members • {c.specialty}
                  </p>
                </div>
              </div>

              <div className="p-10 flex justify-between items-center bg-white/50 dark:bg-stone-900/50 backdrop-blur-sm">
                <div>
                  <p className="text-[10px] font-black text-stone-400 uppercase tracking-[0.2em]">
                    Products
                  </p>
                  <p className="text-2xl font-bold dark:text-white">
                    {c.items}
                  </p>
                </div>
                <Button
                  onClick={() => setView("login")}
                  className="group-hover:scale-110 transition-transform"
                >
                  Visit <ArrowRight size={18} />
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="container mx-auto px-8">
        <div className="bg-gradient-to-br from-[#2D5A27] via-emerald-700 to-[#1e3d19] rounded-[4rem] p-16 md:p-24 text-center text-white relative overflow-hidden shadow-2xl">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS1vcGFjaXR5PSIwLjA1IiBzdHJva2Utd2lkdGg9IjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-30" />

          <div className="relative z-10">
            <Badge variant="premium">Limited Time Offer</Badge>
            <h2 className="text-5xl md:text-6xl font-serif font-bold mt-8 mb-6">
              Ready to Transform Your Farm?
            </h2>
            <p className="text-xl text-emerald-100 max-w-2xl mx-auto mb-12">
              Join thousands of farmers building sustainable, profitable
              businesses with our platform.
            </p>

            <div className="flex flex-wrap justify-center gap-6">
              <Button
                variant="white"
                className="px-16 py-7 text-lg rounded-[2.5rem]"
                onClick={() => setView("signup")}
              >
                Start Free Trial <ArrowUpRight size={24} />
              </Button>
              <Button
                variant="ghost"
                className="px-16 py-7 text-lg rounded-[2.5rem] text-white hover:bg-white/10"
                onClick={() => setView("login")}
              >
                Learn More
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
