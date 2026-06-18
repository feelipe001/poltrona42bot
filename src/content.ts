import {
  BadgeCheck,
  Bot,
  Clapperboard,
  Crown,
  Film,
  Headphones,
  MonitorPlay,
  PlayCircle,
  Smartphone,
  Sparkles,
  Star,
  TabletSmartphone,
  Tv,
  Zap
} from "lucide-react";

export const fallbackPosters = [
  "https://image.tmdb.org/t/p/w342/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
  "https://image.tmdb.org/t/p/w342/8UlWHLMpgZm9bx6QYh0NFoq67TZ.jpg",
  "https://image.tmdb.org/t/p/w342/rTh4K5uw9HypmpGslcKd4QfHl93.jpg",
  "https://image.tmdb.org/t/p/w342/9Gtg2DzBhmYamXBS1hKAhiwbBKS.jpg",
  "https://image.tmdb.org/t/p/w342/6DrHO1jr3qVrViUO6s6kFiAGM7.jpg",
  "https://image.tmdb.org/t/p/w342/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg",
  "https://image.tmdb.org/t/p/w342/1g0dhYtq4irTY1GPXvft6k4YLjm.jpg",
  "https://image.tmdb.org/t/p/w342/74xTEgt7R36Fpooo50r9T25onhq.jpg",
  "https://image.tmdb.org/t/p/w342/5P8SmMzSNYikXpxil6BYzJ16611.jpg",
  "https://image.tmdb.org/t/p/w342/5GA3vV1aWWHTSDO5eno8V5zDo8r.jpg",
  "https://image.tmdb.org/t/p/w342/2CAL2433ZeIihfX1Hb2139CX0pW.jpg",
  "https://image.tmdb.org/t/p/w342/4q2hz2m8hubgvijz8Ez0T2Os2Yv.jpg"
];

export const backdropImages = [
  "https://image.tmdb.org/t/p/w1280/9n2tJBplPbgR2ca05hS5CKXwP2c.jpg",
  "https://image.tmdb.org/t/p/w1280/628Dep6AxEtDxjZoGP78TsOxYbK.jpg",
  "https://image.tmdb.org/t/p/w1280/1X7vow16X7CnCoexXh4H4F2yDJv.jpg"
];

export const steps = [
  { title: "Entre no Telegram", text: "Acesse o canal oficial e receba o caminho mais rápido para começar.", icon: Bot },
  { title: "Escolha o conteúdo", text: "Encontre filmes, séries e animes atualizados todos os dias.", icon: Clapperboard },
  { title: "Assista imediatamente", text: "Dê play em segundos no celular, TV ou computador.", icon: PlayCircle }
];

export const benefits = [
  { title: "Sem anúncios", icon: Zap },
  { title: "Atualizações diárias", icon: Sparkles },
  { title: "Filmes", icon: Film },
  { title: "Séries", icon: Clapperboard },
  { title: "Animes", icon: Star },
  { title: "Smart TV", icon: Tv },
  { title: "Android", icon: Smartphone },
  { title: "iPhone", icon: TabletSmartphone },
  { title: "PC", icon: MonitorPlay },
  { title: "Qualidade HD", icon: BadgeCheck },
  { title: "Suporte", icon: Headphones }
];

export const categories = [
  { title: "Filmes", image: "https://image.tmdb.org/t/p/w780/628Dep6AxEtDxjZoGP78TsOxYbK.jpg" },
  { title: "Séries", image: "https://image.tmdb.org/t/p/w780/9n2tJBplPbgR2ca05hS5CKXwP2c.jpg" },
  { title: "Animes", image: "https://image.tmdb.org/t/p/w780/7h6TqPB3ESmjuVbxCxAeB1c9OB1.jpg" },
  { title: "Infantil", image: "https://image.tmdb.org/t/p/w780/8rpDcsfLJypbO6vREc0547VKqEv.jpg" },
  { title: "TV", image: "https://image.tmdb.org/t/p/w780/rIe3PnM6S7IBUmvNwDkBMX0i9EZ.jpg" },
  { title: "Documentários", image: "https://image.tmdb.org/t/p/w780/uDgy6hyPd82kOHh6I95FLtLnj6p.jpg" }
];

export const plans = [
  {
    label: "Telegram",
    title: "Assistir pelo Telegram",
    price: "R$10",
    icon: Smartphone,
    features: ["Telegram", "Filmes", "Séries", "Atualizações diárias", "Celular"],
    button: "QUERO ASSISTIR PELO TELEGRAM",
    href: "https://SEULINKDOBOT"
  },
  {
    label: "MAIS ESCOLHIDO",
    title: "Assistir em qualquer dispositivo",
    price: "R$30",
    icon: Tv,
    featured: true,
    features: ["Telegram", "Smart TV", "Android TV", "TV Box", "Fire TV", "Chromecast", "Android", "iPhone", "PC"],
    button: "QUERO ASSISTIR EM QUALQUER DISPOSITIVO",
    href: "https://SEULINKPAGAMENTO"
  },
  {
    label: "PREMIUM",
    title: "3 Meses",
    price: "R$75",
    icon: Crown,
    premium: true,
    features: ["Economize", "Tudo incluso", "90 dias", "Telegram", "Smart TV", "Android", "iPhone", "PC"],
    button: "QUERO O PREMIUM",
    href: "https://SEULINKPAGAMENTO3MESES"
  }
];

export const faqs = [
  ["Como funciona?", "Você escolhe um plano, recebe o acesso e começa a assistir pelo Telegram ou pelo dispositivo escolhido."],
  ["Preciso instalar algo?", "Para o plano Telegram, basta ter o app instalado. Para outros dispositivos, o acesso é orientado conforme seu aparelho."],
  ["Posso assistir na TV?", "Sim. O plano para qualquer dispositivo inclui Smart TV, Android TV, TV Box, Fire TV e Chromecast."],
  ["Funciona no iPhone?", "Funciona no iPhone, Android, computador e nos dispositivos incluídos no plano escolhido."],
  ["Como recebo acesso?", "Após a confirmação, você recebe as instruções e o acesso diretamente pelo atendimento do serviço."]
];
