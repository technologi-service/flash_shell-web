"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { formatPrice } from "@/lib/utils";
import { useToast } from "@/components/ui/toast";
import type { CashflowReport as CashflowData } from "@/lib/types";

export function CashflowReport() {
  const { toast } = useToast();
  const [from, setFrom] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() - 30);
    return d.toISOString().split("T")[0];
  });
  const [to, setTo] = useState(() => new Date().toISOString().split("T")[0]);
  const [report, setReport] = useState<CashflowData | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleFetch() {
    setLoading(true);
    try {
      const res = await fetch(
        `/api/proxy/control/reports/cashflow?from=${from}&to=${to}`,
      );

      if (!res.ok) {
        const err = await res.json();
        toast(err.message ?? "Error al obtener reporte", "error");
        return;
      }

      const data: CashflowData = await res.json();
      setReport(data);
    } catch {
      toast("Error de conexión", "error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Card>
      <div className="mb-4 flex flex-wrap items-end gap-3">
        <Input
          id="from"
          label="Desde"
          type="date"
          value={from}
          onChange={(e) => setFrom(e.target.value)}
        />
        <Input
          id="to"
          label="Hasta"
          type="date"
          value={to}
          onChange={(e) => setTo(e.target.value)}
        />
        <Button onClick={handleFetch} disabled={loading}>
          {loading ? "Cargando..." : "Generar"}
        </Button>
      </div>

      {report && (
        <div className="grid grid-cols-2 gap-4 border-t border-zinc-200 pt-4 dark:border-zinc-700">
          <div className="rounded-lg bg-zinc-50 p-4 dark:bg-zinc-800">
            <p className="text-sm text-zinc-500 dark:text-zinc-400">
              Ingresos totales
            </p>
            <p className="text-2xl font-bold text-green-600">
              {formatPrice(report.totalRevenue)}
            </p>
          </div>
          <div className="rounded-lg bg-zinc-50 p-4 dark:bg-zinc-800">
            <p className="text-sm text-zinc-500 dark:text-zinc-400">
              Órdenes completadas
            </p>
            <p className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">
              {report.orderCount}
            </p>
          </div>
        </div>
      )}
    </Card>
  );
}
