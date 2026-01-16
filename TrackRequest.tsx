import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Search, Loader2, ArrowRight, FileText, Clock, CheckCircle2, XCircle } from "lucide-react";
import { Link } from "wouter";
import type { Request } from "@shared/schema";
import { ThemeToggle } from "@/components/ThemeToggle";

export default function TrackRequest() {
  const [trackingNumber, setTrackingNumber] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  // Auto-fill from URL if present
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const num = params.get("number");
    if (num) {
      setTrackingNumber(num);
      setSearchQuery(num);
    }
  }, []);

  const { data: request, isLoading, error } = useQuery<Request>({
    queryKey: ["/api/requests/track", searchQuery],
    queryFn: async () => {
      const res = await fetch(`/api/requests/track/${searchQuery}`);
      if (!res.ok) throw new Error("لم يتم العثور على الطلب");
      return res.json();
    },
    enabled: !!searchQuery,
    retry: false,
  });

  const getStatusDisplay = (status: string) => {
    const normalizedStatus = status?.trim();
    switch (normalizedStatus) {
      case "pending":
      case "قيد النظر":
        return { label: "قيد النظر", color: "text-blue-500 bg-blue-500/10 border-blue-500/30 dark:text-blue-400 dark:bg-blue-400/10 dark:border-blue-400/30", icon: Clock };
      case "completed":
      case "تم الحل":
        return { label: "تم الحل", color: "text-green-500 bg-green-500/10 border-green-500/30 dark:text-green-400 dark:bg-green-400/10 dark:border-green-400/30", icon: CheckCircle2 };
      case "rejected":
      case "مرفوض":
        return { label: "مرفوض", color: "text-red-500 bg-red-500/10 border-red-500/30 dark:text-red-400 dark:bg-red-400/10 dark:border-red-400/30", icon: XCircle };
      default:
        return { label: status || "غير معروف", color: "text-muted-foreground bg-muted border-border", icon: Clock };
    }
  };

  const getCategoryLabel = (category: string) => {
    if (!category) return "أخرى";
    // If it's already translated from SheetDB
    if (["صحة ومستشفيات", "طرق ومواصلات", "تعليم ومدارس", "صرف صحي ومياه", "كهرباء وطاقة", "إسكان وتعمير", "أمن وخدمات", "تكافل اجتماعي", "أخرى"].includes(category)) {
      return category;
    }
    
    const categoryTranslations: Record<string, string> = {
      hospital: "صحة ومستشفيات",
      job: "فرص عمل",
      road: "طرق ومواصلات",
      school: "تعليم ومدارس",
      sewage: "صرف صحي ومياه",
      electricity: "كهرباء وطاقة",
      housing: "إسكان وتعمير",
      security: "أمن وخدمات",
      social: "تكافل اجتماعي",
    };
    return categoryTranslations[category] || "أخرى";
  };

  const getTypeLabel = (type: string) => {
    if (!type) return "طلب خدمة";
    if (["طلب خدمة", "شكوى", "اقتراح تطوير"].includes(type)) {
      return type;
    }
    const typeTranslations: Record<string, string> = {
      service: "طلب خدمة",
      complaint: "شكوى",
      proposal: "اقتراح تطوير"
    };
    return typeTranslations[type] || type;
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchQuery(trackingNumber.trim().toUpperCase());
  };

  return (
    <div className="min-h-screen bg-background pb-12">
      <header className="bg-primary py-12 text-white">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="flex items-center justify-between mb-6">
            <Link href="/" className="inline-flex items-center text-white/80 hover:text-white transition-colors">
              <ArrowRight className="ml-2 h-4 w-4" />
              العودة للرئيسية
            </Link>
            <ThemeToggle />
          </div>
          <h1 className="text-3xl font-bold font-display mb-4">النائب عوض أبو النجا</h1>
          <p className="text-white/80 text-lg">أدخل رقم المتابعة الخاص بك لمعرفة آخر التحديثات على طلبك</p>
        </div>
      </header>

      <main className="container mx-auto px-4 max-w-4xl -mt-8">
        <Card className="shadow-xl border-border mb-8">
          <CardContent className="p-6">
            <form onSubmit={handleSearch} className="flex flex-col md:flex-row gap-4">
              <div className="relative flex-1">
                <Input
                  placeholder="رقم المتابعة (مثال: AWAD-XXXXXX)"
                  value={trackingNumber}
                  onChange={(e) => setTrackingNumber(e.target.value)}
                  className="pl-10 h-12 text-lg font-mono tracking-wider"
                />
                <Search className="absolute left-3 top-3.5 h-5 w-5 text-muted-foreground" />
              </div>
              <Button type="submit" size="lg" disabled={isLoading} className="h-12 px-8 font-bold text-lg">
                {isLoading ? <Loader2 className="h-5 w-5 animate-spin" /> : "استعلام"}
              </Button>
            </form>
          </CardContent>
        </Card>

        {request && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <Card className="border-border overflow-hidden">
              <CardHeader className="bg-muted/50 border-b border-border">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-primary/10 rounded-lg">
                      <FileText className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <CardTitle className="text-xl font-display">تفاصيل الطلب</CardTitle>
                      <p className="text-sm text-muted-foreground mt-1">رقم المرجعي: {request.trackingNumber}</p>
                    </div>
                  </div>
                  {(() => {
                    const status = getStatusDisplay(request.status);
                    return (
                      <div className={`flex items-center gap-2 px-4 py-2 rounded-full border ${status.color}`}>
                        <status.icon className="h-4 w-4" />
                        <span className="font-bold">{status.label}</span>
                      </div>
                    );
                  })()}
                </div>
              </CardHeader>
              <CardContent className="p-8">
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-6">
                    {request && (request as any).queuePosition !== undefined && (request as any).queuePosition > 0 && request.status !== "completed" && request.status !== "تم الحل" && request.status !== "rejected" && request.status !== "مرفوض" && (
                      <div className="bg-primary/5 border border-primary/10 rounded-xl p-4 mb-6">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white shrink-0">
                            <Clock className="w-5 h-5" />
                          </div>
                          <div>
                            <p className="text-sm font-bold text-primary">ترتيب طلبك الحالي</p>
                            <p className="text-lg font-bold">يوجد أمامك <span className="text-primary text-2xl mx-1">{(request as any).queuePosition}</span> طلب جاري العمل عليه</p>
                          </div>
                        </div>
                      </div>
                    )}
                    <div>
                      <h4 className="text-sm font-medium text-muted-foreground mb-1">اسم المواطن</h4>
                      <p className="text-lg font-bold">{request.citizenName}</p>
                    </div>
                    <div>
                      <h4 className="text-sm font-medium text-muted-foreground mb-1">الرقم القومي</h4>
                      <p className="text-lg font-bold">{request.nationalId || "غير مسجل"}</p>
                    </div>
                    <div>
                      <h4 className="text-sm font-medium text-muted-foreground mb-1">رقم الهاتف</h4>
                      <p className="text-lg font-bold" dir="ltr">{request.phone}</p>
                    </div>
                    <div>
                      <h4 className="text-sm font-medium text-muted-foreground mb-1">نوع الطلب / الفئة</h4>
                      <p className="text-lg font-bold">
                        {getTypeLabel(request.type)} - {getCategoryLabel(request.category)}
                      </p>
                    </div>
                    <div>
                      <h4 className="text-sm font-medium text-muted-foreground mb-1">المجلس القروي / العنوان</h4>
                      <p className="text-lg font-bold">
                        {request.villageCouncil || "غير محدد"} - {request.address || "غير محدد"}
                      </p>
                    </div>
                    <div>
                      <h4 className="text-sm font-medium text-muted-foreground mb-1">تاريخ التقديم</h4>
                      <p className="text-lg font-bold">
                        {request.createdAt ? (typeof request.createdAt === 'string' ? request.createdAt : new Date(request.createdAt).toLocaleDateString("ar-EG")) : "غير معروف"}
                      </p>
                    </div>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-muted-foreground mb-2">تفاصيل الطلب</h4>
                    <div className="bg-muted/30 p-4 rounded-lg border border-border">
                      <p className="whitespace-pre-wrap leading-relaxed">{request.description}</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {error && (
          <div className="text-center p-12 bg-muted/20 rounded-2xl border border-dashed border-border animate-in fade-in duration-300">
            <XCircle className="h-12 w-12 text-destructive mx-auto mb-4" />
            <h3 className="text-xl font-bold mb-2">عذراً، لم نتمكن من العثور على هذا الطلب</h3>
            <p className="text-muted-foreground">تأكد من إدخال رقم المتابعة بشكل صحيح كما استلمته عند التقديم</p>
          </div>
        )}

        {!searchQuery && !isLoading && (
          <div className="text-center p-12 bg-muted/10 rounded-2xl border border-dashed border-border">
            <Search className="h-12 w-12 text-muted-foreground/30 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-muted-foreground">في انتظار إدخال رقم المتابعة</h3>
          </div>
        )}
      </main>
    </div>
  );
}
