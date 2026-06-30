export type AdminGIGSColumn = {
  id: string;
  band_name: string;
  contact_name: string;
  contact_phone: string;
  registration_date: Date;
};

export type MemberGIGSDetail = {
  fullname: string;
  nrp: string;
  departemen: string;
  position: string;
  ktm: string;
};

export type AdminDetailGIGSType = Omit<AdminGIGSColumn, 'registration_date'> & {
  band_picture: string;
  email: string;
  leader: MemberGIGSDetail;
  members: MemberGIGSDetail[];
};
