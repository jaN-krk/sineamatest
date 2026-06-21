import { AdminShell } from "@/components/admin-shell";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getAllComments, setCommentApproval } from "@/lib/user-activity";

export const dynamic = "force-dynamic";

async function updateApproval(formData: FormData) {
  "use server";
  const id = String(formData.get("id") || "");
  const approved = String(formData.get("approved")) === "true";
  if (!id) return;
  await setCommentApproval(id, approved);
}

export default async function AdminCommentsPage() {
  const comments = await getAllComments(true);

  return (
    <AdminShell title="Yorum Yonetimi">
      <Card className="border-black/6 shadow-[0_18px_55px_rgba(17,17,17,0.07)]">
        <CardHeader>
          <CardTitle>Spoiler ve normal yorumlar</CardTitle>
        </CardHeader>
        <CardContent className="divide-y">
          {comments.length ? (
            comments.map((comment) => (
              <div key={comment.id} className="grid gap-2 py-4 text-sm">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="font-black text-[#111111]">{comment.mediaTitle || comment.mediaSlug}</p>
                  <p className="rounded-full bg-primary/10 px-3 py-1 text-xs font-black text-primary">
                    {comment.approved ? "Yayinda" : "Onay bekliyor"}
                  </p>
                </div>
                <p className="leading-6 text-[#444444]">{comment.body}</p>
                <p className="text-xs font-semibold text-muted-foreground">
                  Kullanici: {comment.userName || "CineScope uyesi"} - Puan: {comment.rating ?? "-"} - Spoiler:{" "}
                  {comment.spoiler ? "Evet" : "Hayir"} - Tip: {comment.type}
                </p>
                <div className="flex flex-wrap gap-2 pt-2">
                  {!comment.approved ? (
                    <form action={updateApproval}>
                      <input type="hidden" name="id" value={comment.id} />
                      <input type="hidden" name="approved" value="true" />
                      <Button type="submit" size="sm" className="rounded-full">
                        Onayla
                      </Button>
                    </form>
                  ) : (
                    <form action={updateApproval}>
                      <input type="hidden" name="id" value={comment.id} />
                      <input type="hidden" name="approved" value="false" />
                      <Button type="submit" size="sm" variant="outline" className="rounded-full">
                        Beklemeye al
                      </Button>
                    </form>
                  )}
                </div>
              </div>
            ))
          ) : (
            <p className="text-sm text-muted-foreground">Henuz yorum yok.</p>
          )}
        </CardContent>
      </Card>
    </AdminShell>
  );
}
