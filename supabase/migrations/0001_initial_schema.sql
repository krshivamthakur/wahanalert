-- WahanAlert Initial Database Schema
-- PostgreSQL + PostGIS + Row Level Security (RLS)

-- 1. Extensions
CREATE EXTENSION IF NOT EXISTS "pgcrypto";
CREATE EXTENSION IF NOT EXISTS "postgis";

-- 2. Custom Types / Enums
DO $$ BEGIN
  CREATE TYPE public.user_role AS ENUM ('guest', 'user', 'moderator', 'admin', 'authority');
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
  CREATE TYPE public.report_type AS ENUM ('emergency', 'civic');
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
  CREATE TYPE public.alert_severity AS ENUM ('low', 'medium', 'high', 'critical');
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
  CREATE TYPE public.alert_status AS ENUM ('pending', 'verified', 'in_progress', 'resolved', 'rejected', 'expired');
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

-- 3. Profiles
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT,
  phone TEXT,
  city TEXT NOT NULL DEFAULT 'Patna',
  role public.user_role NOT NULL DEFAULT 'user',
  is_active BOOLEAN NOT NULL DEFAULT true,
  is_verified BOOLEAN NOT NULL DEFAULT false,
  notification_radius_km INTEGER NOT NULL DEFAULT 5 CHECK (notification_radius_km BETWEEN 1 AND 50),
  notifications_enabled BOOLEAN NOT NULL DEFAULT true,
  last_known_lat DOUBLE PRECISION CHECK (last_known_lat BETWEEN -90 AND 90),
  last_known_lng DOUBLE PRECISION CHECK (last_known_lng BETWEEN -180 AND 180),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 4. Alert Categories
CREATE TABLE IF NOT EXISTS public.alert_categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  description TEXT,
  default_report_type public.report_type NOT NULL DEFAULT 'civic',
  icon_name TEXT NOT NULL DEFAULT 'alert-triangle',
  color_hex TEXT NOT NULL DEFAULT '#dc2626',
  is_active BOOLEAN NOT NULL DEFAULT true,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 5. Alerts
CREATE TABLE IF NOT EXISTS public.alerts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  reference_code TEXT UNIQUE NOT NULL DEFAULT ('WA-' || UPPER(SUBSTRING(REPLACE(gen_random_uuid()::TEXT, '-', ''), 1, 8))),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  category_id UUID NOT NULL REFERENCES public.alert_categories(id),
  report_type public.report_type NOT NULL,
  title TEXT NOT NULL CHECK (char_length(title) BETWEEN 5 AND 140),
  description TEXT NOT NULL CHECK (char_length(description) BETWEEN 10 AND 2000),
  latitude DOUBLE PRECISION NOT NULL CHECK (latitude BETWEEN -90 AND 90),
  longitude DOUBLE PRECISION NOT NULL CHECK (longitude BETWEEN -180 AND 180),
  geo_location GEOGRAPHY(Point, 4326),
  location TEXT NOT NULL CHECK (char_length(location) BETWEEN 3 AND 300),
  city TEXT NOT NULL DEFAULT 'Patna',
  severity public.alert_severity NOT NULL DEFAULT 'medium',
  status public.alert_status NOT NULL DEFAULT 'pending',
  is_verified BOOLEAN NOT NULL DEFAULT false,
  vehicle_details TEXT,
  incident_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  expires_at TIMESTAMPTZ,
  rejection_reason TEXT,
  confirmation_count INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS alerts_geo_idx ON public.alerts USING GIST (geo_location);
CREATE INDEX IF NOT EXISTS alerts_status_idx ON public.alerts (status);
CREATE INDEX IF NOT EXISTS alerts_category_idx ON public.alerts (category_id);
CREATE INDEX IF NOT EXISTS alerts_user_idx ON public.alerts (user_id);
CREATE INDEX IF NOT EXISTS alerts_created_idx ON public.alerts (created_at DESC);

-- 6. Alert Media
CREATE TABLE IF NOT EXISTS public.alert_media (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  alert_id UUID NOT NULL REFERENCES public.alerts(id) ON DELETE CASCADE,
  uploaded_by UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  storage_path TEXT NOT NULL,
  media_type TEXT NOT NULL CHECK (media_type IN ('image', 'video')),
  mime_type TEXT NOT NULL,
  file_size_bytes INTEGER NOT NULL CHECK (file_size_bytes > 0 AND file_size_bytes <= 10485760),
  is_sensitive BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 7. Alert Updates (Status history & notes)
CREATE TABLE IF NOT EXISTS public.alert_updates (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  alert_id UUID NOT NULL REFERENCES public.alerts(id) ON DELETE CASCADE,
  actor_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  previous_status public.alert_status,
  new_status public.alert_status NOT NULL,
  note TEXT,
  is_public BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 8. Alert Confirmations
CREATE TABLE IF NOT EXISTS public.alert_confirmations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  alert_id UUID NOT NULL REFERENCES public.alerts(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (alert_id, user_id)
);

-- 9. Notifications
CREATE TABLE IF NOT EXISTS public.notifications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  alert_id UUID REFERENCES public.alerts(id) ON DELETE SET NULL,
  title TEXT NOT NULL,
  body TEXT NOT NULL,
  type TEXT NOT NULL DEFAULT 'nearby_alert',
  is_read BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS notifications_user_idx ON public.notifications (user_id, is_read, created_at DESC);

-- 10. User Devices (Push subscriptions)
CREATE TABLE IF NOT EXISTS public.user_devices (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  platform TEXT NOT NULL CHECK (platform IN ('web', 'android', 'ios')),
  push_token TEXT NOT NULL,
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (user_id, push_token)
);

-- 11. Authority Profiles
CREATE TABLE IF NOT EXISTS public.authority_profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID UNIQUE NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  organization_name TEXT NOT NULL,
  department TEXT NOT NULL,
  city TEXT NOT NULL DEFAULT 'Patna',
  contact_email TEXT,
  is_verified BOOLEAN NOT NULL DEFAULT false,
  verified_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 12. Alert Assignments
CREATE TABLE IF NOT EXISTS public.alert_assignments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  alert_id UUID NOT NULL REFERENCES public.alerts(id) ON DELETE CASCADE,
  authority_id UUID NOT NULL REFERENCES public.authority_profiles(id) ON DELETE CASCADE,
  assigned_by UUID NOT NULL REFERENCES public.profiles(id),
  action_status TEXT NOT NULL DEFAULT 'assigned' CHECK (action_status IN ('assigned', 'acknowledged', 'en_route', 'resolved', 'closed')),
  notes TEXT,
  assigned_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 13. User Reports (Abuse / Misinformation)
CREATE TABLE IF NOT EXISTS public.user_reports (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  alert_id UUID NOT NULL REFERENCES public.alerts(id) ON DELETE CASCADE,
  reporter_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  reason TEXT NOT NULL CHECK (char_length(reason) BETWEEN 5 AND 500),
  status TEXT NOT NULL DEFAULT 'open' CHECK (status IN ('open', 'reviewed', 'dismissed')),
  reviewed_by UUID REFERENCES public.profiles(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (alert_id, reporter_id)
);

-- 14. Audit Logs
CREATE TABLE IF NOT EXISTS public.audit_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  actor_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  action TEXT NOT NULL,
  entity_type TEXT NOT NULL,
  entity_id UUID,
  metadata JSONB DEFAULT '{}'::JSONB,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 15. Functions & Triggers
CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE OR REPLACE FUNCTION public.sync_alert_geo_location()
RETURNS TRIGGER AS $$
BEGIN
  NEW.geo_location = ST_SetSRID(ST_MakePoint(NEW.longitude, NEW.latitude), 4326)::geography;
  IF NEW.status IN ('verified', 'in_progress', 'resolved') THEN
    NEW.is_verified = true;
  ELSIF NEW.status IN ('pending', 'rejected') THEN
    NEW.is_verified = false;
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trg_profiles_updated_at ON public.profiles;
CREATE TRIGGER trg_profiles_updated_at
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

DROP TRIGGER IF EXISTS trg_alerts_updated_at ON public.alerts;
CREATE TRIGGER trg_alerts_updated_at
  BEFORE UPDATE ON public.alerts
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

DROP TRIGGER IF EXISTS trg_alerts_sync_geo ON public.alerts;
CREATE TRIGGER trg_alerts_sync_geo
  BEFORE INSERT OR UPDATE OF latitude, longitude, status ON public.alerts
  FOR EACH ROW EXECUTE FUNCTION public.sync_alert_geo_location();

CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name, phone)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data ->> 'full_name', ''),
    NEW.phone
  )
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Nearby alerts RPC using PostGIS ST_DWithin
CREATE OR REPLACE FUNCTION public.get_nearby_alerts(
  p_lat DOUBLE PRECISION,
  p_lng DOUBLE PRECISION,
  p_radius_meters INTEGER DEFAULT 5000
)
RETURNS TABLE (
  id UUID,
  reference_code TEXT,
  category_id UUID,
  report_type public.report_type,
  title TEXT,
  description TEXT,
  latitude DOUBLE PRECISION,
  longitude DOUBLE PRECISION,
  location TEXT,
  city TEXT,
  severity public.alert_severity,
  status public.alert_status,
  is_verified BOOLEAN,
  confirmation_count INTEGER,
  distance_meters DOUBLE PRECISION,
  created_at TIMESTAMPTZ,
  updated_at TIMESTAMPTZ
) AS $$
BEGIN
  RETURN QUERY
  SELECT
    a.id,
    a.reference_code,
    a.category_id,
    a.report_type,
    a.title,
    a.description,
    a.latitude,
    a.longitude,
    a.location,
    a.city,
    a.severity,
    a.status,
    a.is_verified,
    a.confirmation_count,
    ST_Distance(
      a.geo_location,
      ST_SetSRID(ST_MakePoint(p_lng, p_lat), 4326)::geography
    ) AS distance_meters,
    a.created_at,
    a.updated_at
  FROM public.alerts a
  WHERE a.status IN ('verified', 'in_progress')
    AND a.geo_location IS NOT NULL
    AND ST_DWithin(
      a.geo_location,
      ST_SetSRID(ST_MakePoint(p_lng, p_lat), 4326)::geography,
      p_radius_meters
    )
  ORDER BY distance_meters ASC, a.created_at DESC;
END;
$$ LANGUAGE plpgsql STABLE SECURITY DEFINER;

-- Helper for role checks in RLS
CREATE OR REPLACE FUNCTION public.current_user_role()
RETURNS public.user_role AS $$
  SELECT role FROM public.profiles WHERE id = auth.uid();
$$ LANGUAGE sql STABLE SECURITY DEFINER;

-- 16. Row Level Security (RLS)
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.alert_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.alerts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.alert_media ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.alert_updates ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.alert_confirmations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_devices ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.authority_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.alert_assignments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_reports ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.audit_logs ENABLE ROW LEVEL SECURITY;

-- Profiles policies
CREATE POLICY "Users can view own profile" ON public.profiles
  FOR SELECT USING (auth.uid() = id OR public.current_user_role() IN ('admin', 'moderator'));

CREATE POLICY "Users can update own non-role profile fields" ON public.profiles
  FOR UPDATE USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id AND role = (SELECT role FROM public.profiles WHERE id = auth.uid()));

-- Categories policies
CREATE POLICY "Anyone can view active categories" ON public.alert_categories
  FOR SELECT USING (is_active = true OR public.current_user_role() = 'admin');

CREATE POLICY "Admins manage categories" ON public.alert_categories
  FOR ALL USING (public.current_user_role() = 'admin');

-- Alerts policies
CREATE POLICY "Public can view verified active/resolved alerts" ON public.alerts
  FOR SELECT USING (
    status IN ('verified', 'in_progress', 'resolved')
    OR user_id = auth.uid()
    OR public.current_user_role() IN ('moderator', 'admin')
  );

CREATE POLICY "Authenticated users can create own pending alerts" ON public.alerts
  FOR INSERT WITH CHECK (
    auth.uid() = user_id
    AND status = 'pending'
    AND is_verified = false
  );

CREATE POLICY "Moderators and admins can update alerts" ON public.alerts
  FOR UPDATE USING (public.current_user_role() IN ('moderator', 'admin'));

-- Alert confirmations
CREATE POLICY "Public can read confirmations" ON public.alert_confirmations
  FOR SELECT USING (true);

CREATE POLICY "Authenticated users can confirm" ON public.alert_confirmations
  FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Notifications
CREATE POLICY "Users read own notifications" ON public.notifications
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users update own notifications" ON public.notifications
  FOR UPDATE USING (auth.uid() = user_id);

-- User devices
CREATE POLICY "Users manage own devices" ON public.user_devices
  FOR ALL USING (auth.uid() = user_id);

-- Authority profiles & assignments
CREATE POLICY "Authorities and admins read authority profiles" ON public.authority_profiles
  FOR SELECT USING (user_id = auth.uid() OR public.current_user_role() IN ('admin', 'moderator'));

CREATE POLICY "Authorities read assigned alerts" ON public.alert_assignments
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM public.authority_profiles ap
      WHERE ap.id = authority_id AND ap.user_id = auth.uid() AND ap.is_verified = true
    )
    OR public.current_user_role() IN ('admin', 'moderator')
  );

-- User reports
CREATE POLICY "Users can submit reports" ON public.user_reports
  FOR INSERT WITH CHECK (auth.uid() = reporter_id);

CREATE POLICY "Moderators and admins read user reports" ON public.user_reports
  FOR SELECT USING (reporter_id = auth.uid() OR public.current_user_role() IN ('moderator', 'admin'));

-- Audit logs (read-only for admins/moderators, insert via server/triggers)
CREATE POLICY "Admins read audit logs" ON public.audit_logs
  FOR SELECT USING (public.current_user_role() = 'admin');
