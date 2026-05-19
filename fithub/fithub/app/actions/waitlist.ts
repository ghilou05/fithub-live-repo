"use server";
import { createClient } from "@/lib/supabase/server";

export async function joinWaitlist(email: string): Promise<{ success: boolean; message: string }> {
    const supabase = await createClient();

    const { error } = await supabase
        .from("waitlist")
        .insert({ email });

    if (error) {
        console.error("[waitlist] insert error:", error.code, error.message);
        if (error.code === "23505") {
            return { success: false, message: "You're already on the list!" };
        }
        return { success: false, message: "Something went wrong. Please try again." };
    }

    return { success: true, message: "You're on the list! We'll notify you at launch." };
}
