import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.45.0";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const supabaseClient = createClient(
      Deno.env.get("SUPABASE_URL") ?? "",
      Deno.env.get("SUPABASE_ANON_KEY") ?? ""
    );

    // Get the session or user object
    const authHeader = req.headers.get("Authorization")!;
    const token = authHeader.replace("Bearer ", "");
    const { data } = await supabaseClient.auth.getUser(token);
    const user = data.user;

    if (!user) {
      throw new Error("No user found");
    }

    // Get user profile
    const { data: profile, error } = await supabaseClient
      .from("user_profiles")
      .select("*")
      .eq("id", user.id)
      .single();

    if (error) {
      throw error;
    }

    // Check eligibility for program
    const isEligible = profile.role === 'diagnosed' && profile.diagnosed_headache_type;
    
    // Get existing enrollment if any
    const { data: enrollment } = await supabaseClient
      .from("program_enrollments")
      .select("*")
      .eq("user_id", user.id)
      .eq("program_name", "Recover & Reclaim Program")
      .single();

    return new Response(JSON.stringify({ 
      isEligible,
      profile,
      enrollment,
      message: isEligible 
        ? "User is eligible for the program" 
        : "User needs a headache diagnosis to access the program"
    }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
      status: 200,
    });
  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
      status: 400,
    });
  }
});