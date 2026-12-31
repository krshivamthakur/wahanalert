-- NetCall WebRTC Calling Tables & RLS (for Supabase PostgreSQL)

CREATE TABLE IF NOT EXISTS public.calls (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  caller_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  receiver_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  call_type TEXT NOT NULL CHECK (call_type IN ('audio', 'video')),
  status TEXT NOT NULL DEFAULT 'ringing' CHECK (status IN ('ringing', 'accepted', 'rejected', 'missed', 'ended', 'cancelled')),
  sdp_offer JSONB,
  sdp_answer JSONB,
  started_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  answered_at TIMESTAMPTZ,
  ended_at TIMESTAMPTZ,
  duration INTEGER NOT NULL DEFAULT 0
);

CREATE INDEX IF NOT EXISTS calls_caller_idx ON public.calls (caller_id, started_at DESC);
CREATE INDEX IF NOT EXISTS calls_receiver_idx ON public.calls (receiver_id, started_at DESC);

CREATE TABLE IF NOT EXISTS public.call_participants (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  call_id UUID NOT NULL REFERENCES public.calls(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  joined_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  left_at TIMESTAMPTZ
);

CREATE TABLE IF NOT EXISTS public.ice_candidates (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  call_id UUID NOT NULL REFERENCES public.calls(id) ON DELETE CASCADE,
  sender_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  candidate JSONB NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS ice_candidates_call_idx ON public.ice_candidates (call_id, created_at ASC);

ALTER TABLE public.calls ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.call_participants ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ice_candidates ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Participants can read own calls" ON public.calls
  FOR SELECT USING (auth.uid() = caller_id OR auth.uid() = receiver_id);

CREATE POLICY "Caller can create call" ON public.calls
  FOR INSERT WITH CHECK (auth.uid() = caller_id);

CREATE POLICY "Participants can update call" ON public.calls
  FOR UPDATE USING (auth.uid() = caller_id OR auth.uid() = receiver_id);

CREATE POLICY "Participants can manage ice candidates" ON public.ice_candidates
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM public.calls c
      WHERE c.id = call_id AND (c.caller_id = auth.uid() OR c.receiver_id = auth.uid())
    )
  );
