import { notFound } from "next/navigation";
import { supabaseAdmin } from "@/lib/supabase";
import PostEditor from "@/components/admin/PostEditor";

export default async function EditarPostPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const { data: post, error } = await supabaseAdmin
    .from("posts")
    .select("*")
    .eq("id", id)
    .single();

  if (error || !post) notFound();

  return <PostEditor post={post} />;
}
