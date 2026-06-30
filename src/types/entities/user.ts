export type User = {
  id: string;
  username: string;
  email: string;
  role: 'admin' | 'user';
  events: {
    gigs: boolean;
  };
};

export type withToken = {
  token: string;
};
