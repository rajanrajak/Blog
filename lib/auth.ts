export const ADMIN_SESSION_COOKIE = "admin-session";
export const ADMIN_SESSION_VALUE = "authenticated";
export const ADMIN_TAB_SESSION_KEY = "devblog-admin-tab";
export const ADMIN_LOGIN_AT_KEY = "devblog-admin-login-at";
export const ADMIN_LAST_HIDE_KEY = "devblog-admin-last-hide";
export const ADMIN_REFRESHING_KEY = "devblog-admin-refreshing";

export function isValidAdminCredentials(
  email: string,
  password: string,
): boolean {
  const adminEmail = process.env.ADMIN_EMAIL ?? "admin@devblog.com";
  const adminPassword = process.env.ADMIN_PASSWORD ?? "admin@123";

  return email === adminEmail && password === adminPassword;
}
