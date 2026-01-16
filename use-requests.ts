import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@shared/routes";
import { type CreateRequestInput } from "@shared/schema";

// GET /api/requests
export function useRequests() {
  return useQuery({
    queryKey: [api.requests.list.path],
    queryFn: async () => {
      const res = await fetch(api.requests.list.path, { credentials: "include" });
      if (!res.ok) throw new Error('فشل تحميل الطلبات');
      return api.requests.list.responses[200].parse(await res.json());
    },
  });
}

// GET /api/stats
export function useStats() {
  return useQuery({
    queryKey: [api.requests.getStats.path],
    queryFn: async () => {
      const res = await fetch(api.requests.getStats.path, { credentials: "include" });
      if (!res.ok) throw new Error('فشل تحميل الإحصائيات');
      return api.requests.getStats.responses[200].parse(await res.json());
    },
  });
}

// POST /api/requests
export function useCreateRequest() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: CreateRequestInput) => {
      // Validate with schema first
      const validated = api.requests.create.input.parse(data);
      
      const res = await fetch(api.requests.create.path, {
        method: api.requests.create.method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(validated),
        credentials: "include",
      });

      if (!res.ok) {
        if (res.status === 400) {
          const error = api.requests.create.responses[400].parse(await res.json());
          throw new Error(error.message);
        }
        throw new Error('حدث خطأ أثناء إرسال الطلب');
      }
      
      return api.requests.create.responses[201].parse(await res.json());
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.requests.list.path] });
      queryClient.invalidateQueries({ queryKey: [api.requests.getStats.path] });
    },
  });
}
