import { Plus } from "lucide-react";
import { SidebarHeaderProps } from "../../../lib/types";

export function SidebarHeader({ title }: SidebarHeaderProps) {
  return (
    <div className="sidebar-header">
      <div className="flex items-center justify-between">
        <h2 className="sidebar-header-title">{title}</h2>
        <button className="sidebar-header-button">
          <Plus className="sidebar-header-icon" />
        </button>
      </div>
    </div>
  );
}