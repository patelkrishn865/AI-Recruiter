'use client';

import React, { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { supabase } from "@/services/supabaseClient";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

const SettingsPage = () => {
  const router = useRouter();

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      if (!data.session) {
        router.push("/auth");
      }
    });
  }, [router]);

  const handleLogout = async () => {
    const { error } = await supabase.auth.signOut();

    if (error) {
      console.error(error);
      toast.error("Logout failed");
      return;
    }

    toast.success("Logged out successfully");
    router.push("/auth");
  };

  return (
    <div className="max-w-3xl mx-auto py-10 px-4">
      <h1 className="text-2xl font-bold mb-6">Settings</h1>

      <div className="border rounded-2xl p-6">
        <h2 className="text-lg font-semibold">Security</h2>
        <p className="text-gray-500 text-sm mt-1">
          Manage authentication and sessions
        </p>

        <Button
          className="mt-5 w-full bg-red-500 hover:bg-red-600"
          onClick={handleLogout}
        >
          Logout
        </Button>
      </div>
    </div>
  );
};

export default SettingsPage;
