import { useQuery, useMutation } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, BarChart3, PieChart, MapPin, TrendingUp, Clock, CheckCircle, XCircle, Loader2, Award, Calendar, Building2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { ThemeToggle } from "@/components/ThemeToggle";

const COLORS = {
  hospital: "#ef4444",
  job: "#6366f1",
  school: "#3b82f6",
  road: "#eab308",
  sewage: "#06b6d4",
  electricity: "#f97316",
  housing: "#10b981",
  security: "#6366f1",
  social: "#ec4899",
  other: "#6b7280"
};

const CATEGORY_LABELS: Record<string, string> = {
  "صحة ومستشفيات": "الصحة",
  "فرص العمل": "فرص عمل",
  "تعليم ومدارس": "التعليم",
  "طرق ومواصلات": "الطرق",
  "صرف صحي ومياه": "الصرف",
  "كهرباء وطاقة": "الكهرباء",
  "إسكان وتعمير": "الإسكان",
  "أمن وخدمات": "الأمن",
  "تكافل اجتماعي": "التكافل",
  "أخرى": "أخرى",
  "hospital": "الصحة",
  "job": "فرص عمل",
  "school": "التعليم",
  "road": "الطرق",
  "sewage": "الصرف",
  "electricity": "الكهرباء",
  "housing": "الإسكان",
  "security": "الأمن",
  "social": "التكافل",
  "other": "أخرى"
};

const STATUS_COLORS: Record<string, string> = {
  "قيد النظر": "#3b82f6",
  "تم الحل": "#22c55e",
  "مرفوض": "#ef4444",
  "pending": "#3b82f6",
  "completed": "#22c55e",
  "rejected": "#ef4444"
};

export default function Dashboard() {
  const { toast } = useToast();
  const { data: analytics, isLoading } = useQuery<any>({
    queryKey: ["/api/analytics"],
  });

  const updateStatusMutation = useMutation({
    mutationFn: async ({ trackingNumber, status }: { trackingNumber: string; status: string }) => {
      return apiRequest("PATCH", `/api/requests/${trackingNumber}/status`, { status });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/analytics"] });
      toast({
        title: "تم التحديث",
        description: "تم تحديث حالة الطلب بنجاح",
      });
    },
    onError: () => {
      toast({
        title: "خطأ",
        description: "حدث خطأ أثناء تحديث الحالة",
        variant: "destructive",
      });
    },
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-pattern flex items-center justify-center" dir="rtl">
        <div className="text-center">
          <Loader2 className="w-12 h-12 animate-spin text-primary mx-auto mb-4" />
          <p className="text-muted-foreground">جاري تحميل البيانات...</p>
        </div>
      </div>
    );
  }

  const categoryData = analytics?.byCategory?.map((item: any) => ({
    name: CATEGORY_LABELS[item.name] || item.name,
    value: item.count,
    fullName: item.name
  })) || [];

  const villageData = analytics?.byVillage?.slice(0, 8).map((item: any) => ({
    name: item.name || "غير محدد",
    count: item.count
  })) || [];

  const statusData = analytics?.byStatus?.map((item: any) => ({
    name: item.name,
    value: item.count
  })) || [];

  const typeData = analytics?.byType?.map((item: any) => ({
    name: item.name,
    value: item.count
  })) || [];

  return (
    <div className="min-h-screen bg-pattern" dir="rtl">
      <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-border/40 shadow-sm">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <BarChart3 className="w-8 h-8 text-primary" />
            <div className="font-display font-bold text-lg text-primary">لوحة التحكم</div>
          </div>
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <Link href="/" className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
              <span>العودة للرئيسية</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </nav>

      <main className="container mx-auto px-4 pt-24 pb-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-3xl font-bold font-display text-primary mb-2">لوحة التحكم والإحصائيات</h1>
          <p className="text-muted-foreground mb-8">نظرة شاملة على طلبات وشكاوى المواطنين في الدائرة</p>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <Card className="border-r-4 border-r-primary">
              <CardContent className="p-4">
                <div className="flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-xs text-muted-foreground truncate">إجمالي الطلبات</p>
                    <p className="text-2xl font-bold text-primary">{analytics?.total || 0}</p>
                  </div>
                  <TrendingUp className="w-8 h-8 text-primary/20 shrink-0" />
                </div>
              </CardContent>
            </Card>

            <Card className="border-r-4 border-r-blue-500">
              <CardContent className="p-4">
                <div className="flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-xs text-muted-foreground truncate">قيد المعالجة</p>
                    <p className="text-2xl font-bold text-blue-500">{analytics?.pending || 0}</p>
                  </div>
                  <Clock className="w-8 h-8 text-blue-500/20 shrink-0" />
                </div>
              </CardContent>
            </Card>

            <Card className="border-r-4 border-r-green-500">
              <CardContent className="p-4">
                <div className="flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-xs text-muted-foreground truncate">تم الحل</p>
                    <p className="text-2xl font-bold text-green-500">{analytics?.completed || 0}</p>
                  </div>
                  <CheckCircle className="w-8 h-8 text-green-500/20 shrink-0" />
                </div>
              </CardContent>
            </Card>

            <Card className="border-r-4 border-r-red-500">
              <CardContent className="p-4">
                <div className="flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-xs text-muted-foreground truncate">مرفوض</p>
                    <p className="text-2xl font-bold text-red-500">{analytics?.rejected || 0}</p>
                  </div>
                  <XCircle className="w-8 h-8 text-red-500/20 shrink-0" />
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            <Card className="border-r-4 border-r-emerald-500">
              <CardContent className="p-4">
                <div className="flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-xs text-muted-foreground truncate">نسبة الإنجاز الإجمالية</p>
                    <p className="text-2xl font-bold text-emerald-500">{analytics?.monthlyCompletionRate || 0}%</p>
                    <p className="text-xs text-muted-foreground">من إجمالي الطلبات</p>
                  </div>
                  <Award className="w-8 h-8 text-emerald-500/20 shrink-0" />
                </div>
              </CardContent>
            </Card>

            <Card className="border-r-4 border-r-purple-500">
              <CardContent className="p-4">
                <div className="flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-xs text-muted-foreground truncate">الطلبات المتبقية</p>
                    <p className="text-2xl font-bold text-purple-500">{(analytics?.pending || 0) + (analytics?.rejected || 0)}</p>
                    <p className="text-xs text-muted-foreground">بانتظار الحل</p>
                  </div>
                  <Clock className="w-8 h-8 text-purple-500/20 shrink-0" />
                </div>
              </CardContent>
            </Card>
          </div>

          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Building2 className="w-5 h-5 text-primary" />
                أكثر القرى طلباً
              </CardTitle>
            </CardHeader>
            <CardContent>
              {analytics?.topVillages?.length > 0 ? (
                <div className="space-y-3">
                  {analytics.topVillages.map((village: any, index: number) => (
                    <div key={index} className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-sm shrink-0">
                        {index + 1}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-medium">{village.name}</span>
                          <span className="font-bold text-primary">{village.count} طلب</span>
                        </div>
                        <div className="w-full bg-muted rounded-full h-2.5">
                          <div 
                            className="bg-primary h-2.5 rounded-full transition-all duration-500" 
                            style={{ width: `${Math.min((village.count / (analytics.topVillages[0]?.count || 1)) * 100, 100)}%` }}
                          ></div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="h-[100px] flex items-center justify-center text-muted-foreground">
                  لا توجد بيانات
                </div>
              )}
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <PieChart className="w-5 h-5 text-primary" />
                  توزيع الطلبات حسب الفئة
                </CardTitle>
              </CardHeader>
              <CardContent>
                {categoryData.length > 0 ? (
                  <div className="space-y-3">
                    {categoryData.map((cat: any, index: number) => (
                      <div key={index} className="flex items-center gap-3">
                        <div 
                          className="w-4 h-4 rounded-full shrink-0" 
                          style={{ backgroundColor: Object.values(COLORS)[index % Object.values(COLORS).length] }}
                        ></div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-1">
                            <span className="font-medium">{cat.name}</span>
                            <span className="font-bold text-primary">{cat.value} طلب</span>
                          </div>
                          <div className="w-full bg-muted rounded-full h-2">
                            <div 
                              className="h-2 rounded-full transition-all duration-500" 
                              style={{ 
                                width: `${Math.min((cat.value / (categoryData[0]?.value || 1)) * 100, 100)}%`,
                                backgroundColor: Object.values(COLORS)[index % Object.values(COLORS).length]
                              }}
                            ></div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="h-[200px] flex items-center justify-center text-muted-foreground">
                    لا توجد بيانات
                  </div>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-primary" />
                  أكثر القرى احتياجاً
                </CardTitle>
              </CardHeader>
              <CardContent>
                {villageData.length > 0 ? (
                  <div className="space-y-3">
                    {villageData.map((village: any, index: number) => (
                      <div key={index} className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-sm">
                          {index + 1}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-1">
                            <span className="font-medium text-foreground">{village.name}</span>
                            <span className="text-sm font-bold text-primary">{village.count} طلب</span>
                          </div>
                          <div className="w-full bg-muted rounded-full h-2.5">
                            <div 
                              className="bg-primary h-2.5 rounded-full transition-all duration-500" 
                              style={{ width: `${Math.min((village.count / (villageData[0]?.count || 1)) * 100, 100)}%` }}
                            ></div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="h-[300px] flex items-center justify-center text-muted-foreground">
                    لا توجد بيانات
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-primary" />
                  حالة الطلبات
                </CardTitle>
              </CardHeader>
              <CardContent>
                {statusData.length > 0 ? (
                  <div className="space-y-4">
                    {statusData.map((item: any, index: number) => (
                      <div key={index} className="flex items-center gap-3">
                        <div 
                          className="w-4 h-4 rounded-full shrink-0" 
                          style={{ backgroundColor: STATUS_COLORS[item.name] || "#6b7280" }}
                        ></div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-1">
                            <span className="font-medium">{item.name}</span>
                            <span className="font-bold">{item.value}</span>
                          </div>
                          <div className="w-full bg-muted rounded-full h-2">
                            <div 
                              className="h-2 rounded-full transition-all duration-500" 
                              style={{ 
                                width: `${Math.min((item.value / (analytics?.total || 1)) * 100, 100)}%`,
                                backgroundColor: STATUS_COLORS[item.name] || "#6b7280"
                              }}
                            ></div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="h-[200px] flex items-center justify-center text-muted-foreground">
                    لا توجد بيانات
                  </div>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-primary" />
                  نوع الطلبات
                </CardTitle>
              </CardHeader>
              <CardContent>
                {typeData.length > 0 ? (
                  <div className="space-y-4">
                    {typeData.map((item: any, index: number) => (
                      <div key={index} className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-sm shrink-0">
                          {index + 1}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-1">
                            <span className="font-medium">{item.name}</span>
                            <span className="font-bold text-primary">{item.value} طلب</span>
                          </div>
                          <div className="w-full bg-muted rounded-full h-2.5">
                            <div 
                              className="bg-primary h-2.5 rounded-full transition-all duration-500" 
                              style={{ width: `${Math.min((item.value / (typeData[0]?.value || 1)) * 100, 100)}%` }}
                            ></div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="h-[200px] flex items-center justify-center text-muted-foreground">
                    لا توجد بيانات
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {analytics?.recentRequests?.length > 0 && (
            <Card className="mt-8">
              <CardHeader>
                <CardTitle>جميع الطلبات ({analytics.recentRequests.length})</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {analytics.recentRequests.map((req: any, index: number) => (
                    <div key={index} className="border rounded-lg p-4 hover:bg-muted/30 transition-colors" data-testid={`card-request-${index}`}>
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <span className="font-mono text-lg font-bold text-primary">{req.tracking_number}</span>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                            req.status === "تم الحل" ? "bg-green-100 text-green-700" :
                            req.status === "مرفوض" ? "bg-red-100 text-red-700" :
                            "bg-blue-100 text-blue-700"
                          }`}>
                            {req.status}
                          </span>
                        </div>
                        <span className="text-sm text-muted-foreground">{req.created_at}</span>
                      </div>
                      
                      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 text-sm">
                        <div>
                          <p className="text-muted-foreground text-xs">الاسم</p>
                          <p className="font-medium">{req.full_name || "-"}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground text-xs">الرقم القومي</p>
                          <p className="font-medium font-mono">{req.national_id || "-"}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground text-xs">الهاتف</p>
                          <p className="font-medium" dir="ltr">{req.phone || "-"}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground text-xs">البريد الإلكتروني</p>
                          <p className="font-medium text-xs">{req.email || "-"}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground text-xs">الوظيفة</p>
                          <p className="font-medium">{req.occupation || "-"}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground text-xs">الفئة</p>
                          <p className="font-medium">{req.category || "-"}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground text-xs">نوع الطلب</p>
                          <p className="font-medium">{req.request_type || "-"}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground text-xs">المجلس القروي</p>
                          <p className="font-medium">{req.village_council || "-"}</p>
                        </div>
                        <div className="col-span-2">
                          <p className="text-muted-foreground text-xs">العنوان</p>
                          <p className="font-medium">{req.address || "-"}</p>
                        </div>
                        <div className="col-span-2">
                          <p className="text-muted-foreground text-xs">الموقع</p>
                          <p className="font-medium">{req.location || "-"}</p>
                        </div>
                      </div>
                      
                      <div className="mt-3 pt-3 border-t">
                        <p className="text-muted-foreground text-xs mb-1">تفاصيل الطلب</p>
                        <p className="text-sm">{req.details || "-"}</p>
                      </div>
                      
                      {req.image_url && (
                        <div className="mt-3">
                          <p className="text-muted-foreground text-xs mb-1">صورة مرفقة</p>
                          <a href={req.image_url} target="_blank" rel="noopener noreferrer" className="text-primary text-sm underline">
                            عرض الصورة
                          </a>
                        </div>
                      )}
                      
                      <div className="mt-4 pt-3 border-t flex items-center gap-2 flex-wrap">
                        <span className="text-sm text-muted-foreground ml-2">تغيير الحالة:</span>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => updateStatusMutation.mutate({ trackingNumber: req.tracking_number, status: "pending" })}
                          disabled={updateStatusMutation.isPending}
                          className="gap-1 bg-blue-600 hover:bg-blue-700 text-white border-blue-600"
                          data-testid={`button-status-pending-${index}`}
                        >
                          <Clock className="w-3 h-3" />
                          قيد النظر
                        </Button>
                        <Button
                          size="sm"
                          variant={req.status === "تم الحل" ? "default" : "outline"}
                          onClick={() => updateStatusMutation.mutate({ trackingNumber: req.tracking_number, status: "completed" })}
                          disabled={updateStatusMutation.isPending}
                          className="gap-1 bg-green-600 hover:bg-green-700 text-white"
                          data-testid={`button-status-completed-${index}`}
                        >
                          <CheckCircle className="w-3 h-3" />
                          تم الحل
                        </Button>
                        <Button
                          size="sm"
                          variant={req.status === "مرفوض" ? "default" : "outline"}
                          onClick={() => updateStatusMutation.mutate({ trackingNumber: req.tracking_number, status: "rejected" })}
                          disabled={updateStatusMutation.isPending}
                          className="gap-1 bg-red-600 hover:bg-red-700 text-white"
                          data-testid={`button-status-rejected-${index}`}
                        >
                          <XCircle className="w-3 h-3" />
                          مرفوض
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </motion.div>
      </main>
    </div>
  );
}