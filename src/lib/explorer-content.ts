import type { Locale } from "./i18n";

export type ExplorerLabels = {
  home: string;
  viewAll: string;
  viewsNav: string;
  moreNav: string;
  /** `{user}` is replaced with the GitHub login. */
  openProfile: string;
};

export const explorerLabels: Record<Locale, ExplorerLabels> = {
  ru: { home: "Главная", viewAll: "Показать всех", viewsNav: "Разделы сети", moreNav: "Ещё", openProfile: "Открыть {user} на GitHub" },
  id: { home: "Beranda", viewAll: "Lihat semua", viewsNav: "Tampilan jaringan", moreNav: "Lainnya", openProfile: "Buka {user} di GitHub" },
  en: { home: "Home", viewAll: "View all", viewsNav: "Network views", moreNav: "More", openProfile: "Open {user} on GitHub" },
  de: { home: "Start", viewAll: "Alle anzeigen", viewsNav: "Netzwerkansichten", moreNav: "Mehr", openProfile: "{user} auf GitHub öffnen" },
  fr: { home: "Accueil", viewAll: "Tout voir", viewsNav: "Vues du réseau", moreNav: "Plus", openProfile: "Ouvrir {user} sur GitHub" },
  es: { home: "Inicio", viewAll: "Ver todo", viewsNav: "Vistas de la red", moreNav: "Más", openProfile: "Abrir {user} en GitHub" },
  it: { home: "Home", viewAll: "Vedi tutti", viewsNav: "Viste della rete", moreNav: "Altro", openProfile: "Apri {user} su GitHub" },
  pt: { home: "Início", viewAll: "Ver todos", viewsNav: "Visões da rede", moreNav: "Mais", openProfile: "Abrir {user} no GitHub" },
  nl: { home: "Home", viewAll: "Alles bekijken", viewsNav: "Netwerkweergaven", moreNav: "Meer", openProfile: "{user} openen op GitHub" },
  pl: { home: "Start", viewAll: "Zobacz wszystkie", viewsNav: "Widoki sieci", moreNav: "Więcej", openProfile: "Otwórz {user} na GitHubie" },
  da: { home: "Hjem", viewAll: "Se alle", viewsNav: "Netværksvisninger", moreNav: "Mere", openProfile: "Åbn {user} på GitHub" },
  sv: { home: "Hem", viewAll: "Visa alla", viewsNav: "Nätverksvyer", moreNav: "Mer", openProfile: "Öppna {user} på GitHub" },
  no: { home: "Hjem", viewAll: "Se alle", viewsNav: "Nettverksvisninger", moreNav: "Mer", openProfile: "Åpne {user} på GitHub" },
  cs: { home: "Domů", viewAll: "Zobrazit vše", viewsNav: "Zobrazení sítě", moreNav: "Další", openProfile: "Otevřít {user} na GitHubu" },
  hu: { home: "Kezdőlap", viewAll: "Összes", viewsNav: "Hálózati nézetek", moreNav: "Továbbiak", openProfile: "{user} megnyitása a GitHubon" },
  tr: { home: "Ana sayfa", viewAll: "Tümünü gör", viewsNav: "Ağ görünümleri", moreNav: "Daha fazla", openProfile: "{user} profilini GitHub'da aç" },
  uk: { home: "Головна", viewAll: "Переглянути всі", viewsNav: "Перегляди мережі", moreNav: "Більше", openProfile: "Відкрити {user} на GitHub" },
  zh: { home: "首页", viewAll: "查看全部", viewsNav: "网络视图", moreNav: "更多", openProfile: "在 GitHub 上打开 {user}" },
  ja: { home: "ホーム", viewAll: "すべて表示", viewsNav: "ネットワーク表示", moreNav: "その他", openProfile: "GitHub で {user} を開く" },
  ko: { home: "홈", viewAll: "모두 보기", viewsNav: "네트워크 보기", moreNav: "더 보기", openProfile: "GitHub에서 {user} 열기" },
  he: { home: "בית", viewAll: "הצג הכול", viewsNav: "תצוגות רשת", moreNav: "עוד", openProfile: "פתיחת {user} ב-GitHub" },
  ar: { home: "الرئيسية", viewAll: "عرض الكل", viewsNav: "طرق عرض الشبكة", moreNav: "المزيد", openProfile: "فتح {user} على GitHub" },
};

export function withUser(template: string, user: string) {
  return template.replace("{user}", user);
}
