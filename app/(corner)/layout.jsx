// 新站所有页面共用的外壳：样式和跨页面常驻的分镜幕布。/action/ 漫画页不在这个路由组里。
import "@/app/corner.css";
import CornerShell from "@/components/corner/CornerShell";

export default function CornerLayout({ children }) {
  return <CornerShell>{children}</CornerShell>;
}
