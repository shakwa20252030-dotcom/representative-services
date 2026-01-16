import { Card, CardContent } from "@/components/ui/card";
import { AlertCircle } from "lucide-react";
import { Link } from "wouter";

export default function NotFound() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-background p-4" dir="rtl">
      <Card className="w-full max-w-md shadow-xl border-t-4 border-t-destructive">
        <CardContent className="pt-6">
          <div className="flex mb-4 gap-2 text-destructive items-center justify-center">
            <AlertCircle className="h-12 w-12" />
          </div>
          
          <h1 className="text-3xl font-bold text-center text-foreground mb-2 font-display">404 - صفحة غير موجودة</h1>
          <p className="text-center text-muted-foreground mb-8 font-medium">
            عذراً، الصفحة التي تبحث عنها غير موجودة أو تم نقلها.
          </p>

          <div className="flex justify-center">
            <Link href="/" className="bg-primary text-primary-foreground px-6 py-3 rounded-lg font-bold hover:bg-primary/90 transition-colors w-full text-center">
              العودة للرئيسية
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
