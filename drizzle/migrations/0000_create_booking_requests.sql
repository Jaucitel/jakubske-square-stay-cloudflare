CREATE TABLE public.booking_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  apartment_slug TEXT NOT NULL CHECK (apartment_slug IN ('namesti', 'rodinny', 'v-podkrovi')),
  check_in DATE NOT NULL,
  check_out DATE NOT NULL,
  guest_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  guests SMALLINT NOT NULL CHECK (guests BETWEEN 1 AND 4),
  note TEXT,
  status TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'confirmed', 'declined')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  CONSTRAINT booking_requests_dates_valid CHECK (check_out > check_in)
);

GRANT ALL ON public.booking_requests TO service_role;

ALTER TABLE public.booking_requests ENABLE ROW LEVEL SECURITY;

CREATE INDEX booking_requests_apartment_dates_idx ON public.booking_requests (apartment_slug, check_in, check_out);