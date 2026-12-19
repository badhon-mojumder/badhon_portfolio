import { ArrowLeftRight, MonitorSmartphone, PanelsTopLeft, SlidersHorizontal, Workflow, type LucideIcon } from "lucide-react";

export type Skill = [name: string, icon: string | LucideIcon, color: string];

export const categories: Record<string, Skill[]> = {
  Languages: [
    ["Dart", "dart", "#0175c2"],
    ["C", "c", "#659ad2"],
    ["C++", "c-plusplus", "#00599c"],
  ],
  "Mobile Development": [
    ["Flutter", "flutter-icon", "#15bafa"],
    ["Cross-Platform Development", MonitorSmartphone, "#168ae4"],
    ["Responsive UI", PanelsTopLeft, "#8b5cf6"],
    ["Google Maps", "google-maps", "#34a853"],
  ],
  "State Management": [
    ["Provider", Workflow, "#00a6af"],
  ],
  "Backend & Database": [
    ["Firebase", "firebase-icon", "#ff9100"],
    ["REST API", ArrowLeftRight, "#ea6241"],
    ["SQLite", "sqlite", "#209cdc"],
    ["MySQL", "mysql-icon", "#00758f"],
    ["SharedPreferences", SlidersHorizontal, "#4f7ee8"],
  ],
  Tools: [
    ["Android Studio", "androidstudio", "#3ddc84"],
    ["Postman", "postman-icon", "#ff6c37"],
    ["Git", "git-icon", "#f05032"],
    ["GitHub", "github-icon", "#8a89a6"],
    ["VS Code", "visual-studio-code", "#007acc"],
  ],
};
