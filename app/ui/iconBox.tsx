import { LucideIcon } from "lucide-react";
import styles from "@/app/ui/icon_box.module.css";

type IconProps = {
  icon: LucideIcon;
};

export function IconBox({ icon: Icon }: IconProps) {
  return (
    <div className={styles.iconBox}>
      <Icon className={styles.icon} />
    </div>
  );
}