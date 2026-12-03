import { useInView } from '../hooks/useAnimations';
import { ExternalLink, Github, Cpu, BookOpen, Video, ShoppingCart, Briefcase, User, Compass, Server, Smartphone, Glasses, Terminal, Network, Coffee, Gamepad2, CircuitBoard, Layers } from 'lucide-react';

const projects = [
  {
    title: 'DWD Edu - AI Nano & GPS',
    shot: '/projects/dwd-edu.jpg',
    description: 'أقوى مشروع: نظام إدارة تعليمي ذكي يتميز بوجود المساعد الذكي Ai Nano، بالإضافة إلى نظام تسجيل حضور وغياب دقيق يعتمد على تتبع الموقع (GPS).',
    icon: <Cpu className="h-8 w-8" />,
    image: 'linear-gradient(135deg, #0f172a 0%, #1e1b4b 100%)', // مساحة لإضافة صورة المشروع
    tags: ['AI', 'GPS Tracking', 'LMS', 'React'],
    color: 'from-blue-500 to-cyan-500',
    link: 'https://dwd-edu.vercel.app/'
  },
  {
    title: 'SellFast ERP & POS',
    shot: '/projects/sellfast.jpg',
    description: 'نظام ERP سحابي متكامل: نقاط بيع سريعة، مخازن متعددة الفروع، فواتير، وصلاحيات موظفين، مع العمل بدون إنترنت والمزامنة عند عودة الاتصال.',
    icon: <Cpu className="h-8 w-8" />,
    image: 'linear-gradient(135deg, #1e1b4b 0%, #0f172a 100%)',
    tags: ['ERP', 'POS', 'Next.js', 'Offline'],
    color: 'from-indigo-500 to-blue-500',
    link: 'https://sellfast.magixa.tech/',
    source: null
  },
  {
    title: 'منصة الزتونة — IT Learning Hub',
    shot: '/projects/zatoona.jpg',
    description: 'استوديو أكاديمي لطلاب IT في جامعة برج العرب التكنولوجية: 7 مقررات وبنك أسئلة تفاعلي فيه 765 سؤال MCQ.',
    icon: <BookOpen className="h-8 w-8" />,
    image: 'linear-gradient(135deg, #052e2b 0%, #0f172a 100%)',
    tags: ['Next.js', 'TypeScript', 'Education', 'MCQ'],
    color: 'from-emerald-500 to-green-600',
    link: 'https://z.magixa.tech/',
    source: null
  },
  {
    title: 'Magixa Tech Website',
    shot: '/projects/magixa-site.jpg',
    description: 'Co-Founder at Magixa: extended the existing site, frontend and backend, with the Magixa team. شريك مؤسس في Magixa، وطوّرت الموقع الحالي واجهة وخلفية مع الفريق.',
    icon: <Layers className="h-8 w-8" />,
    image: 'linear-gradient(135deg, #1a2e05 0%, #0f172a 100%)',
    tags: ['Next.js', 'Team Project', 'Magixa'],
    color: 'from-lime-400 to-green-500',
    link: 'https://magixa.tech/',
    source: null
  },
  {
    title: 'IT Learning Hub / Sonix Edu',
    shot: '/projects/it-learning-hub.jpg',
    description: 'منصة تعليمية ضخمة للجامعات تقدم تجربة تعليمية متكاملة لطلاب تكنولوجيا المعلومات مع واجهة مستخدم عصرية.',
    icon: <BookOpen className="h-8 w-8" />,
    image: 'linear-gradient(135deg, #2a0f12 0%, #4b1b1e 100%)',
    tags: ['Education', 'University', 'Full Stack'],
    color: 'from-red-500 to-pink-600',
    link: 'https://it-learning-hub.netlify.app/'
  },
  {
    title: 'Games Sonix',
    source: 'https://github.com/abdullahprocom/Games-Store',
    shot: '/projects/games-sonix.jpg',
    description: 'متجر ألعاب إلكتروني بتصميم احترافي يتيح للمستخدمين استعراض وشراء أحدث الألعاب مع تجربة مستخدم سلسة.',
    icon: <ShoppingCart className="h-8 w-8" />,
    image: 'linear-gradient(135deg, #0f2a1a 0%, #1b4b32 100%)',
    tags: ['E-commerce', 'Gaming', 'UI/UX'],
    color: 'from-emerald-500 to-teal-500',
    link: 'https://games-sonix.netlify.app/'
  },
  {
    title: 'Go Lap (Google Ecosystem)',
    source: 'https://github.com/abdullahprocom/GO_LAP',
    shot: '/projects/go-lap.jpg',
    description: 'موقع يجمع خدمات وأدوات جوجل في لوحة تحكم واحدة بتصميم Glassmorphism فائق التطور وميزات بحث سريعة.',
    icon: <Compass className="h-8 w-8" />,
    image: 'linear-gradient(135deg, #2e1a47 0%, #170d23 100%)',
    tags: ['Google Tools', 'Dashboard', 'API'],
    color: 'from-purple-500 to-indigo-500',
    link: 'https://go-lap.netlify.app/'
  },
  {
    title: 'Store Electronics',
    shot: '/projects/store-electronics.jpg',
    description: 'متجر إلكتروني متخصص لبيع الإلكترونيات والأجهزة التقنية بأسلوب عرض جذاب وتصفح آمن.',
    icon: <Server className="h-8 w-8" />,
    image: 'linear-gradient(135deg, #3d2c00 0%, #1f1600 100%)',
    tags: ['Electronics', 'Online Store', 'Web'],
    color: 'from-yellow-500 to-orange-500',
    link: 'https://store-electroncs.netlify.app/'
  },
  {
    title: 'Sonix IT',
    shot: '/projects/sonix-it.jpg',
    source: 'https://github.com/abdullahprocom/Sonix-it',
    description: 'نموذج احترافي لموقع شركة يقدم خدمات تكنولوجيا المعلومات ويستعرض خبراتها بشكل موثوق وراقي.',
    icon: <Briefcase className="h-8 w-8" />,
    image: 'linear-gradient(135deg, #002633 0%, #00131a 100%)',
    tags: ['Corporate', 'IT Services', 'Portfolio'],
    color: 'from-cyan-500 to-blue-500',
    link: 'https://sonix-it.netlify.app/'
  },
  {
    title: 'My Profile Builder',
    shot: '/projects/profile-builder.jpg',
    description: 'منصة تتيح للمستخدمين إنشاء مواقع شخصية (بورتفوليو) بسهولة واحترافية لعرض مهاراتهم وإنجازاتهم.',
    icon: <User className="h-8 w-8" />,
    image: 'linear-gradient(135deg, #33001a 0%, #1a000d 100%)',
    tags: ['SaaS', 'Profile Builder', 'Personal'],
    color: 'from-pink-500 to-rose-500',
    link: 'https://myprofile-abdallah.netlify.app/'
  },
  {
    title: 'اتعلم تكنولوجيا ببساطه (YouTube)',
    shot: '/projects/youtube.jpg',
    description: 'قناة تعليمية لتبسيط مفاهيم البرمجة والهاردوير للوطن العربي بأسلوب سهل وعملي.',
    icon: <Video className="h-8 w-8" />,
    image: 'linear-gradient(135deg, #4d0000 0%, #260000 100%)',
    tags: ['YouTube', 'Content Creation', 'Teaching'],
    color: 'from-red-600 to-red-800',
    link: 'https://www.youtube.com/@Abdullah_mohammed_aly'
  },
  {
    title: 'تطبيق ختمة القرآن وحصن المسلم',
    shot: '/projects/quran-app.jpg',
    description: 'تطبيق إسلامي للهواتف يعمل بدون إنترنت: القرآن كاملاً، حصن المسلم، مواقيت الصلاة بالـ GPS والأذان والأذكار.',
    icon: <Smartphone className="h-8 w-8" />,
    image: 'linear-gradient(135deg, #052e1f 0%, #0f172a 100%)',
    tags: ['React Native', 'Expo', 'Android', 'Offline'],
    color: 'from-emerald-500 to-teal-600',
    link: 'https://play.google.com/store/apps/details?id=com.abdallah.quranapp',
    linkLabel: 'Google Play',
    source: null
  },
  {
    title: 'Nova AI',
    shot: '/projects/nova-ai.jpg',
    description: 'صفحة هبوط تسويقية لنظارات واقع معزز ذكية بتصميم زجاجي وإضاءة نيون.',
    icon: <Glasses className="h-8 w-8" />,
    image: 'linear-gradient(135deg, #2e1065 0%, #0f172a 100%)',
    tags: ['Landing Page', 'Glassmorphism', 'JavaScript'],
    color: 'from-violet-500 to-fuchsia-500',
    link: 'https://nova-ai-inky.vercel.app/',
    source: 'https://github.com/abdullahprocom/Nova-AI'
  },
  {
    title: 'CodeLevel',
    shot: '/projects/code-level.jpg',
    description: 'بيئة تدريب وتحديات برمجية تفاعلية مع محرر أكواد Monaco Editor مدمج في المتصفح.',
    icon: <Terminal className="h-8 w-8" />,
    image: 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)',
    tags: ['Monaco Editor', 'Gamification', 'JavaScript'],
    color: 'from-orange-500 to-amber-500',
    link: 'https://code-level-murex.vercel.app/',
    source: null
  },
  {
    title: 'DS Master',
    shot: '/projects/ds-master.jpg',
    description: 'منصة بصرية تفاعلية لشرح واختبار تراكيب البيانات والخوارزميات.',
    icon: <Network className="h-8 w-8" />,
    image: 'linear-gradient(135deg, #3b0764 0%, #0f172a 100%)',
    tags: ['Data Structures', 'Algorithms', 'Interactive'],
    color: 'from-purple-500 to-pink-500',
    link: 'https://ds-master.vercel.app/',
    source: 'https://github.com/abdullahprocom/ds-master'
  },
  {
    title: 'Java Study Hub',
    shot: '/projects/java-study-hub.jpg',
    description: 'بوابة لتعلم برمجة جافا على 10 أسابيع مع أمثلة كودية ومحرك اختبارات فيه أكثر من 250 سؤالاً.',
    icon: <Coffee className="h-8 w-8" />,
    image: 'linear-gradient(135deg, #172554 0%, #0f172a 100%)',
    tags: ['Java', 'Education', 'Quiz Engine'],
    color: 'from-blue-500 to-indigo-500',
    link: 'https://java-study-hup.vercel.app/',
    source: 'https://github.com/abdullahprocom/java'
  },
  {
    title: 'Games Store Pro',
    shot: '/projects/game-store-pro.jpg',
    description: 'متجر إلكتروني للألعاب الرقمية مع فلاتر فورية حسب التصنيف وسلة مشتريات سلسة.',
    icon: <Gamepad2 className="h-8 w-8" />,
    image: 'linear-gradient(135deg, #500724 0%, #0f172a 100%)',
    tags: ['E-commerce', 'Gaming', 'Filters'],
    color: 'from-pink-500 to-rose-600',
    link: 'https://game-store-pro.vercel.app/',
    source: null
  },
  {
    title: 'Circuit Shop',
    shot: '/projects/circuit-shop.jpg',
    description: 'متجر لمكونات الإلكترونيات وإكسسوارات الحاسب مع بحث لحظي وطلب بنقرة واحدة عبر الواتساب.',
    icon: <CircuitBoard className="h-8 w-8" />,
    image: 'linear-gradient(135deg, #082f49 0%, #0f172a 100%)',
    tags: ['E-commerce', 'Electronics', 'WhatsApp'],
    color: 'from-sky-500 to-cyan-500',
    link: 'https://circuit-shop.vercel.app/',
    source: null
  },
  {
    title: 'Sonix DevHub',
    shot: '/projects/sonix-dev-hub.jpg',
    description: 'بوابة دورات برمجية تفاعلية فيها أكثر من 16 دورة وفيديو، مع مجسم شبكي ثلاثي الأبعاد بتقنية Three.js.',
    icon: <Layers className="h-8 w-8" />,
    image: 'linear-gradient(135deg, #1e1b4b 0%, #0f172a 100%)',
    tags: ['Three.js', 'WebGL', 'Courses'],
    color: 'from-cyan-500 to-blue-600',
    link: 'https://sonix-dev-hub.vercel.app/',
    source: 'https://github.com/abdullahprocom/Sonix-DevHub'
  }
];

export default function Projects() {
  const [ref, isVisible] = useInView({ threshold: 0.1 });

  return (
    <section id="projects" className="relative py-20 z-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold md:text-4xl neon-text inline-block">Featured Projects</h2>
          <div className="section-line"></div>
          
          {/* Promotional Text */}
          <div className="mt-8 glass-card p-6 mx-auto max-w-3xl border-neon-blue/30 relative overflow-hidden group">
             <div className="absolute inset-0 bg-gradient-to-r from-neon-blue/10 to-neon-purple/10 opacity-50"></div>
             <p className="relative z-10 text-lg md:text-xl font-medium leading-relaxed bg-gradient-to-r from-neon-blue via-neon-purple to-neon-pink bg-clip-text text-transparent animate-gradient-shift" style={{ direction: 'rtl' }}>
               اكتشف مواقعنا واطلب موقعك الآن! مهما كان مجال عملك، لا تفوت فرصتك في إنشاء مواقع إلكترونية احترافية على كيفك.. خطوتك الأولى لتعزيز مصدر دخلك وتسويق منتجاتك بنجاح.
             </p>
          </div>
        </div>

        <div 
          ref={ref}
          className="grid gap-8 md:grid-cols-2 lg:grid-cols-3"
        >
          {projects.map((project, idx) => (
            <div 
              key={idx}
              className={`project-card glass-card group overflow-hidden transition-all duration-700 flex flex-col h-full hover:-translate-y-3 hover:shadow-[0_0_30px_rgba(0,212,255,0.2)] ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${idx * 100}ms` }}
            >
              {/* Image/Visual Area - Placeholder for screenshots */}
              <div 
                className="h-72 sm:h-72 w-full relative overflow-hidden flex items-center justify-center border-b border-white/10 shrink-0"
                style={{ background: project.image }}
              >
                {project.shot && (
                  <img
                    src={project.shot}
                    alt={`${project.title} website preview`}
                    loading="lazy"
                    width="800"
                    height="500"
                    className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />
                )}
                <div className={`absolute inset-0 transition-colors duration-500 ${project.shot ? 'bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent' : 'bg-black/40 group-hover:bg-black/10'}`}></div>
                
                {/* 3D Cyber grid overlay */}
                <div className="absolute inset-0 opacity-40 cyber-grid mix-blend-overlay transform perspective-[1000px] rotateX-12 scale-110 group-hover:rotate-0 transition-transform duration-700"></div>
                
                <div className={`${project.shot ? 'absolute bottom-3 left-3 p-2.5' : 'relative z-10 p-5'} rounded-2xl bg-gradient-to-br ${project.color} text-white shadow-[0_0_20px_rgba(0,0,0,0.5)] transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-500`}>
                  {project.icon}
                </div>
                
                {/* Floating "Add Image" hint for developer (hidden visually but there in structure if needed) */}
                <span className="absolute bottom-2 right-2 text-[10px] text-white/30 font-mono"></span>
              </div>

              {/* Content */}
              <div className="p-6 pt-7 flex flex-col flex-grow relative z-20 bg-slate-900/20">
                <h3 className="text-xl font-bold mb-3 text-slate-800 dark:text-white group-hover:text-neon-blue transition-colors">
                  {project.title}
                </h3>
                <p className="text-slate-600 dark:text-slate-300 text-sm mb-6 flex-grow leading-relaxed" style={{ direction: 'rtl' }}>
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag, tIdx) => (
                    <span 
                      key={tIdx}
                      className="text-xs font-medium px-2.5 py-1 rounded-full bg-slate-100/50 dark:bg-white/10 text-slate-800 dark:text-slate-200 border border-slate-200/50 dark:border-white/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-4 pt-4 border-t border-slate-200 dark:border-white/10 mt-auto">
                  {project.link && (
                    <a 
                      href={project.link} 
                      target="_blank" 
                      rel="noreferrer"
                      className="flex items-center gap-2 text-sm font-semibold text-slate-700 hover:text-neon-blue dark:text-slate-300 dark:hover:text-neon-blue transition-all group/btn"
                    >
                      <ExternalLink className="h-4 w-4 transform group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5 transition-transform" /> {project.linkLabel || 'Live Demo'}
                    </a>
                  )}
                  {project.source !== null && (
                  <a
                    href={project.source || 'https://github.com/abdullahprocom'}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 text-sm font-semibold text-slate-700 hover:text-neon-purple dark:text-slate-300 dark:hover:text-neon-purple transition-colors"
                  >
                    <Github className="h-4 w-4" /> Source
                  </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
