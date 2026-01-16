import * as React from "react";
import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { ThemeToggle } from "@/components/ThemeToggle";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { 
  LogOut, 
  FileText, 
  Clock, 
  CheckCircle, 
  XCircle, 
  Loader2,
  Phone,
  Mail,
  MapPin,
  Calendar,
  User,
  RefreshCw,
  Eye,
  Stethoscope,
  School,
  Car,
  Droplets,
  Zap,
  Home,
  ShieldCheck,
  Heart,
  Briefcase,
  Landmark,
  MoreHorizontal
} from "lucide-react";
import type { Request } from "@shared/schema";

interface TeamMember {
  id: number;
  email: string;
  name: string;
  category: string;
  phone?: string;
}

const categoryIcons: Record<string, any> = {
  hospital: Stethoscope,
  job: Briefcase,
  school: School,
  road: Car,
  sewage: Droplets,
  electricity: Zap,
  housing: Home,
  security: ShieldCheck,
  social: Heart,
  council: Landmark,
  other: MoreHorizontal,
  all: FileText
};

const categoryLabels: Record<string, string> = {
  hospital: "الصحة والمستشفيات",
  job: "فرص العمل",
  school: "التعليم والمدارس",
  road: "الطرق والمواصلات",
  sewage: "المرافق العامة",
  electricity: "الكهرباء والطاقة",
  housing: "الإسكان والتعمير",
  security: "الأمن والخدمات",
  social: "التكافل الاجتماعي",
  council: "مجلس المدينة",
  other: "أخرى",
  all: "جميع التخصصات"
};

const statusLabels: Record<string, string> = {
  pending: "قيد النظر",
  in_progress: "جاري التنفيذ",
  completed: "تم الحل",
  rejected: "مرفوض"
};

const statusColors: Record<string, string> = {
  pending: "bg-yellow-500",
  in_progress: "bg-blue-500",
  completed: "bg-green-500",
  rejected: "bg-red-500"
};

export default function TeamDashboard() {
  const [, setLocation] = useLocation();
  const [member, setMember] = useState<TeamMember | null>(null);
  const [selectedRequest, setSelectedRequest] = useState<Request | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    // Check session first, fallback to localStorage for initial load
    const checkSession = async () => {
      try {
        const res = await fetch("/api/team/session");
        if (res.ok) {
          const sessionMember = await res.json();
          setMember(sessionMember);
          localStorage.setItem("teamMember", JSON.stringify(sessionMember));
        } else {
          // Session expired, clear localStorage
          localStorage.removeItem("teamMember");
          setLocation("/team");
        }
      } catch {
        // Fallback to localStorage
        const stored = localStorage.getItem("teamMember");
        if (stored) {
          setMember(JSON.parse(stored));
        } else {
          setLocation("/team");
        }
      }
    };
    checkSession();
  }, [setLocation]);

  const { data: requests, isLoading: requestsLoading, refetch } = useQuery<Request[]>({
    queryKey: ["/api/team/requests", member?.category],
    queryFn: async () => {
      if (!member) return [];
      const res = await fetch(`/api/team/requests/${member.category}`);
      if (!res.ok) throw new Error("فشل في جلب الطلبات");
      return res.json();
    },
    enabled: !!member,
  });

  const { data: stats } = useQuery<{ total: number; completed: number; pending: number; inProgress: number }>({
    queryKey: ["/api/team/stats", member?.category],
    queryFn: async () => {
      if (!member) return { total: 0, completed: 0, pending: 0, inProgress: 0 };
      const res = await fetch(`/api/team/stats/${member.category}`);
      if (!res.ok) throw new Error("فشل في جلب الإحصائيات");
      return res.json();
    },
    enabled: !!member,
  });

  const updateStatusMutation = useMutation({
    mutationFn: async ({ id, status }: { id: number; status: string }) => {
      const res = await apiRequest("PATCH", `/api/requests/${id}/status`, { status });
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/team/requests"] });
      queryClient.invalidateQueries({ queryKey: ["/api/team/stats"] });
      toast({ title: "تم تحديث الحالة بنجاح" });
      setSelectedRequest(null);
    },
    onError: () => {
      toast({ title: "خطأ", description: "فشل في تحديث الحالة", variant: "destructive" });
    },
  });

  const handleLogout = async () => {
    try {
      await fetch("/api/team/logout", { method: "POST" });
    } catch {
      // Ignore errors, just clear local state
    }
    localStorage.removeItem("teamMember");
    setLocation("/team");
  };

  const handleStatusChange = (requestId: number, newStatus: string) => {
    updateStatusMutation.mutate({ id: requestId, status: newStatus });
  };

  const CategoryIcon = member ? categoryIcons[member.category] || FileText : FileText;

  if (!member) {
    return null;
  }

  return (
    <div className="min-h-screen bg-background" dir="rtl">
      <header className="bg-card border-b sticky top-0 z-50">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
              <CategoryIcon className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h1 className="font-bold font-display">{member.name}</h1>
              <p className="text-sm text-muted-foreground">{categoryLabels[member.category]}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Button variant="outline" size="sm" onClick={() => refetch()} data-testid="button-refresh">
              <RefreshCw className="w-4 h-4" />
            </Button>
            <Button variant="destructive" size="sm" onClick={handleLogout} data-testid="button-logout">
              <LogOut className="w-4 h-4 ml-1" />
              خروج
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-6">
        <div className="grid md:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">إجمالي الطلبات</p>
                  <p className="text-3xl font-bold">{stats?.total || 0}</p>
                </div>
                <FileText className="w-10 h-10 text-muted-foreground/30" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">قيد النظر</p>
                  <p className="text-3xl font-bold text-yellow-600">{stats?.pending || 0}</p>
                </div>
                <Clock className="w-10 h-10 text-yellow-500/30" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">جاري التنفيذ</p>
                  <p className="text-3xl font-bold text-blue-600">{stats?.inProgress || 0}</p>
                </div>
                <Loader2 className="w-10 h-10 text-blue-500/30" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">تم الحل</p>
                  <p className="text-3xl font-bold text-green-600">{stats?.completed || 0}</p>
                </div>
                <CheckCircle className="w-10 h-10 text-green-500/30" />
              </div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="w-5 h-5" />
              الطلبات ({requests?.length || 0})
            </CardTitle>
          </CardHeader>
          <CardContent>
            {requestsLoading ? (
              <div className="flex justify-center py-12">
                <Loader2 className="w-8 h-8 animate-spin text-primary" />
              </div>
            ) : requests?.length === 0 ? (
              <div className="text-center py-12 text-muted-foreground">
                لا توجد طلبات في هذا التخصص
              </div>
            ) : (
              <div className="space-y-4">
                {requests?.map((request) => (
                  <Card key={request.id} className="hover:shadow-md transition-shadow">
                    <CardContent className="p-4">
                      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                        <div className="flex-1 space-y-2">
                          <div className="flex items-center gap-2 flex-wrap">
                            <Badge variant="outline" className="font-mono">
                              #{request.trackingNumber}
                            </Badge>
                            <Badge className={statusColors[request.status]}>
                              {statusLabels[request.status]}
                            </Badge>
                            <Badge variant="secondary">
                              {request.type === "service" ? "طلب خدمة" : request.type === "complaint" ? "شكوى" : "اقتراح"}
                            </Badge>
                          </div>
                          
                          <div className="flex items-center gap-2 text-sm">
                            <User className="w-4 h-4 text-muted-foreground" />
                            <span className="font-medium">{request.citizenName}</span>
                          </div>
                          
                          <p className="text-sm text-muted-foreground line-clamp-2">
                            {request.description}
                          </p>
                          
                          <div className="flex flex-wrap gap-4 text-xs text-muted-foreground">
                            {request.phone && (
                              <span className="flex items-center gap-1">
                                <Phone className="w-3 h-3" />
                                {request.phone}
                              </span>
                            )}
                            {request.email && (
                              <span className="flex items-center gap-1">
                                <Mail className="w-3 h-3" />
                                {request.email}
                              </span>
                            )}
                            {request.villageCouncil && (
                              <span className="flex items-center gap-1">
                                <MapPin className="w-3 h-3" />
                                {request.villageCouncil}
                              </span>
                            )}
                            <span className="flex items-center gap-1">
                              <Calendar className="w-3 h-3" />
                              {new Date(request.createdAt!).toLocaleDateString("ar-EG")}
                            </span>
                          </div>
                        </div>

                        <div className="flex flex-col gap-2 min-w-[180px]">
                          <Select
                            value={request.status}
                            onValueChange={(value) => handleStatusChange(request.id, value)}
                          >
                            <SelectTrigger data-testid={`select-status-${request.id}`}>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="pending">قيد النظر</SelectItem>
                              <SelectItem value="in_progress">جاري التنفيذ</SelectItem>
                              <SelectItem value="completed">تم الحل</SelectItem>
                              <SelectItem value="rejected">مرفوض</SelectItem>
                            </SelectContent>
                          </Select>
                          
                          {request.imageUrl && (
                            <Button 
                              variant="outline" 
                              size="sm"
                              onClick={() => setSelectedRequest(request)}
                              data-testid={`button-view-${request.id}`}
                            >
                              <Eye className="w-4 h-4 ml-1" />
                              عرض الصور
                            </Button>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </main>

      {selectedRequest && selectedRequest.imageUrl && (
        <div 
          className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedRequest(null)}
        >
          <div className="max-w-4xl w-full bg-card rounded-lg p-4" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold">صور الطلب #{selectedRequest.trackingNumber}</h3>
              <Button variant="ghost" size="sm" onClick={() => setSelectedRequest(null)}>
                <XCircle className="w-5 h-5" />
              </Button>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {selectedRequest.imageUrl.split(",").map((url, index) => (
                <a href={url} target="_blank" rel="noopener noreferrer" key={index}>
                  <img 
                    src={url} 
                    alt={`صورة ${index + 1}`}
                    className="w-full h-48 object-cover rounded-lg hover:opacity-80 transition-opacity"
                  />
                </a>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
