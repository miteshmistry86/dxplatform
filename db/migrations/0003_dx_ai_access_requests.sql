CREATE TYPE "public"."access_request_status" AS ENUM('new', 'contacted', 'approved', 'declined');--> statement-breakpoint
CREATE TABLE "access_requests" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"name" text NOT NULL,
	"email" text NOT NULL,
	"company" text NOT NULL,
	"job_title" text,
	"team_size" text,
	"interests" text[] DEFAULT '{}' NOT NULL,
	"message" text,
	"consent_at" timestamp with time zone NOT NULL,
	"status" "access_request_status" DEFAULT 'new' NOT NULL,
	"owner_notes" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE INDEX "access_requests_status_idx" ON "access_requests" USING btree ("status");--> statement-breakpoint

-- Same lock-down as 0001 / 0002: RLS on with no policies, and the Supabase Data API roles
-- revoked, so the table is only reachable through the apps' server-side connection.
ALTER TABLE "access_requests" ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
DO $$
BEGIN
  IF EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'anon') THEN
    EXECUTE 'REVOKE ALL ON TABLE public.access_requests FROM anon, authenticated';
  END IF;
END $$;
