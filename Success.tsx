import { Link, useParams } from "wouter";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ClipboardCopy, ArrowRight, QrCode, Clock } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { QRCodeSVG } from "qrcode.react";
import { useQuery } from "@tanstack/react-query";

export default function Success() {
  const { number } = useParams();
  const { toast } = useToast();

  const { data: request } = useQuery({
    queryKey: ["/api/requests/track", number],
    queryFn: async () => {
      const res = await fetch(`/api/requests/track/${number}`);
      if (!res.ok) throw new Error("لم يتم العثور على الطلب");
      return res.json();
    },
    enabled: !!number,
  });

  const trackingUrl = `${window.location.origin}/track?number=${number}`;

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: "تم النسخ",
      description: "تم نسخ رقم المتابعة إلى الحافظة",
    });
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <Card className="w-full max-w-lg p-8 md:p-12 text-center space-y-8 animate-in fade-in zoom-in duration-500 border-none shadow-none bg-transparent">
        <div className="space-y-4">
          <h3 className="text-3xl font-bold text-primary font-display">تم استلام طلبك بنجاح</h3>
          <p className="text-destructive font-bold text-xl animate-pulse">
            يجب الاحتفاظ برقم المتابعة أو تصوير الباركود أدناه
          </p>
        </div>
        
        <div className="flex flex-col items-center gap-6">
          <div className="bg-card p-4 rounded-2xl shadow-xl border-2 border-primary/10">
            <QRCodeSVG value={trackingUrl} size={180} />
            <p className="text-xs text-muted-foreground mt-2 font-bold">امسح الكود للمتابعة فوراً</p>
          </div>

          <div className="bg-muted/50 p-6 rounded-2xl flex items-center justify-center gap-4 border-2 border-dashed border-primary/30 w-full">
            <span className="text-4xl font-mono font-bold tracking-widest text-primary">{number}</span>
            <Button variant="ghost" size="icon" className="h-10 w-10" onClick={() => copyToClipboard(number || "")}>
              <ClipboardCopy className="h-5 w-5" />
            </Button>
          </div>

          {request?.queuePosition !== undefined && request.queuePosition > 0 && (
            <div className="bg-primary/5 border border-primary/10 rounded-xl p-4 w-full animate-in fade-in slide-in-from-top-4 duration-700">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-primary">ترتيب طلبك الحالي</p>
                  <p className="text-lg font-bold">يوجد أمامك <span className="text-primary text-2xl mx-1">{request.queuePosition}</span> طلب جاري العمل عليه</p>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="pt-4 space-y-4">
          <Link href="/">
            <Button className="w-full h-12 text-lg font-bold gap-2">
              <ArrowRight className="h-5 w-5" />
              العودة للرئيسية
            </Button>
          </Link>
        </div>
      </Card>
    </div>
  );
}
