CREATE TYPE "public"."data_request_status" AS ENUM('new', 'in_progress', 'completed', 'rejected');--> statement-breakpoint
CREATE TYPE "public"."data_request_type" AS ENUM('access', 'correction', 'deletion', 'restriction_objection', 'other');--> statement-breakpoint
CREATE TABLE "data_requests" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"name" text NOT NULL,
	"email" text NOT NULL,
	"request_type" "data_request_type" NOT NULL,
	"details" text,
	"status" "data_request_status" DEFAULT 'new' NOT NULL,
	"owner_notes" text,
	"resolved_at" timestamp with time zone,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE INDEX "data_requests_status_idx" ON "data_requests" USING btree ("status");--> statement-breakpoint

-- Same lock-down as 0001: RLS on with no policies, and the Supabase Data API roles
-- revoked, so the table is only reachable through the apps' server-side connection.
-- (Supabase's default privileges would otherwise grant anon/authenticated on new tables.)
ALTER TABLE "data_requests" ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
DO $$
BEGIN
  IF EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'anon') THEN
    EXECUTE 'REVOKE ALL ON TABLE public.data_requests FROM anon, authenticated';
  END IF;
END $$;
