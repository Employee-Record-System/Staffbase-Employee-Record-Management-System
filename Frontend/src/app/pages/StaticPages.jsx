import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft, ArrowRight, Check, Star, Shield, Lock, Server, Users, Globe,
  Briefcase, Heart, BookOpen, FileText, Code, MessageCircle, Mail, MapPin,
  Phone, Search, HelpCircle, Terminal, Cpu, Zap, Layout, CreditCard, PieChart,
  ChevronDown, ChevronRight, Menu, X, Github, Twitter, Linkedin, Facebook
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Textarea } from "../components/ui/textarea";
import { Badge } from "../components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "../components/ui/accordion";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { createOrder, verifyPayment } from "../../api/payment";


const PageWrapper = ({ children, className = "" }) => (
  <div className={`min-h-screen bg-slate-50 dark:bg-slate-950 ${className}`}>
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {children}
    </div>
  </div>
);

const BackNav = () => (
  <div className="mb-8">
    <Link to="/" className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors dark:text-slate-400 dark:hover:text-blue-400">
      <ArrowLeft className="w-4 h-4" />
      Back to Home
    </Link>
  </div>
);

const HeroSection = ({ title, subtitle, badge, action }) => (
  <div className="text-center max-w-3xl mx-auto mb-16 space-y-6">
    {badge && <Badge variant="secondary" className="mb-4">{badge}</Badge>}
    <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white">
      {title}
    </h1>
    <p className="text-lg md:text-xl text-slate-600 dark:text-slate-400 leading-relaxed">
      {subtitle}
    </p>
    {action && <div className="pt-4">{action}</div>}
  </div>
);

const SectionHeader = ({ title, subtitle }) => (
  <div className="mb-12 text-center">
    <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">{title}</h2>
    <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">{subtitle}</p>
  </div>
);


export function Features() {
  const features = [
    {
      icon: Users,
      title: "Employee Profiles",
      desc: "Centralized database for all employee information, available 24/7 securely.",
      color: "bg-blue-100 text-blue-600"
    },
    {
      icon: FileText,
      title: "Document Management",
      desc: "Digital filing cabinet for contracts, tax forms, and performance reviews.",
      color: "bg-green-100 text-green-600"
    },
    {
      icon: Shield,
      title: "Role-Based Access",
      desc: "Granular permission controls to ensure data privacy and security compliance.",
      color: "bg-purple-100 text-purple-600"
    },
    {
      icon: PieChart,
      title: "Analytics & Reports",
      desc: "Visual insights into headcount, turnover, and diversity metrics.",
      color: "bg-orange-100 text-orange-600"
    },
    {
      icon: Zap,
      title: "Automated Workflows",
      desc: "Streamline onboarding, offboarding, and leave requests automatically.",
      color: "bg-yellow-100 text-yellow-600"
    },
    {
      icon: Globe,
      title: "Remote Ready",
      desc: "Built for distributed teams with time zone support and collaboration tools.",
      color: "bg-cyan-100 text-cyan-600"
    }
  ];

  return (
    <PageWrapper>
      <BackNav />
      <HeroSection
        title="Powerful HR Tools for Modern Teams"
        subtitle="Everything you need to manage your workforce, from hire to retire, in one intuitive platform."
        badge="Features"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
        {features.map((f, i) => (
          <div key={i} className="group p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${f.color}`}>
              <f.icon className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">{f.title}</h3>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed">{f.desc}</p>
          </div>
        ))}
      </div>

      <div className="bg-slate-900 rounded-3xl p-8 md:p-16 text-center text-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-blue-600/20 to-purple-600/20 z-0"></div>
        <div className="relative z-10 max-w-2xl mx-auto space-y-6">
          <h2 className="text-3xl font-bold">Ready to streamline your HR?</h2>
          <p className="text-slate-300 text-lg">Join 10,000+ companies using StaffBase to build better workplaces.</p>
          <div className="flex justify-center gap-4">
            <Link to="/register">
              <Button size="lg" className="bg-white text-slate-900 hover:bg-slate-100">Get Started Free</Button>
            </Link>
            <Link to="/contact">
              <Button size="lg" variant="outline" className="border-slate-600 text-white hover:bg-slate-800">Book Demo</Button>
            </Link>
          </div>
        </div>
      </div>
    </PageWrapper>
  );
}

export const Pricing = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [annual, setAnnual] = useState(true);

  const plans = [
    {
      name: "Starter",
      price: "0",
      desc: "Perfect for small teams",
      features: ["Up to 10 employees", "Basic profiles", "Document storage (1GB)", "Community support"],
      button: "Start for Free",
      popular: false
    },
    {
      name: "Growth",
      price: annual ? "49" : "59",
      desc: "For scaling companies",
      features: ["Up to 100 employees", "Advanced analytics", "Role customization", "Email support", "API Access"],
      button: "Start Free Trial",
      popular: true,
      badge: "Most Popular"
    },
    {
      name: "Enterprise",
      price: "Custom",
      desc: "For large organizations",
      features: ["Unlimited employees", "SSO & SAML", "Audit logs", "Dedicated success manager", "SLA guarantees"],
      button: "Contact Sales",
      popular: false
    }
  ];

  return (
    <PageWrapper>
      <BackNav />
      <HeroSection
        title="Simple, Transparent Pricing"
        subtitle="Choose the plan that fits your team size and needs. No hidden fees."
        badge="Pricing"
      />

      <div className="flex justify-center items-center gap-4 mb-16">
        <span className={`text-sm font-medium ${!annual ? 'text-slate-900 dark:text-white' : 'text-slate-500'}`}>Monthly</span>
        <button
          onClick={() => setAnnual(!annual)}
          className={`relative w-14 h-7 rounded-full transition-colors ${annual ? 'bg-blue-600' : 'bg-slate-200 dark:bg-slate-700'}`}
        >
          <div className={`absolute top-1 w-5 h-5 rounded-full bg-white shadow-sm transition-transform ${annual ? 'left-8' : 'left-1'}`}></div>
        </button>
        <span className={`text-sm font-medium ${annual ? 'text-slate-900 dark:text-white' : 'text-slate-500'}`}>
          Yearly <span className="text-green-600 font-bold ml-1 text-xs bg-green-100 px-2 py-0.5 rounded-full">-20%</span>
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-20">
        {plans.map((plan) => {
          const handlePayment = async () => {
            if (!user) {
              navigate("/register");
              return;
            }
            if (plan.price === "0") {
              toast.success("You are now on the Starter plan!");
              return;
            }
            if (plan.price === "Custom") {
              return;
            }

            try {
              toast.loading("Initiating payment...");
              const orderData = await createOrder(plan.price, plan.name);

              if (orderData.success) {
                const { orderId, amount, currency, keyId } = orderData.data;

                if (!window.Razorpay) {
                  toast.error("Razorpay SDK not loaded. Please refresh the page.");
                  toast.dismiss();
                  return;
                }

                const options = {
                  key: keyId,
                  amount: amount,
                  currency: currency,
                  name: "StaffBase",
                  description: `${plan.name} Subscription`,
                  order_id: orderId,
                  handler: async (response) => {
                    try {
                      toast.loading("Verifying payment...");
                      const verification = await verifyPayment(response);
                      if (verification.success) {
                        toast.success("Payment successful! Welcome to " + plan.name);
                      } else {
                        toast.error("Payment verification failed: " + (verification.message || "Unknown error"));
                      }
                    } catch (err) {
                      toast.error("Error verifying payment: " + err.message);
                    }
                  },
                  prefill: {
                    name: "User Name",
                    email: "user@example.com",
                  },
                  theme: {
                    color: "#2563eb",
                  },
                };

                const rzp = new window.Razorpay(options);
                rzp.open();
                toast.dismiss();
              } else {
                toast.dismiss();
                toast.error("Order creation failed: " + (orderData.message || "Unknown error"));
              }
            } catch (err) {
              toast.dismiss();
              const errorMessage = err.response?.data?.message || err.message || "Unknown error";
              toast.error(`Failed to initiate payment: ${errorMessage}`);
              console.error("Razorpay initiation error:", err);
            }
          };

          return (
            <div key={plan.name} className={`relative flex flex-col p-8 rounded-2xl bg-white dark:bg-slate-900 border ${plan.popular ? 'border-blue-500 shadow-xl scale-105 z-10' : 'border-slate-200 dark:border-slate-800'}`}>
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-4 py-1 rounded-full text-sm font-bold shadow-lg">
                  {plan.badge}
                </div>
              )}
              <div className="mb-8">
                <h3 className="text-lg font-medium text-slate-500 mb-2">{plan.name}</h3>
                <div className="flex items-baseline gap-1">
                  {plan.price !== "Custom" && <span className="text-4xl font-bold">$</span>}
                  <span className="text-5xl font-extrabold text-slate-900 dark:text-white">{plan.price}</span>
                  {plan.price !== "Custom" && <span className="text-slate-500">/mo</span>}
                </div>
                <p className="text-slate-500 mt-2">{plan.desc}</p>
              </div>
              <ul className="space-y-4 mb-8 flex-1">
                {plan.features.map((feat) => (
                  <li key={feat} className="flex items-center gap-3 text-sm text-slate-700 dark:text-slate-300">
                    <div className="w-5 h-5 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center flex-shrink-0">
                      <Check className="w-3 h-3" />
                    </div>
                    {feat}
                  </li>
                ))}
              </ul>
              {plan.price === "Custom" ? (
                <Link to="/contact" className="w-full">
                  <Button className="w-full bg-slate-100 text-slate-900 hover:bg-slate-200 dark:bg-slate-800 dark:text-white dark:hover:bg-slate-700">
                    {plan.button}
                  </Button>
                </Link>
              ) : (
                <Button
                  onClick={handlePayment}
                  className={`w-full ${plan.popular ? 'bg-blue-600 hover:bg-blue-700 text-white' : 'bg-slate-100 text-slate-900 hover:bg-slate-200 dark:bg-slate-800 dark:text-white dark:hover:bg-slate-700'}`}
                >
                  {plan.button}
                </Button>
              )}
            </div>
          );
        })}
      </div>
    </PageWrapper>
  );
}

export function SecurityPage() {
  return (
    <PageWrapper>
      <BackNav />
      <HeroSection
        title="Security at Our Core"
        subtitle="We treat your data with the highest level of security and compliance standards."
        badge="Security"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
        {[
          { title: "SOC2 Type II", subtitle: "Compliant" },
          { title: "GDPR", subtitle: "Ready" },
          { title: "ISO 27001", subtitle: "Certified" },
          { title: "HIPAA", subtitle: "Compatible" },
        ].map((badge) => (
          <div key={badge.title} className="p-6 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-center">
            <Shield className="w-10 h-10 mx-auto text-blue-600 mb-3" />
            <h3 className="font-bold text-xl">{badge.title}</h3>
            <p className="text-slate-500 text-sm">{badge.subtitle}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto items-center">
        <div className="space-y-8">
          <div className="flex gap-4">
            <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center flex-shrink-0">
              <Lock className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-xl font-bold mb-2">Bank-Level Encryption</h3>
              <p className="text-slate-600 dark:text-slate-400">All data is encrypted in transit using TLS 1.2+ and at rest using AES-256. Your information is safe from unauthorized access.</p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="w-12 h-12 rounded-xl bg-indigo-100 text-indigo-600 flex items-center justify-center flex-shrink-0">
              <Server className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-xl font-bold mb-2">Secure Infrastructure</h3>
              <p className="text-slate-600 dark:text-slate-400">Hosted on AWS with multi-zone availability, automated backups, and 24/7 intrusion detection systems.</p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="w-12 h-12 rounded-xl bg-rose-100 text-rose-600 flex items-center justify-center flex-shrink-0">
              <Shield className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-xl font-bold mb-2">Identity Management</h3>
              <p className="text-slate-600 dark:text-slate-400">Support for SSO (Okta, Google, Azure AD), Multi-Factor Authentication (MFA), and strict role-based access control.</p>
            </div>
          </div>
        </div>
        <div className="bg-slate-100 dark:bg-slate-800 rounded-3xl p-8 border border-slate-200 dark:border-slate-700">
          {}
          <div className="space-y-4">
            <div className="h-4 w-3/4 bg-slate-300 dark:bg-slate-600 rounded animate-pulse"></div>
            <div className="h-4 w-full bg-slate-300 dark:bg-slate-600 rounded animate-pulse delay-75"></div>
            <div className="h-4 w-5/6 bg-slate-300 dark:bg-slate-600 rounded animate-pulse delay-150"></div>
            <div className="mt-8 p-4 bg-white dark:bg-slate-900 rounded-xl shadow-lg border border-green-500/20">
              <div className="flex items-center gap-3 text-green-600 mb-2">
                <Check className="w-5 h-5" />
                <span className="font-bold">System Secure</span>
              </div>
              <p className="text-sm text-slate-500">Last audit: Today at 09:42 AM</p>
            </div>
          </div>
        </div>
      </div>
    </PageWrapper>
  );
}

export function Roadmap() {
  const roadmap = [
    { q: "Q1 2026", title: "Advanced Analytics", items: ["Custom report builder", "Predictive attrition models", "Department benchmarks"], status: "In Progress" },
    { q: "Q2 2026", title: "Global Payroll & Tax", items: ["Multi-currency support", "Auto-tax calculation", "Contractor payments"], status: "Planned" },
    { q: "Q3 2026", title: "AI Assistant", items: ["Smart scheduling", "Policy Q&A bot", "Resume screening"], status: "Planned" },
    { q: "Q4 2026", title: "Mobile App 2.0", items: ["Native iOS/Android apps", "Offline mode", "Biometric login"], status: "Future" },
  ];

  return (
    <PageWrapper>
      <BackNav />
      <HeroSection
        title="Product Roadmap"
        subtitle="See what we're building to make your work life even easier."
        badge="Future"
      />

      <div className="max-w-3xl mx-auto relative">
        <div className="absolute left-[19px] top-0 bottom-0 w-0.5 bg-slate-200 dark:bg-slate-800"></div>

        {roadmap.map((item, index) => (
          <div key={index} className="relative pl-12 pb-12 last:pb-0">
            <div className={`absolute left-0 top-0 w-10 h-10 rounded-full border-4 border-slate-50 dark:border-slate-950 flex items-center justify-center ${index === 0 ? 'bg-blue-600 text-white' : 'bg-slate-200 dark:bg-slate-700 text-slate-500'}`}>
              {index === 0 ? <Zap className="w-5 h-5" /> : <div className="w-3 h-3 bg-current rounded-full"></div>}
            </div>
            <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <span className="text-sm font-bold text-blue-600 mb-1 block">{item.q}</span>
                  <h3 className="text-xl font-bold">{item.title}</h3>
                </div>
                <Badge variant={index === 0 ? "default" : "outline"} className={index === 0 ? "bg-blue-100 text-blue-800 hover:bg-blue-100 border-none" : ""}>
                  {item.status}
                </Badge>
              </div>
              <ul className="space-y-2">
                {item.items.map((sub, i) => (
                  <li key={i} className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
                    <div className="w-1.5 h-1.5 rounded-full bg-slate-400"></div>
                    {sub}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </PageWrapper>
  );
}

export function About() {
  return (
    <PageWrapper>
      <BackNav />
      <HeroSection
        title="We're Empowering HR Teams"
        subtitle="Our mission is to replace clunky spreadsheets with delightful software that puts people first."
        badge="About Us"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto mb-20 items-center">
        <div>
          <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Team collaborating" className="rounded-3xl shadow-2xl" />
        </div>
        <div className="space-y-6">
          <h2 className="text-3xl font-bold">Built for people, by people</h2>
          <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
            Founded in 2024, StaffBase started with a simple idea: HR software shouldn't feel like a utility bill. It should be as intuitive and enjoyable as the consumer apps we use every day.
          </p>
          <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
            Today, we help thousands of companies across the globe manage their most valuable asset – their people – with care, precision, and ease.
          </p>

          <div className="grid grid-cols-2 gap-6 pt-4">
            <div className="p-4 bg-white dark:bg-slate-900 rounded-xl border">
              <p className="text-3xl font-bold text-blue-600">10k+</p>
              <p className="text-sm text-slate-500">Active Users</p>
            </div>
            <div className="p-4 bg-white dark:bg-slate-900 rounded-xl border">
              <p className="text-3xl font-bold text-blue-600">99.9%</p>
              <p className="text-sm text-slate-500">Uptime</p>
            </div>
          </div>
        </div>
      </div>
    </PageWrapper>
  );
}

export function Careers() {
  const jobs = [
    { title: "Senior Frontend Engineer", dept: "Engineering", loc: "Remote", type: "Full-time" },
    { title: "Product Designer", dept: "Design", loc: "New York, NY", type: "Full-time" },
    { title: "Customer Success Manager", dept: "Sales", loc: "London, UK", type: "Full-time" },
    { title: "Backend Developer (Go)", dept: "Engineering", loc: "Remote", type: "Contract" },
  ];

  return (
    <PageWrapper>
      <BackNav />
      <HeroSection
        title="Join Our Mission"
        subtitle="Help us build the future of work. We're looking for curious, kind, and driven people."
        badge="Careers"
      />

      <div className="mb-20">
        <SectionHeader title="Why work here?" subtitle="Perks that actually matter to your life and career." />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { t: "Remote First", d: "Work from anywhere in the world." },
            { t: "Full Healthcare", d: "100% coverage for you and dependents." },
            { t: "Unlimited PTO", d: "Take time when you need it." },
          ].map((p, i) => (
            <div key={i} className="p-6 bg-white dark:bg-slate-900 rounded-2xl border text-center">
              <h3 className="font-bold text-lg mb-2">{p.t}</h3>
              <p className="text-slate-600 dark:text-slate-400">{p.d}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="max-w-4xl mx-auto">
        <h2 className="text-2xl font-bold mb-6">Open Positions</h2>
        <div className="space-y-4">
          {jobs.map((job) => (
            <div key={job.title} className="group flex flex-col md:flex-row md:items-center justify-between p-6 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-blue-400 transition-colors cursor-pointer">
              <div>
                <h3 className="font-bold text-lg group-hover:text-blue-600 transition-colors">{job.title}</h3>
                <div className="flex gap-4 mt-2 text-sm text-slate-500">
                  <span>{job.dept}</span>
                  <span>•</span>
                  <span>{job.loc}</span>
                </div>
              </div>
              <div className="mt-4 md:mt-0">
                <Badge variant="outline">{job.type}</Badge>
              </div>
            </div>
          ))}
        </div>
      </div>
    </PageWrapper>
  );
}

export function Blog() {
  const posts = [
    { title: "The Future of Remote Work: Trends to Watch", category: "Trends", date: "Jan 12, 2026", img: "https://images.unsplash.com/photo-1593642632823-8f78536709c9?auto=format&fit=crop&w=400&q=80" },
    { title: "How to Conduct Effective Performance Reviews", category: "Management", date: "Jan 08, 2026", img: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=400&q=80" },
    { title: "StaffBase raises $20M Series A", category: "Company", date: "Dec 15, 2025", img: "https://images.unsplash.com/photo-1553729459-efe14ef6055d?auto=format&fit=crop&w=400&q=80" },
  ];

  return (
    <PageWrapper>
      <BackNav />
      <HeroSection
        title="The StaffBase Blog"
        subtitle="Insights, updates, and guides on building better organizations."
        badge="Blog"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {posts.map((post, i) => (
          <div key={i} className="group flex flex-col bg-white dark:bg-slate-900 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 hover:shadow-lg transition-all">
            <div className="h-48 overflow-hidden">
              <img src={post.img} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            </div>
            <div className="p-6 flex-1 flex flex-col">
              <div className="flex justify-between items-center mb-4">
                <span className="text-xs font-bold text-blue-600 uppercase tracking-wider">{post.category}</span>
                <span className="text-xs text-slate-500">{post.date}</span>
              </div>
              <h3 className="text-xl font-bold mb-3 group-hover:text-blue-600 transition-colors">{post.title}</h3>
              <Button variant="link" className="mt-auto px-0 justify-start w-fit">Read more <ArrowRight className="w-4 h-4 ml-2" /></Button>
            </div>
          </div>
        ))}
      </div>
    </PageWrapper>
  );
}

export function Contact() {
  return (
    <PageWrapper>
      <BackNav />
      <HeroSection
        title="Get in touch"
        subtitle="We'd love to hear from you. Our team is always here to chat."
        badge="Contact"
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto items-start">
        <Card className="p-2 border-0 shadow-xl bg-gradient-to-br from-blue-500 to-indigo-600 text-white">
          <CardContent className="p-8 space-y-8">
            <div>
              <h3 className="text-2xl font-bold mb-2">Contact Information</h3>
              <p className="text-blue-100">Fill out the form or reach us directly.</p>
            </div>

            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <Phone className="w-6 h-6 text-blue-200" />
                <p className="text-lg">+1 (555) 123-4567</p>
              </div>
              <div className="flex items-center gap-4">
                <Mail className="w-6 h-6 text-blue-200" />
                <p className="text-lg">support@staffbase.com</p>
              </div>
              <div className="flex items-center gap-4">
                <MapPin className="w-6 h-6 text-blue-200" />
                <p className="text-lg">123 Innovation Dr, Tech City, TC 90210</p>
              </div>
            </div>

            <div className="pt-8 flex gap-4">
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 cursor-pointer transition-colors">
                <Twitter className="w-5 h-5" />
              </div>
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 cursor-pointer transition-colors">
                <Linkedin className="w-5 h-5" />
              </div>
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 cursor-pointer transition-colors">
                <Github className="w-5 h-5" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-slate-200 dark:border-slate-800">
          <CardHeader>
            <CardTitle>Send us a message</CardTitle>
            <CardDescription>We'll get back to you within 24 hours.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">First name</label>
                <Input placeholder="John" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Last name</label>
                <Input placeholder="Doe" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Email</label>
              <Input type="email" placeholder="john@company.com" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Message</label>
              <Textarea placeholder="How can we help?" className="min-h-[120px]" />
            </div>
            <Button
              className="w-full bg-blue-600 hover:bg-blue-700 text-white"
              onClick={() => toast.success("Message sent successfully!")}
            >
              Send Message
            </Button>
          </CardContent>
        </Card>
      </div>
    </PageWrapper>
  );
}

export function HelpCenter() {
  const categories = [
    { icon: Users, title: "Account & Profile", count: "12 articles" },
    { icon: CreditCard, title: "Billing & Pricing", count: "8 articles" },
    { icon: Lock, title: "Security & Privacy", count: "5 articles" },
    { icon: FileText, title: "Documents", count: "10 articles" },
    { icon: Zap, title: "Integrations", count: "15 articles" },
    { icon: Terminal, title: "API", count: "20 articles" },
  ];

  return (
    <PageWrapper>
      <BackNav />
      <div className="text-center mb-16">
        <Badge variant="secondary" className="mb-4 text-blue-600 bg-blue-100 dark:bg-blue-900/30 dark:text-blue-400">Help Center</Badge>
        <h1 className="text-4xl font-bold mb-8">How can we help you?</h1>
        <div className="max-w-2xl mx-auto relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
          <Input className="pl-12 h-12 text-lg rounded-full shadow-sm" placeholder="Search for answers..." />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto mb-16">
        {categories.map((cat) => (
          <div key={cat.title} className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-blue-400 transition-colors cursor-pointer group">
            <cat.icon className="w-8 h-8 text-blue-600 mb-4 group-hover:scale-110 transition-transform" />
            <h3 className="font-bold text-lg mb-1">{cat.title}</h3>
            <p className="text-sm text-slate-500">{cat.count}</p>
          </div>
        ))}
      </div>

      <div className="bg-slate-50 dark:bg-slate-900/50 p-8 rounded-2xl text-center">
        <h3 className="font-bold text-lg mb-2">Can't find what you're looking for?</h3>
        <p className="text-slate-500 mb-6">Our support team is just a click away.</p>
        <p className="text-slate-500 mb-6">Our support team is just a click away.</p>
        <Link to="/contact">
          <Button>Contact Support</Button>
        </Link>
      </div>
    </PageWrapper>
  );
}

export function Documentation() {
  return (
    <PageWrapper className="!py-0">
      <div className="flex min-h-screen">
        {}
        <div className="w-64 hidden lg:block border-r bg-white dark:bg-slate-900 py-8 px-6 fixed h-full overflow-y-auto">
          <Link to="/" className="flex items-center gap-2 font-bold text-xl mb-8 text-blue-600">
            <BookOpen className="w-6 h-6" />
            <span>Docs</span>
          </Link>
          <div className="space-y-8">
            <div>
              <h4 className="font-bold text-sm text-slate-900 dark:text-white uppercase tracking-wider mb-3">Getting Started</h4>
              <ul className="space-y-3 text-sm text-slate-600 dark:text-slate-400">
                <li className="text-blue-600 font-medium cursor-pointer" onClick={() => document.getElementById('intro')?.scrollIntoView({ behavior: 'smooth' })}>Introduction</li>
                <li className="hover:text-slate-900 dark:hover:text-white cursor-pointer" onClick={() => document.getElementById('quick-start')?.scrollIntoView({ behavior: 'smooth' })}>Quick Start</li>
                <li className="hover:text-slate-900 dark:hover:text-white cursor-pointer" onClick={() => document.getElementById('auth')?.scrollIntoView({ behavior: 'smooth' })}>Authentication</li>
              </ul>
            </div>
          </div>
        </div>

        {}
        <div className="flex-1 lg:ml-64 p-8 lg:p-12 max-w-4xl">
          <BackNav />
          <div className="prose dark:prose-invert max-w-none">
            <h1 id="intro">Introduction to StaffBase</h1>
            <p className="lead text-xl text-slate-600 dark:text-slate-400">StaffBase is the modern employee record system designed for speed, security, and compliance.</p>

            <hr className="my-8 border-slate-200 dark:border-slate-800" />

            <h3 id="quick-start">Quick Start</h3>
            <p>Get up and running with StaffBase in less than 5 minutes.</p>

            <div className="bg-slate-900 rounded-xl p-4 my-6 text-slate-200 font-mono text-sm shadow-lg">
              <div className="flex justify-between items-center border-b border-slate-700 pb-2 mb-4">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500"></div>
                </div>
                <span className="text-xs text-slate-500">bash</span>
              </div>
              <p>$ npm install @staffbase/sdk</p>
              <p className="text-slate-500"># Or using yarn</p>
              <p>$ yarn add @staffbase/sdk</p>
            </div>

            <h3 id="auth">Authentication</h3>
            <p>We use robust JWT-based authentication. Ensure you have your API keys ready from the dashboard.</p>
          </div>
        </div>
      </div>
    </PageWrapper>
  );
}

export function ApiReference() {
  return (
    <PageWrapper>
      <BackNav />
      <HeroSection
        title="API Reference"
        subtitle="Comprehensive guide to consuming the StaffBase API."
        badge="Developers"
      />

      <div className="space-y-12 max-w-5xl mx-auto">
        {}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Badge className="bg-green-100 text-green-700 hover:bg-green-200 border-none text-sm px-3 py-1">GET</Badge>
              <h3 className="font-mono text-lg font-bold">/v1/employees</h3>
            </div>
            <p className="text-slate-600 dark:text-slate-400">Retrieves a list of all employees in the organization. Supports pagination and filtering.</p>

            <h4 className="font-bold text-sm uppercase text-slate-500 mt-4">Query Parameters</h4>
            <div className="border border-slate-200 dark:border-slate-800 rounded-lg overflow-hidden">
              <div className="p-3 border-b flex justify-between bg-slate-50 dark:bg-slate-900">
                <code className="text-sm font-bold text-blue-600">page</code>
                <span className="text-xs text-slate-500">integer</span>
              </div>
              <div className="p-3 flex justify-between">
                <code className="text-sm font-bold text-blue-600">limit</code>
                <span className="text-xs text-slate-500">integer</span>
              </div>
            </div>
          </div>
          <div className="bg-slate-900 rounded-xl p-6 text-sm font-mono text-blue-300 overflow-x-auto shadow-xl">
            {`{
  "data": [
    {
      "id": "emp_123",
      "name": "Jane Doe",
      "email": "jane@example.com",
      "role": "engineer"
    },
    ...
  ],
  "meta": {
    "total": 45,
    "page": 1
  }
}`}
          </div>
        </div>

        <hr className="border-slate-200 dark:border-slate-800" />

        {}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-200 border-none text-sm px-3 py-1">POST</Badge>
              <h3 className="font-mono text-lg font-bold">/v1/employees</h3>
            </div>
            <p className="text-slate-600 dark:text-slate-400">Creates a new employee record. Requires admin privileges.</p>
          </div>
          <div className="bg-slate-900 rounded-xl p-6 text-sm font-mono text-blue-300 overflow-x-auto shadow-xl">
            {`
{
  "name": "John Smith",
  "email": "john@example.com",
  "role": "designer"
}`}
          </div>
        </div>
      </div>
    </PageWrapper>
  );
}

export function Community() {
  return (
    <PageWrapper>
      <BackNav />
      <HeroSection
        title="StaffBase Community"
        subtitle="Connect with other HR professionals, share tips, and get inspired."
        badge="Community"
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Recent Discussions</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              {[
                { title: "Best practices for remote onboarding?", user: "Sarah J.", comments: 24, time: "2h ago" },
                { title: "Handling tax compliance in EU", user: "Mike T.", comments: 12, time: "5h ago" },
                { title: "StaffBase v2.0 feature request wishlist", user: "Admin", comments: 156, time: "1d ago" },
                { title: "Customizing the dashboard widgets", user: "Emily R.", comments: 8, time: "2d ago" },
              ].map((thread, i) => (
                <div key={i} className="p-4 border-b last:border-0 hover:bg-slate-50 dark:hover:bg-slate-900 cursor-pointer transition-colors">
                  <h4 className="font-bold text-blue-600 mb-1">{thread.title}</h4>
                  <div className="flex justify-between text-xs text-slate-500">
                    <span>Posted by {thread.user}</span>
                    <div className="flex gap-4">
                      <span>{thread.comments} comments</span>
                      <span>{thread.time}</span>
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="bg-blue-600 text-white border-none">
            <CardContent className="p-6 text-center space-y-4">
              <MessageCircle className="w-12 h-12 mx-auto text-blue-200" />
              <h3 className="font-bold text-xl">Join the Discussion</h3>
              <p className="text-blue-100">Have a question? The community is here to help.</p>
              <p className="text-blue-100">Have a question? The community is here to help.</p>
              <Button
                className="w-full bg-white text-blue-600 hover:bg-blue-50"
                onClick={() => toast.success("Post created successfully!")}
              >
                Create Post
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-sm uppercase tracking-wider text-slate-500">Top Contributors</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {[1, 2, 3].map((u) => (
                <div key={u} className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-slate-200"></div>
                  <div className="flex-1">
                    <div className="h-3 w-24 bg-slate-200 rounded mb-1"></div>
                    <div className="h-2 w-12 bg-slate-100 rounded"></div>
                  </div>
                  <Badge variant="outline" className="text-xs">Pro</Badge>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </PageWrapper>
  );
}

export function Messages() {
  return (
    <PageWrapper>
      <BackNav />
      <HeroSection
        title="Messages"
        subtitle="Your inbox for team communications."
        badge="Inbox"
      />
      <div className="max-w-4xl mx-auto space-y-4">
        {[
          { from: "Jane Doe", msg: "Can you review my document?", time: "10m ago", read: false },
          { from: "HR Department", msg: "Please update your profile information regarding the new address policy.", time: "1h ago", read: true },
          { from: "Mike Brown", msg: "Meeting at 3 PM today, don't forget!", time: "3h ago", read: true },
        ].map((m, i) => (
          <div key={i} className={`p-4 rounded-xl border flex items-start gap-4 transition-colors ${!m.read ? 'bg-white dark:bg-slate-900 border-l-4 border-l-blue-600 shadow-sm' : 'bg-slate-50 dark:bg-slate-950 border-transparent hover:bg-white dark:hover:bg-slate-900'}`}>
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-indigo-500 flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
              {m.from.charAt(0)}
            </div>
            <div className="flex-1">
              <div className="flex justify-between items-center mb-1">
                <h4 className={`text-sm ${!m.read ? 'font-bold text-slate-900 dark:text-white' : 'font-medium text-slate-600 dark:text-slate-400'}`}>{m.from}</h4>
                <span className="text-xs text-slate-400">{m.time}</span>
              </div>
              <p className={`text-sm ${!m.read ? 'text-slate-800 dark:text-slate-200' : 'text-slate-500'}`}>{m.msg}</p>
            </div>
          </div>
        ))}
      </div>
    </PageWrapper>
  );
}


