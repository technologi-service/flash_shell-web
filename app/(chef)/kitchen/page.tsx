import type { Metadata } from "next";
import { getKdsOrders } from "@/lib/api/kds";
import { KdsBoard } from "./_components/kds-board";

export const metadata: Metadata = {
  title: "Cocina KDS - FlashShell",
};

export default async function KitchenPage() {
  const initialOrders = await getKdsOrders();

  return <KdsBoard initialOrders={initialOrders} />;
}
