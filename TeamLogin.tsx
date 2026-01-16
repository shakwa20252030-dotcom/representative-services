import { useState } from "react";
import { useLocation } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import { Loader2, Mail, Lock, Users, User, Key } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";

export default function TeamLogin() {
  const [, setLocation] = useLocation();
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  
  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });

  const [registerData, setRegisterData] = useState({
    name: "",
    email: "",
    password: "",
    category: "",
    adminKey: "",
  });

  const categoryOptions = [
    { value: "hospital", label: "الصحة والمستشفيات" },
    { value: "job", label: "فرص العمل" },
    { value: "school", label: "التعليم والمدارس" },
    { value: "road", label: "الطرق والمواصلات" },
    { value: "sewage", label: "الصرف الصحي والمياه" },
    { value: "electricity", label: "الكهرباء والطاقة" },
    { value: "housing", label: "الإسكان والتعمير" },
    { value: "security", label: "الأمن والخدمات" },
    { value: "social", label: "التكافل الاجتماعي" },
    { value: "city_council", label: "مجلس المدينة" },
    { value: "all", label: "جميع التخصصات (مدير)" },
  ];

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const response = await fetch("/api/team/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(loginData),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || "خطأ في تسجيل الدخول");
      }

      const member = await response.json();
      localStorage.setItem("teamMember", JSON.stringify(member));
      
      toast({ title: "تم تسجيل الدخول بنجاح", description: `مرحباً ${member.name}` });
      setLocation("/team/dashboard");
    } catch (error: any) {
      toast({ title: "خطأ", description: error.message, variant: "destructive" });
    } finally {
      setIsLoading(false);
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const response = await fetch("/api/team/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(registerData),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || "خطأ في التسجيل");
      }

      const member = await response.json();
      localStorage.setItem("teamMember", JSON.stringify(member));
      
      toast({ title: "تم التسجيل بنجاح", description: `مرحباً ${member.name}` });
      setLocation("/team/dashboard");
    } catch (error: any) {
      toast({ title: "خطأ", description: error.message, variant: "destructive" });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 dark:from-slate-950 dark:to-slate-900 flex items-center justify-center p-4" dir="rtl">
      <div className="absolute top-4 left-4">
        <ThemeToggle />
      </div>
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
            <Users className="w-8 h-8 text-primary" />
          </div>
          <CardTitle className="text-2xl font-display">لوحة تحكم فريق العمل</CardTitle>
          <p className="text-muted-foreground text-sm mt-2">
            دخول أعضاء فريق عمل النائب د. عوض أبو النجا
          </p>
        </CardHeader>

        <CardContent>
          <Tabs defaultValue="login" className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-4">
              <TabsTrigger value="login" data-testid="tab-login">تسجيل الدخول</TabsTrigger>
              <TabsTrigger value="register" data-testid="tab-register">تسجيل جديد</TabsTrigger>
            </TabsList>

            <TabsContent value="login">
              <form onSubmit={handleLogin} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="login-email" className="flex items-center gap-2">
                    <Mail className="w-4 h-4" />
                    البريد الإلكتروني
                  </Label>
                  <Input
                    id="login-email"
                    type="email"
                    data-testid="input-team-email"
                    value={loginData.email}
                    onChange={(e) => setLoginData({ ...loginData, email: e.target.value })}
                    placeholder="example@gmail.com"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="login-password" className="flex items-center gap-2">
                    <Lock className="w-4 h-4" />
                    كلمة المرور
                  </Label>
                  <Input
                    id="login-password"
                    type="password"
                    data-testid="input-team-password"
                    value={loginData.password}
                    onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
                    placeholder="••••••••"
                    required
                  />
                </div>

                <Button 
                  type="submit" 
                  className="w-full" 
                  disabled={isLoading}
                  data-testid="button-team-login"
                >
                  {isLoading && <Loader2 className="w-4 h-4 ml-2 animate-spin" />}
                  تسجيل الدخول
                </Button>
              </form>
            </TabsContent>

            <TabsContent value="register">
              <form onSubmit={handleRegister} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="reg-name" className="flex items-center gap-2">
                    <User className="w-4 h-4" />
                    الاسم الكامل
                  </Label>
                  <Input
                    id="reg-name"
                    type="text"
                    data-testid="input-team-name"
                    value={registerData.name}
                    onChange={(e) => setRegisterData({ ...registerData, name: e.target.value })}
                    placeholder="أحمد محمد"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="reg-email" className="flex items-center gap-2">
                    <Mail className="w-4 h-4" />
                    البريد الإلكتروني
                  </Label>
                  <Input
                    id="reg-email"
                    type="email"
                    data-testid="input-team-reg-email"
                    value={registerData.email}
                    onChange={(e) => setRegisterData({ ...registerData, email: e.target.value })}
                    placeholder="example@gmail.com"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="reg-password" className="flex items-center gap-2">
                    <Lock className="w-4 h-4" />
                    كلمة المرور
                  </Label>
                  <Input
                    id="reg-password"
                    type="password"
                    data-testid="input-team-reg-password"
                    value={registerData.password}
                    onChange={(e) => setRegisterData({ ...registerData, password: e.target.value })}
                    placeholder="••••••••"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label className="flex items-center gap-2">
                    <Users className="w-4 h-4" />
                    التخصص
                  </Label>
                  <Select
                    value={registerData.category}
                    onValueChange={(value) => setRegisterData({ ...registerData, category: value })}
                    required
                  >
                    <SelectTrigger data-testid="select-team-category">
                      <SelectValue placeholder="اختر التخصص" />
                    </SelectTrigger>
                    <SelectContent>
                      {categoryOptions.map((cat) => (
                        <SelectItem key={cat.value} value={cat.value}>
                          {cat.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="admin-key" className="flex items-center gap-2">
                    <Key className="w-4 h-4" />
                    مفتاح الأدمن
                  </Label>
                  <Input
                    id="admin-key"
                    type="password"
                    data-testid="input-admin-key"
                    value={registerData.adminKey}
                    onChange={(e) => setRegisterData({ ...registerData, adminKey: e.target.value })}
                    placeholder="أدخل مفتاح الأدمن"
                    required
                  />
                  <p className="text-xs text-muted-foreground">
                    مفتاح الأدمن مطلوب للتسجيل - تواصل مع المسؤول للحصول عليه
                  </p>
                </div>

                <Button 
                  type="submit" 
                  className="w-full" 
                  disabled={isLoading || !registerData.category}
                  data-testid="button-team-register"
                >
                  {isLoading && <Loader2 className="w-4 h-4 ml-2 animate-spin" />}
                  تسجيل حساب جديد
                </Button>
              </form>
            </TabsContent>
          </Tabs>

          <div className="mt-6 text-center">
            <a href="/" className="text-sm text-muted-foreground hover:text-primary transition-colors">
              العودة للصفحة الرئيسية
            </a>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
