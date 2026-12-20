export type ModuleLevel = "basico" | "intermediario" | "avancado";

export type ModuleIcon =
  | "user"
  | "users"
  | "clock"
  | "utensils"
  | "plane"
  | "newspaper"
  | "globe"
  | "trophy"
  | "film"
  | "messageSquare"
  | "briefcase"
  | "calendar"
  | "cloudSun"
  | "messageCircle"
  | "compass";

export interface ModuleItem {
    title: string;
    link: string;
    level: ModuleLevel;
    icon: ModuleIcon;
    /** Resumo curto do que o módulo ensina, exibido nos cards. */
    description?: string;
    /** Quantidade de tópicos do módulo. Preenchida automaticamente a partir de moduleTopics.ts. */
    lessonsCount?: number;
    /** Tempo estimado de estudo, ex.: "2 h". Opcional. */
    duration?: string;
}