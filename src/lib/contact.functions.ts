import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

export const contactSchema = z.object({
  full_name: z.string().trim().min(1, "Please enter your name").max(100),
  phone: z.string().trim().max(30).optional().default(""),
  email: z.string().trim().email("Please enter a valid email").max(255),
  message: z.string().trim().min(1, "Please enter a message").max(2000),
  website: z.string().max(0).optional(), // honeypot
});

export const submitContact = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => contactSchema.parse(d))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    // basic rate limit: max 3 per email per hour
    const since = new Date(Date.now() - 3600_000).toISOString();
    const { count } = await supabaseAdmin
      .from("contact_submissions")
      .select("id", { count: "exact", head: true })
      .eq("email", data.email)
      .gte("created_at", since);
    if ((count ?? 0) >= 3) throw new Error("Too many messages. Please try again later or call us.");
    const { error } = await supabaseAdmin.from("contact_submissions").insert({
      full_name: data.full_name,
      phone: data.phone || null,
      email: data.email,
      message: data.message,
    });
    if (error) throw new Error("Could not send your inquiry. Please try again.");
    return { ok: true };
  });
