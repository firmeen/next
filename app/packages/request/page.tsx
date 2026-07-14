import type { Metadata } from "next";

import PackageRequestForm from "./PackageRequestForm";

export const metadata: Metadata = {
  title: "Package Filter Request | Dhipaya Insurance Intelligence",
  description:
    "แบบฟอร์มสำหรับระบุขอบเขตการค้นหาและขอข้อมูล Package เพื่อส่งให้ Admin ตรวจสอบและกำหนดรูปแบบข้อมูล",
};

export default function PackageRequestPage() {
  return <PackageRequestForm />;
}