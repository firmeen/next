import type { Metadata } from "next";

import backgroundLogin from "../../assets/background_login.jpg";
import PackageLogin from "./PackageLogin";

export const metadata: Metadata = {
  title: "Login | Dhipaya Intelligence",
  description:
    "เข้าสู่ระบบ Dhipaya Insurance Intelligence เพื่อใช้งาน Company Linkage และ Package Request",
};

export default function PackageLoginPage() {
  return <PackageLogin backgroundUrl={backgroundLogin.src} />;
}