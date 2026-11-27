import { notFound } from "next/navigation";
import { AuthPage } from "@/features/auth/auth-page";
import { PortalPage } from "@/features/portals/portal-page";
import { ReservationPage } from "@/features/reservations/reservation-page";
import { routes } from "@/lib/routes";

export function StaticRoutePage({ path }: { path: string }) {
  const route = routes.find((item) => item.path === path);
  if (!route) notFound();

  if (route.path === "/login" || route.path === "/register" || route.path === "/recoverPassword") {
    const kind =
      route.path === "/login" ? "login" : route.path === "/register" ? "register" : "recover";
    return <AuthPage kind={kind} />;
  }

  if (route.path === "/reservar") return <ReservationPage />;
  return <PortalPage route={route} />;
}
