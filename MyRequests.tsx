import { useEffect } from "react";
import { useLocation, Link } from "wouter";
import { useAuth } from "@/contexts/AuthContext";
import { useQuery } from "@tanstack/react-query";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ThemeToggle } from "@/components/ThemeToggle";
import { ArrowRight, Clock, CheckCircle, AlertCircle, Loader2, FileText, LogOut } from "lucide-react";
import type { Request } from "@shared/schema";

const statusColors = {
  pending: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200",
  "in-progress": "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
  completed: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
  rejected: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200",
};

const statusLabels = {
  pending: "قيد الانتظار",
  "in-progress": "جاري التنفيذ",
  completed: "مكتمل",
  rejected: "مرفوض",
};

const categoryLabels: Record<string, string> = {
  hospital: "المستشفيات والصحة",
  jobs: "فرص العمل",
  education: "التعليم",
  roads: "الطرق والمواصلات",
  sewage: "الصرف الصحي",
  electricity: "الكهرباء",
  housing: "الإسكان",
  security: "الأمن",
  social: "الرعاية الاجتماعية",
};

export default function MyRequests() {
  const { user, logout } = useAuth();
  const [, setLocation] = useLocation();

  useEffect(() => {
    if (!user) {
      setLocation("/");
    }
  }, [user, setLocation]);

  const { data: requests, isLoading } = useQuery<Request[]>({
    queryKey: ["/api/requests/user", user?.email],
    queryFn: async () => {
      const res = await fetch(`/api/requests/user/${encodeURIComponent(user?.email || "")}`);
      if (!res.ok) throw new Error("Failed to fetch");
      return res.json();
    },
    enabled: !!user?.email,
  });

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-background" dir="rtl">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-card/95 backdrop-blur border-b border-border">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 text-primary hover:underline">
            <ArrowRight className="w-5 h-5" />
            <span className="font-bold">العودة للرئيسية</span>
          </Link>
          <div className="flex items-center gap-4">
            <span className="text-muted-foreground text-sm">مرحباً، {user.name}</span>
            <Button variant="ghost" size="sm" onClick={logout} data-testid="button-logout">
              <LogOut className="w-4 h-4" />
            </Button>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-display font-bold text-foreground mb-2">طلباتى السابقة</h1>
          <p className="text-muted-foreground">جميع الطلبات المقدمة باستخدام بريدك الإلكتروني: {user.email}</p>
        </div>

        {isLoading ? (
          <div className="flex items-center justify-center py-16">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
          </div>
        ) : requests && requests.length > 0 ? (
          <div className="grid gap-4">
            {requests.map((request) => (
              <Card key={request.id} className="p-6" data-testid={`card-request-${request.id}`}>
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <FileText className="w-5 h-5 text-primary" />
                      <span className="font-bold text-lg">{categoryLabels[request.category] || request.category}</span>
                      <Badge className={statusColors[request.status as keyof typeof statusColors] || statusColors.pending}>
                        {statusLabels[request.status as keyof typeof statusLabels] || request.status}
                      </Badge>
                    </div>
                    <p className="text-muted-foreground line-clamp-2 mb-2">{request.description}</p>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {request.createdAt ? new Date(request.createdAt).toLocaleDateString("ar-EG", {
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        }) : "غير محدد"}
                      </span>
                      <span>رقم الطلب: {request.trackingNumber}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Link href={`/track?number=${request.trackingNumber}`}>
                      <Button variant="outline" size="sm" data-testid={`button-track-${request.id}`}>
                        متابعة الطلب
                      </Button>
                    </Link>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <Card className="p-12 text-center">
            <AlertCircle className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
            <h3 className="text-xl font-bold mb-2">لا توجد طلبات سابقة</h3>
            <p className="text-muted-foreground mb-6">لم تقم بتقديم أي طلبات حتى الآن</p>
            <Link href="/#contact">
              <Button data-testid="button-new-request">قدم طلبك الأول</Button>
            </Link>
          </Card>
        )}
      </main>
    </div>
  );
}
