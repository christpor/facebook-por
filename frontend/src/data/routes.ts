export type RouteStatus = "reconstruction-shell" | "auth-shell" | "alias";

export interface RouteRecord {
  path: string;
  label: string;
  status: RouteStatus;
  section: "public" | "app" | "alias";
}

export const ROUTES: RouteRecord[] = [
  { path: "/", label: "Home", status: "reconstruction-shell", section: "public" },
  { path: "/login", label: "Log in", status: "reconstruction-shell", section: "public" },
  { path: "/reg", label: "Create account", status: "reconstruction-shell", section: "public" },
  { path: "/recover", label: "Forgot password", status: "reconstruction-shell", section: "public" },
  { path: "/help", label: "Help Center", status: "reconstruction-shell", section: "public" },
  { path: "/help/[slug]", label: "Help article", status: "reconstruction-shell", section: "public" },
  { path: "/privacy", label: "Privacy Policy", status: "reconstruction-shell", section: "public" },
  { path: "/policies", label: "Policies", status: "reconstruction-shell", section: "public" },
  { path: "/policies/[slug]", label: "Policy", status: "reconstruction-shell", section: "public" },
  { path: "/terms", label: "Terms", status: "reconstruction-shell", section: "public" },
  { path: "/feed", label: "Feed", status: "auth-shell", section: "app" },
  { path: "/watch", label: "Watch", status: "auth-shell", section: "app" },
  { path: "/marketplace", label: "Marketplace", status: "auth-shell", section: "app" },
  { path: "/groups", label: "Groups", status: "auth-shell", section: "app" },
  { path: "/groups/[id]", label: "Group", status: "auth-shell", section: "app" },
  { path: "/profile/[username]", label: "Profile", status: "auth-shell", section: "app" },
  { path: "/friends", label: "Friends", status: "auth-shell", section: "app" },
  { path: "/messages", label: "Messenger", status: "auth-shell", section: "app" },
  { path: "/messages/[thread]", label: "Conversation", status: "auth-shell", section: "app" },
  { path: "/notifications", label: "Notifications", status: "auth-shell", section: "app" },
  { path: "/search", label: "Search", status: "auth-shell", section: "app" },
  { path: "/bookmarks", label: "Saved", status: "auth-shell", section: "app" },
  { path: "/events", label: "Events", status: "auth-shell", section: "app" },
  { path: "/pages/[username]", label: "Page", status: "auth-shell", section: "app" },
  { path: "/gaming", label: "Gaming", status: "auth-shell", section: "app" },
  { path: "/stories", label: "Stories", status: "auth-shell", section: "app" },
  { path: "/reels", label: "Reels", status: "auth-shell", section: "app" },
  { path: "/settings", label: "Settings", status: "auth-shell", section: "app" },
  { path: "/settings/[section]", label: "Settings section", status: "auth-shell", section: "app" },
  { path: "/home", label: "Home alias", status: "alias", section: "alias" },
  { path: "/me", label: "Profile alias", status: "alias", section: "alias" }
];

export const PUBLIC_ROUTES = ROUTES.filter((r) => r.section === "public");
export const APP_ROUTES = ROUTES.filter((r) => r.section === "app");
