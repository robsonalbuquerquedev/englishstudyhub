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
    /** Quantidade de lições do módulo. Só preencha se o número for real. */
    lessonsCount?: number;
    /** Tempo estimado de estudo, ex.: "2 h". Opcional. */
    duration?: string;
}