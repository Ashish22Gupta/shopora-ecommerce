import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useToast } from '../context/ToastContext';
import Icon from '../components/Icon';

gsap.registerPlugin(ScrollTrigger);

const Careers = () => {
  const { addToast } = useToast();
  const [filter, setFilter] = useState('All');
  const [expandedJob, setExpandedJob] = useState(null);
  const [applyJob, setApplyJob] = useState(null);
  const [form, setForm] = useState({
    name: '',
    email: '',
    portfolio: '',
    message: '',
    resume: null,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const fileInputRef = useRef(null);

  const heroRef = useRef(null);
  const perksRef = useRef(null);
  const jobsRef = useRef(null);
  const processRef = useRef(null);
  const pillsContainerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (heroRef.current) {
        gsap.fromTo(
          heroRef.current.children,
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.1,
            duration: 0.6,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          }
        );
      }

      const fadeUpOnScroll = (el, stagger = 0.1) => {
        if (!el) return;
        gsap.fromTo(
          el.children,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            stagger,
            duration: 0.6,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: el,
              start: 'top 80%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      };

      fadeUpOnScroll(perksRef.current, 0.08);
      fadeUpOnScroll(jobsRef.current, 0.06);
      fadeUpOnScroll(processRef.current, 0.1);
    });

    return () => {
      ctx.revert();
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape' && applyJob) setApplyJob(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [applyJob]);

  useEffect(() => {
    if (!applyJob) return;
    const scrollY = window.scrollY;
    document.body.style.top = `-${scrollY}px`;
    document.body.classList.add('no-scroll');
    return () => {
      document.body.classList.remove('no-scroll');
      document.body.style.top = '';
      window.scrollTo(0, scrollY);
    };
  }, [applyJob]);

  useEffect(() => {
    if (!pillsContainerRef.current) return;

    const container = pillsContainerRef.current;
    const activePill = container.querySelector('[data-active="true"]');

    if (!activePill) return;

    const containerRect = container.getBoundingClientRect();
    const pillRect = activePill.getBoundingClientRect();

    const scrollLeft =
      container.scrollLeft +
      (pillRect.left - containerRect.left) -
      containerRect.width / 2 +
      pillRect.width / 2;

    container.scrollTo({ left: scrollLeft, behavior: 'smooth' });
  }, [filter]);

  const perks = [
    {
      icon: 'beach_access',
      title: 'Unlimited PTO',
      desc: 'Take time off when you need it. We trust you to manage your own schedule.',
    },
    {
      icon: 'home_work',
      title: 'Remote-First',
      desc: 'Work from anywhere. We have hubs in SF, NYC, and London, but you pick.',
    },
    {
      icon: 'health_and_safety',
      title: 'Full Health Coverage',
      desc: '100% paid medical, dental, and vision for you and your family.',
    },
    {
      icon: 'menu_book',
      title: '$2K Learning Budget',
      desc: 'Yearly budget for courses, books, conferences — anything that helps you grow.',
    },
    {
      icon: 'laptop_mac',
      title: 'Top-Tier Equipment',
      desc: 'MacBook Pro, monitor, and $500 home office stipend to set up your space.',
    },
    {
      icon: 'trending_up',
      title: 'Equity for Everyone',
      desc: 'Every full-time employee gets stock options. We win together.',
    },
    {
      icon: 'child_care',
      title: '16-Week Parental Leave',
      desc: 'Fully paid leave for all new parents — birthing, adoptive, or foster.',
    },
    {
      icon: 'celebration',
      title: 'Team Retreats',
      desc: 'Twice-a-year company-wide retreats. All expenses paid.',
    },
  ];

  const jobs = [
    {
      id: 1,
      title: 'Senior Frontend Engineer',
      department: 'Engineering',
      location: 'Remote (US/EU)',
      type: 'Full-time',
      salary: '$140K – $180K',
      posted: '2 days ago',
      description:
        "We're looking for a senior React engineer to lead the rebuild of our storefront. You'll work on performance, accessibility, and delighting millions of customers.",
      requirements: [
        '5+ years of React experience',
        'Deep knowledge of state management and performance optimization',
        'Experience with design systems and component libraries',
        'Bonus: Next.js, TypeScript, or GSAP',
      ],
    },
    {
      id: 2,
      title: 'Product Designer',
      department: 'Design',
      location: 'San Francisco, CA',
      type: 'Full-time',
      salary: '$110K – $150K',
      posted: '5 days ago',
      description:
        "You'll own the end-to-end design of key shopping flows — from browse to checkout — and help define how Shopora feels in the next 5 years.",
      requirements: [
        '3+ years of product design experience',
        'Strong portfolio showing e-commerce or consumer apps',
        'Experience with Figma, prototyping, and design systems',
        'Strong written communication skills',
      ],
    },
    {
      id: 3,
      title: 'Customer Success Manager',
      department: 'Customer Experience',
      location: 'Remote (Americas)',
      type: 'Full-time',
      salary: '$70K – $95K',
      posted: '1 week ago',
      description:
        "Be the voice of our customers. You'll manage escalations, gather insights, and champion customer needs across the company.",
      requirements: [
        '2+ years in customer support or success',
        'Excellent written and verbal communication',
        'Empathy and patience under pressure',
        'Experience with Zendesk or similar tools',
      ],
    },
    {
      id: 4,
      title: 'Data Analyst',
      department: 'Data',
      location: 'Remote (Global)',
      type: 'Full-time',
      salary: '$90K – $120K',
      posted: '1 week ago',
      description:
        "Help us understand our customers deeply. You'll build dashboards, run experiments, and surface the insights that shape product decisions.",
      requirements: [
        '3+ years in analytics (SQL, Python, dbt)',
        'Experience with BI tools like Metabase or Looker',
        'Strong storytelling with data',
        'E-commerce background a plus',
      ],
    },
    {
      id: 5,
      title: 'Content Marketing Manager',
      department: 'Marketing',
      location: 'Remote (US)',
      type: 'Contract',
      salary: '$60K – $80K',
      posted: '2 weeks ago',
      description:
        "Own our content strategy across blog, email, and social. You'll tell the stories that make Shopora stand out.",
      requirements: [
        '3+ years of content marketing experience',
        'Excellent editorial judgment',
        'SEO knowledge and analytics skills',
        'Portfolio of published work',
      ],
    },
    {
      id: 6,
      title: 'Warehouse Operations Lead',
      department: 'Operations',
      location: 'Oakland, CA',
      type: 'Full-time',
      salary: '$65K – $85K',
      posted: '2 weeks ago',
      description:
        "Lead our West Coast fulfillment center. You'll manage a team, optimize workflows, and ensure every order ships on time.",
      requirements: [
        '3+ years in warehouse or fulfillment operations',
        'Experience managing teams of 10+',
        'Lean/Six Sigma knowledge a plus',
        'Comfortable with warehouse tech (WMS)',
      ],
    },
  ];

  const departments = ['All', ...new Set(jobs.map((j) => j.department))];

  const filteredJobs =
    filter === 'All' ? jobs : jobs.filter((j) => j.department === filter);

  const process = [
    {
      num: '1',
      title: 'Application',
      desc: 'Submit your resume and a short note. We read every application.',
      icon: 'edit_note',
    },
    {
      num: '2',
      title: 'Intro Call',
      desc: '30-min chat with a recruiter to get to know each other.',
      icon: 'call',
    },
    {
      num: '3',
      title: 'Team Interview',
      desc: "Meet the team you'll work with. Practical, friendly, real.",
      icon: 'groups',
    },
    {
      num: '4',
      title: 'Offer',
      desc: "If it's a fit, we move fast. Most offers go out within a week.",
      icon: 'verified',
    },
  ];

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleFileChange = (e) => {
    const file = e.target.files?.[0] || null;
    if (!file) {
      setForm((prev) => ({ ...prev, resume: null }));
      return;
    }

    const MAX_MB = 5;
    if (file.size > MAX_MB * 1024 * 1024) {
      addToast(`Resume must be under ${MAX_MB} MB`, 'error');
      e.target.value = '';
      return;
    }

    const allowed = ['.pdf', '.doc', '.docx'];
    const ext = '.' + file.name.split('.').pop().toLowerCase();
    if (!allowed.includes(ext)) {
      addToast('Only PDF, DOC, or DOCX files are accepted', 'error');
      e.target.value = '';
      return;
    }

    setForm((prev) => ({ ...prev, resume: file }));
  };

  const clearResume = () => {
    setForm((prev) => ({ ...prev, resume: null }));
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleApply = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim()) {
      addToast('Please fill in your name and email', 'error');
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.email)) {
      addToast('Please enter a valid email address', 'error');
      return;
    }
    if (!form.resume) {
      addToast('Please upload your resume (PDF, DOC, or DOCX)', 'error');
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      addToast(`Application submitted for "${applyJob.title}"!`, 'success');
      setForm({ name: '', email: '', portfolio: '', message: '', resume: null });
      if (fileInputRef.current) fileInputRef.current.value = '';
      setApplyJob(null);
      setIsSubmitting(false);
    }, 800);
  };

  return (
    <div className="w-full pb-16">
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-800 via-slate-900 to-black text-white">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

        <div className="relative max-w-7xl mx-auto px-4 py-20 text-center">
          <div ref={heroRef}>
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-1.5 rounded-full text-sm font-medium mb-4 border border-white/20">
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              <span>{jobs.length} open positions</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-5 leading-tight">
              Build the future of shopping
            </h1>
            <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto leading-relaxed">
              We're a remote-first team of 40 builders, designers, and
              dreamers on a mission to make online shopping feel human again.
            </p>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 mt-20">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-gray-100 mb-2">
            Why Shopora
          </h2>
          <p className="text-gray-500 dark:text-gray-400 max-w-2xl mx-auto">
            We're big believers that great work happens when people feel
            supported, trusted, and paid well.
          </p>
        </div>

        <div
          ref={perksRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
        >
          {perks.map((p, i) => (
            <div
              key={i}
              className="bg-white dark:bg-gray-800 rounded-2xl p-5 shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-lg hover:-translate-y-1 transition-all"
            >
              <Icon
                name={p.icon}
                size={32}
                filled
                className="mb-3 text-blue-600 dark:text-blue-400"
              />
              <h3 className="font-bold text-gray-800 dark:text-gray-100 mb-1">
                {p.title}
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                {p.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-4 mt-20">
        <div className="text-center mb-8">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-gray-100 mb-2">
            Open Positions
          </h2>
          <p className="text-gray-500 dark:text-gray-400">
            Find the role that fits you best
          </p>
        </div>

        <div
          ref={pillsContainerRef}
          className="flex gap-2 overflow-x-auto pb-2 -mb-2 no-scrollbar scroll-smooth justify-start md:justify-center"
        >
          {departments.map((d) => {
            const active = filter === d;
            return (
              <button
                key={d}
                data-active={active}
                onClick={() => setFilter(d)}
                className={`shrink-0 whitespace-nowrap px-4 py-2 rounded-full text-sm font-medium transition-all border ${
                  active
                    ? 'bg-blue-600 text-white border-blue-600 shadow-md'
                    : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 border-gray-200 dark:border-gray-600 hover:border-blue-400 hover:text-blue-600'
                }`}
              >
                {d}
              </button>
            );
          })}
        </div>

        <div ref={jobsRef} className="space-y-3 mt-6">
          {filteredJobs.map((job) => {
            const isExpanded = expandedJob === job.id;
            return (
              <div
                key={job.id}
                className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden transition-shadow hover:shadow-md"
              >
                <button
                  onClick={() => setExpandedJob(isExpanded ? null : job.id)}
                  className="w-full flex items-start justify-between gap-4 p-5 text-left"
                >
                  <div className="flex-grow min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <span className="bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 text-[11px] font-bold uppercase tracking-wide px-2 py-0.5 rounded">
                        {job.department}
                      </span>
                      <span className="text-xs text-gray-400">
                        Posted {job.posted}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-gray-800 dark:text-gray-100 mb-1">
                      {job.title}
                    </h3>
                    <div className="flex flex-wrap gap-3 text-xs text-gray-500 dark:text-gray-400">
                      <span className="flex items-center gap-1">
                        <Icon name="location_on" size={14} filled/> {job.location}
                      </span>
                      <span className="flex items-center gap-1">
                        <Icon name="schedule" size={14} filled/> {job.type}
                      </span>
                      <span className="flex items-center gap-1 font-semibold text-green-600 dark:text-green-400">
                        <Icon name="payments" size={14} /> {job.salary}
                      </span>
                    </div>
                  </div>
                  <span
                    className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all ${
                      isExpanded
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400'
                    }`}
                  >
                    <Icon name={isExpanded ? 'expand_less' : 'expand_more'} size={18} />
                  </span>
                </button>

                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    isExpanded ? 'max-h-[600px] opacity-100' : 'max-h-0 opacity-0'
                  }`}
                >
                  <div className="px-5 pb-5 pt-2 border-t border-gray-100 dark:border-gray-700">
                    <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed mb-4">
                      {job.description}
                    </p>

                    <h4 className="font-bold text-gray-800 dark:text-gray-100 text-sm mb-2">
                      What we're looking for:
                    </h4>
                    <ul className="space-y-1.5 mb-5">
                      {job.requirements.map((req, i) => (
                        <li
                          key={i}
                          className="flex gap-2 text-sm text-gray-600 dark:text-gray-400"
                        >
                          <span className="text-blue-500 shrink-0">•</span>
                          <span>{req}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-col sm:flex-row gap-3">
                      <button
                        onClick={() => setApplyJob(job)}
                        className="inline-flex items-center justify-center gap-1 bg-blue-600 hover:bg-blue-700 text-white font-bold px-6 py-2.5 rounded-xl transition shadow-md hover:shadow-lg text-sm"
                      >
                        Apply Now
                        <Icon name="arrow_forward" size={16} />
                      </button>
                      <Link
                        to="/about"
                        className="bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-100 font-semibold px-6 py-2.5 rounded-xl hover:bg-gray-200 dark:hover:bg-gray-600 transition text-sm text-center"
                      >
                        Learn About Us
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}

          {filteredJobs.length === 0 && (
            <div className="text-center py-16 bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700">
              <Icon
                name="search_off"
                size={56}
                className="mx-auto mb-4 text-gray-300 dark:text-gray-600"
              />
              <h3 className="text-xl font-bold text-gray-500 dark:text-gray-400 mb-2">
                No open roles in this department
              </h3>
              <p className="text-gray-500 dark:text-gray-400 text-sm mb-4">
                Try another filter, or send us your resume anyway.
              </p>
              <Link
                to="/contact"
                className="inline-flex items-center gap-1 text-blue-600 dark:text-blue-400 font-semibold hover:underline"
              >
                Send us a message
                <Icon name="arrow_forward" size={16} />
              </Link>
            </div>
          )}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 mt-20">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-gray-100 mb-2">
            Our Hiring Process
          </h2>
          <p className="text-gray-500 dark:text-gray-400">
            Fast, human, and transparent — just like everything else we do
          </p>
        </div>

        <div
          ref={processRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
        >
          {process.map((step, i) => (
            <div
              key={i}
              className="relative bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700 text-center"
            >
              <Icon
                name={step.icon}
                size={36}
                filled
                className="mx-auto mb-3 text-blue-600 dark:text-blue-400"
              />
              <div className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-blue-600 text-white text-xs font-bold mb-3">
                {step.num}
              </div>
              <h3 className="font-bold text-gray-800 dark:text-gray-100 mb-1">
                {step.title}
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 mt-20">
        <div className="relative overflow-hidden bg-gradient-to-br from-slate-800 via-slate-900 to-black rounded-3xl p-8 md:p-12 text-center text-white shadow-xl border border-white/10">
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
          <div className="relative">
            <h2 className="text-2xl md:text-3xl font-bold mb-3">
              Don't see the right role?
            </h2>
            <p className="text-white/80 mb-6 max-w-xl mx-auto">
              We're always looking for exceptional people. Send us a note —
              we read every message.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-white text-slate-900 font-bold px-6 py-3 rounded-xl hover:bg-gray-100 transition shadow-md"
            >
              Get in Touch
              <Icon name="arrow_forward" size={20} />
            </Link>
          </div>
        </div>
      </section>

      {applyJob && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[80] flex items-center justify-center p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setApplyJob(null);
          }}
        >
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-100 dark:border-gray-700 flex justify-between items-start gap-4">
              <div>
                <p className="text-xs uppercase tracking-wide text-gray-500 dark:text-gray-400 font-bold mb-1">
                  Applying for
                </p>
                <h3 className="text-xl font-bold text-gray-800 dark:text-gray-100">
                  {applyJob.title}
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                  {applyJob.location} · {applyJob.type}
                </p>
              </div>
              <button
                onClick={() => setApplyJob(null)}
                className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 shrink-0"
                aria-label="Close"
              >
                <Icon name="close" size={24} />
              </button>
            </div>

            <form onSubmit={handleApply} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Full Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                  placeholder="Enter Your Name"
                  className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl outline-none text-gray-800 dark:text-gray-100 focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Email <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                  placeholder="you@example.com"
                  className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl outline-none text-gray-800 dark:text-gray-100 focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Resume <span className="text-red-500">*</span>
                </label>

                {form.resume ? (
                  <div className="flex items-center gap-3 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-900/40 rounded-xl px-4 py-3">
                    <Icon
                      name="description"
                      size={20}
                      className="text-green-600 dark:text-green-400 shrink-0"
                    />
                    <div className="flex-grow min-w-0">
                      <p className="text-sm font-semibold text-gray-800 dark:text-gray-100 truncate">
                        {form.resume.name}
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        {(form.resume.size / 1024).toFixed(1)} KB
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={clearResume}
                      className="shrink-0 text-gray-400 hover:text-red-500 transition"
                      aria-label="Remove resume"
                    >
                      <Icon name="close" size={18} />
                    </button>
                  </div>
                ) : (
                  <>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                      onChange={handleFileChange}
                      className="sr-only"
                      id="resume-upload"
                    />
                    <label
                      htmlFor="resume-upload"
                      className="flex flex-col items-center justify-center gap-2 w-full px-4 py-6 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-xl cursor-pointer hover:border-blue-400 dark:hover:border-blue-500 hover:bg-blue-50/30 dark:hover:bg-blue-900/10 transition text-center"
                    >
                      <Icon
                        name="description"
                        size={28}
                        className="text-gray-400"
                      />
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-200">
                        Click to upload your resume
                      </span>
                      <span className="text-xs text-gray-500 dark:text-gray-400">
                        PDF, DOC, or DOCX · max 5 MB
                      </span>
                    </label>
                  </>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Portfolio / Website <span className="text-gray-400 font-normal">(optional)</span>
                </label>
                <input
                  type="url"
                  name="portfolio"
                  value={form.portfolio}
                  onChange={handleChange}
                  placeholder="https://..."
                  className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl outline-none text-gray-800 dark:text-gray-100 focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Why are you a great fit?
                </label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  rows="4"
                  placeholder="Tell us a bit about yourself..."
                  className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl outline-none text-gray-800 dark:text-gray-100 focus:ring-2 focus:ring-blue-500 resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl transition shadow-md disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <>
                    <Icon name="progress_activity" size={20} className="animate-spin" />
                    Submitting...
                  </>
                ) : (
                  <>Submit Application</>
                )}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Careers;
