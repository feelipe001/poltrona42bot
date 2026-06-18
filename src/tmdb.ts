export type MediaItem = {
  id: number;
  title: string;
  poster: string;
  backdrop: string;
  rating: string;
  year: string;
};

type TmdbResult = {
  id: number;
  title?: string;
  name?: string;
  poster_path?: string;
  backdrop_path?: string;
  vote_average?: number;
  release_date?: string;
  first_air_date?: string;
};

const API_KEY = "674f80dffb5bc79391154b02a822fec8";
const BASE_URL = "https://api.themoviedb.org/3";
const IMAGE_URL = "https://image.tmdb.org/t/p";

export const posterUrl = (path?: string, size = "w342") =>
  path ? `${IMAGE_URL}/${size}${path}` : "/favicon.svg";

export const backdropUrl = (path?: string, size = "w1280") =>
  path ? `${IMAGE_URL}/${size}${path}` : "/og-poltrona-42.svg";

const mapItem = (item: TmdbResult): MediaItem => ({
  id: item.id,
  title: item.title || item.name || "Título indisponível",
  poster: posterUrl(item.poster_path),
  backdrop: backdropUrl(item.backdrop_path),
  rating: item.vote_average ? item.vote_average.toFixed(1) : "8.8",
  year: (item.release_date || item.first_air_date || "2026").slice(0, 4)
});

async function get(path: string): Promise<MediaItem[]> {
  const separator = path.includes("?") ? "&" : "?";
  const response = await fetch(`${BASE_URL}${path}${separator}api_key=${API_KEY}&language=pt-BR&region=BR`);

  if (!response.ok) {
    throw new Error("Não foi possível carregar o catálogo.");
  }

  const data = (await response.json()) as { results: TmdbResult[] };
  return data.results.filter((item) => item.poster_path).map(mapItem);
}

export const catalogRequests = [
  { title: "Em alta agora", path: "/trending/all/week", reverse: false },
  { title: "Filmes populares", path: "/movie/popular", reverse: true },
  { title: "Séries populares", path: "/tv/popular", reverse: false },
  { title: "Nos cinemas", path: "/movie/now_playing", reverse: true },
  { title: "Mais bem avaliados", path: "/movie/top_rated", reverse: false },
  { title: "Próximas estreias", path: "/movie/upcoming", reverse: true },
  { title: "Animes", path: "/discover/tv?with_keywords=210024|287501&sort_by=popularity.desc", reverse: false }
];

export async function loadCatalog() {
  const settled = await Promise.allSettled(
    catalogRequests.map(async (request) => ({
      ...request,
      items: await get(request.path)
    }))
  );

  return settled
    .filter((result): result is PromiseFulfilledResult<{ title: string; path: string; reverse: boolean; items: MediaItem[] }> => result.status === "fulfilled")
    .map((result) => result.value);
}
