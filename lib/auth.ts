export const ADMIN_SESSION_COOKIE = "admin-session";
export const ADMIN_SESSION_VALUE = "authenticated";

export function isValidAdminCredentials(
  email: string,
  password: string,
): boolean {
  const adminEmail = process.env.ADMIN_EMAIL ?? "admin@devblog.com";
  const adminPassword = process.env.ADMIN_PASSWORD ?? "admin@123";

  return email === adminEmail && password === adminPassword;
}
