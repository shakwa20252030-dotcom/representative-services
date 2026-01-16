import { useState, useEffect } from "react";
import { RequestForm } from "@/components/RequestForm";
import { ServiceCard } from "@/components/ServiceCard";
import { Footer } from "@/components/Footer";
import { useStats } from "@/hooks/use-requests";
import { Stethoscope, School, Car, Droplets, Clock, Zap, Home as House, ShieldCheck, Heart, MoreHorizontal, Phone, Briefcase, User, LogOut, FileText, MapPin, Landmark } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import mpImage from "../assets/FB_IMG_1759927010195_1767452714698.jpg";
import { SplashScreen } from "@/components/SplashScreen";
import { ThemeToggle } from "@/components/ThemeToggle";
import { AuthModal } from "@/components/AuthModal";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

export default function Home() {
  const { data: stats } = useStats();
  const [selectedCategory, setSelectedCategory] = useState<string>("hospital");
  const [showSplash, setShowSplash] = useState(true);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const { user, logout } = useAuth();

  const handleServiceClick = (category: string) => {
    setSelectedCategory(category);
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  if (showSplash) {
    return <SplashScreen onFinish={() => setShowSplash(false)} />;
  }

  return (
    <div className="min-h-screen bg-pattern text-right" dir="rtl">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-border/40 shadow-sm">
        <div className="container mx-auto px-4 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-primary/20 shrink-0">
              <img src={mpImage} alt="Logo" className="w-full h-full object-cover" />
            </div>
            <div className="font-display font-bold text-lg md:text-xl text-primary leading-tight">النائب عوض أبو النجا</div>
          </div>
          <div className="hidden md:flex gap-8 font-medium text-muted-foreground">
            <a href="#hero" className="hover:text-primary transition-colors font-display">الرئيسية</a>
            <a href="#services" className="hover:text-primary transition-colors font-display">خدماتنا</a>
            <Link href="/track" className="hover:text-primary transition-colors font-display">متابعة طلب</Link>
            <Link href="/dashboard" className="hover:text-primary transition-colors font-display">الإحصائيات</Link>
            <a href="#contact" className="hover:text-primary transition-colors font-display">تواصل معنا</a>
          </div>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <a 
              href="#contact" 
              className="bg-primary text-primary-foreground px-6 py-2.5 rounded-full font-bold shadow-lg shadow-primary/20 hover:shadow-xl hover:bg-primary/90 transition-all text-sm"
            >
              قدم طلبك الآن
            </a>
          </div>
        </div>
      </nav>

      <AuthModal open={showAuthModal} onOpenChange={setShowAuthModal} />

      {/* User Bar - Shows when logged in */}
      {user && (
        <div className="fixed top-20 left-0 right-0 z-40 bg-slate-800 dark:bg-slate-900 border-b border-slate-700">
          <div className="container mx-auto px-4 py-3 flex items-center justify-between">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button 
                  className="text-slate-300 text-sm flex items-center gap-2 hover:text-white transition-colors cursor-pointer"
                  data-testid="button-user-profile"
                >
                  <User className="w-4 h-4" />
                  مرحباً، {user.name}
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-72">
                <div className="p-3 space-y-3">
                  <div className="text-center pb-3 border-b border-border">
                    <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-2">
                      <User className="w-6 h-6 text-primary" />
                    </div>
                    <p className="font-bold text-foreground">{user.name}</p>
                    <p className="text-xs text-muted-foreground">{user.email}</p>
                  </div>
                  <div className="space-y-2 text-sm">
                    {user.phone && (
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Phone className="w-4 h-4 text-primary" />
                        <span dir="ltr">{user.phone}</span>
                      </div>
                    )}
                    {user.nationalId && (
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <FileText className="w-4 h-4 text-primary" />
                        <span>الرقم القومي: {user.nationalId}</span>
                      </div>
                    )}
                    {user.occupation && (
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Briefcase className="w-4 h-4 text-primary" />
                        <span>الفئة: {
                          {
                            "student": "طالب",
                            "graduate": "خريج", 
                            "employee": "موظف",
                            "family_head": "رب أسرة",
                            "business_owner": "صاحب مشروع"
                          }[user.occupation] || user.occupation
                        }</span>
                      </div>
                    )}
                    {user.villageCouncil && (
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <MapPin className="w-4 h-4 text-primary" />
                        <span>المجلس القروي: {user.villageCouncil}</span>
                      </div>
                    )}
                  </div>
                </div>
              </DropdownMenuContent>
            </DropdownMenu>
            <button 
              onClick={logout}
              className="flex items-center gap-2 text-red-400 hover:text-red-300 transition-colors font-bold text-sm"
              data-testid="button-logout-topbar"
            >
              <LogOut className="w-4 h-4" />
              <span>تسجيل الخروج</span>
            </button>
          </div>
        </div>
      )}

      {/* Hero Section */}
      <section id="hero" className={`relative pb-20 lg:pb-32 overflow-hidden ${user ? 'pt-44 lg:pt-60' : 'pt-32 lg:pt-48'}`}>
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-secondary/10 via-background to-background"></div>
        
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex flex-col-reverse lg:flex-row items-center gap-12 lg:gap-20">
            <div className="flex-1 space-y-8 text-center lg:text-right">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <span className="inline-block px-4 py-1.5 rounded-full bg-secondary/20 text-secondary-foreground text-sm font-bold mb-4 border border-secondary/30">
                  معاً لمستقبل أفضل
                </span>
                <h1 className="text-4xl md:text-6xl/tight font-bold font-display text-foreground mb-6">
                  الأمل مش وعد.. <br />
                  <span className="text-primary">الأمل قرار</span>
                </h1>
                <p className="text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto lg:mx-0 font-body">
                  أهلاً بكم في الموقع الرسمي للنائب الدكتور عوض أبو النجا. 
                  منصتكم المباشرة للتواصل وتقديم الطلبات والمقترحات لتطوير دائرتنا والارتقاء بخدماتنا.
                </p>
              </motion.div>
              
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="flex flex-col gap-4 justify-center lg:justify-start"
              >
                {/* Login Button or My Requests */}
                {user ? (
                  <Link 
                    href="/my-requests"
                    className="px-8 py-4 bg-sky-100 text-sky-700 dark:bg-sky-900/40 dark:text-sky-300 rounded-xl font-bold text-lg shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all font-display flex items-center justify-center gap-2 w-full"
                    data-testid="link-my-requests"
                  >
                    <FileText className="w-5 h-5" />
                    طلباتى السابقة
                  </Link>
                ) : (
                  <button 
                    onClick={() => setShowAuthModal(true)}
                    className="px-8 py-4 bg-secondary text-secondary-foreground rounded-xl font-bold text-lg shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all font-display flex items-center justify-center gap-2 w-full"
                    data-testid="button-login"
                  >
                    <User className="w-5 h-5" />
                    تسجيل الدخول لحفظ بياناتك
                  </button>
                )}

                <div className="flex flex-col sm:flex-row gap-4">
                  <a href="#contact" className="px-8 py-4 bg-primary text-white rounded-xl font-bold text-lg shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all font-display text-center flex-1">
                    قدم طلب أو شكوى
                  </a>
                  <Link href="/track" className="px-8 py-4 bg-card text-foreground border border-border rounded-xl font-bold text-lg hover:bg-muted transition-all font-display flex items-center justify-center gap-2 flex-1">
                    <Clock className="w-5 h-5" />
                    متابعة حالة طلب
                  </Link>
                </div>
              </motion.div>

            </div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7 }}
              className="flex-1 relative"
            >
              <div className="relative z-10 w-72 h-72 md:w-96 md:h-96 lg:w-[500px] lg:h-[500px] mx-auto">
                <img 
                  src={mpImage} 
                  alt="دكتور عوض أبو النجا" 
                  className="w-full h-full object-cover rounded-full shadow-2xl border-4 border-white transition-transform duration-500"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section (Icons) */}
      <section id="services" className="py-20 bg-card">
        <div className="container mx-auto px-4 md:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold font-display text-primary mb-4">خدماتنا للجمهور</h2>
            <p className="text-muted-foreground text-lg font-body">
              نعمل جاهدين على تحسين جودة الحياة في دائرتنا من خلال متابعة وتطوير الخدمات الأساسية (اضغط على أي خدمة لتقديم طلب فيها)
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <ServiceCard 
              icon={Stethoscope}
              title="الصحة والمستشفيات"
              description="تطوير المستشفيات والمراكز الصحية وتوفير الأجهزة الطبية والأدوية اللازمة للمواطنين."
              colorClass="bg-red-500 text-white"
              onClick={() => handleServiceClick("hospital")}
            />
            <ServiceCard 
              icon={Briefcase}
              title="فرص عمل"
              description="متابعة توفير فرص العمل للشباب والخريجين والتنسيق مع الشركات والجهات المعنية."
              colorClass="bg-indigo-600 text-white"
              onClick={() => handleServiceClick("job")}
            />
            <ServiceCard 
              icon={School}
              title="التعليم والمدارس"
              description="دعم المدارس وتطوير العملية التعليمية ومتابعة احتياجات الطلاب والمعلمين."
              colorClass="bg-blue-500 text-white"
              onClick={() => handleServiceClick("school")}
            />
            <ServiceCard 
              icon={Car}
              title="الطرق والمواصلات"
              description="متابعة رصف الطرق وتحسين شبكة المواصلات لسهولة التنقل داخل وخارج الدائرة."
              colorClass="bg-yellow-500 text-white"
              onClick={() => handleServiceClick("road")}
            />
            <ServiceCard 
              icon={Droplets}
              title="المرافق العامة"
              description="حل مشاكل الصرف الصحي ومياه الشرب والكهرباء وتوصيل الخدمات للمناطق المحرومة."
              colorClass="bg-cyan-500 text-white"
              onClick={() => handleServiceClick("sewage")}
            />
            <ServiceCard 
              icon={Zap}
              title="الكهرباء والطاقة"
              description="متابعة استقرار التيار الكهربائي وتطوير المحولات وإنارة الطرق العامة."
              colorClass="bg-orange-500 text-white"
              onClick={() => handleServiceClick("electricity")}
            />
            <ServiceCard 
              icon={House}
              title="الإسكان والتعمير"
              description="متابعة مشروعات الإسكان الاجتماعي وتطوير المناطق العشوائية وتراخيص البناء."
              colorClass="bg-emerald-500 text-white"
              onClick={() => handleServiceClick("housing")}
            />
            <ServiceCard 
              icon={ShieldCheck}
              title="الأمن والخدمات"
              description="التنسيق مع الجهات الأمنية لتوفير بيئة آمنة للمواطنين وحل المشكلات المجتمعية."
              colorClass="bg-indigo-500 text-white"
              onClick={() => handleServiceClick("security")}
            />
            <ServiceCard 
              icon={Heart}
              title="التكافل الاجتماعي"
              description="دعم الأسر الأولى بالرعاية وتوفير المساعدات العينية والمادية لذوي الاحتياجات."
              colorClass="bg-pink-500 text-white"
              onClick={() => handleServiceClick("social")}
            />
            <ServiceCard 
              icon={Landmark}
              title="مجلس المدينة"
              description="متابعة شكاوى وطلبات المواطنين المتعلقة بخدمات المجلس المحلي والإدارات الحكومية."
              colorClass="bg-teal-600 text-white"
              onClick={() => handleServiceClick("council")}
            />
            <ServiceCard 
              icon={MoreHorizontal}
              title="أخرى"
              description="تقديم طلبات أو شكاوى في مجالات أخرى غير مذكورة أعلاه."
              colorClass="bg-gray-500 text-white"
              onClick={() => handleServiceClick("other")}
            />
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section id="contact" className="py-24 bg-secondary/5">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex flex-col lg:flex-row gap-12">
            <div className="lg:w-2/3">
              <RequestForm initialCategory={selectedCategory} />
            </div>

            <div className="lg:w-1/3 space-y-8">
              <div className="bg-card p-6 rounded-2xl shadow-sm border border-border h-full">
                <h3 className="font-bold text-xl mb-4 text-primary font-display">تواصل معنا</h3>
                <div className="space-y-6">
                  <div className="flex items-center gap-4 text-muted-foreground bg-primary/5 p-4 rounded-xl border border-primary/10">
                    <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white shrink-0">
                      <Zap className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-primary">للتواصل المباشر</p>
                      <div className="flex flex-col gap-2">
                        <a href="tel:+201000313471" className="flex items-center gap-2 text-lg font-bold text-foreground hover:text-primary transition-colors" dir="ltr">
                          <Phone className="w-4 h-4 text-primary" />
                          +20 10 00313471
                        </a>
                      </div>
                    </div>
                  </div>
                  
                  <ul className="space-y-4 font-body">
                    <li className="flex items-center gap-3 text-muted-foreground">
                      <div className="w-2 h-2 rounded-full bg-primary"></div>
                      سرعة وصول الطلب للمكتب
                    </li>
                    <li className="flex items-center gap-3 text-muted-foreground">
                      <div className="w-2 h-2 rounded-full bg-primary"></div>
                      <Link href="/track" className="hover:text-primary underline underline-offset-4 text-primary font-bold">اضغط هنا لمتابعة حالة طلبك</Link>
                    </li>
                    <li className="flex items-center gap-3 text-muted-foreground">
                      <div className="w-2 h-2 rounded-full bg-primary"></div>
                      توثيق الشكاوى والمقترحات
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
