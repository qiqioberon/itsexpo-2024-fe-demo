export type LinkShortenerResponse = {
  id: string;
  slug: string;
  redirect: string;
};

export type LinkShortenerRequest = {
  slug: string;
  redirect: string;
};
