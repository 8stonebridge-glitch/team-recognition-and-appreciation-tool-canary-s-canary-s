"use client";

export const dynamic = "force-dynamic";
import { useQuery, useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import { useAuth } from "@clerk/nextjs";
import { useState } from "react";

export default function ManageApplicationPage() {
  const { orgId, userId } = useAuth();
  const items = useQuery(
    api["manage-application"].queries.list,
    orgId ? { orgId } : "skip"
  );
  const remove = useMutation(api["manage-application"].mutations.remove);

  const [removing, setRemoving] = useState<string | null>(null);

  if (!orgId) {
    return <div className="p-6 text-muted-foreground">Select an organization to continue.</div>;
  }

  if (items === undefined) {
    return (
      <div className="p-6">
        <div className="animate-pulse space-y-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-12 bg-muted rounded" />
          ))}
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="p-6 text-center text-muted-foreground">
        <p className="text-lg mb-2">No items yet</p>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Manage Application</h1>
      </div>

      <div className="border rounded-lg overflow-hidden">
        <table className="w-full">
          <thead className="bg-muted">
            <tr>
              <th className="text-left px-4 py-3 text-sm font-medium">ID</th>
              <th className="text-left px-4 py-3 text-sm font-medium">Created</th>
              <th className="text-left px-4 py-3 text-sm font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item: any) => (
              <tr key={item._id} className="border-t hover:bg-muted/50">
                <td className="px-4 py-3 font-mono text-sm">{item._id}</td>
                <td className="px-4 py-3 text-sm text-muted-foreground">
                  {new Date(item.createdAt).toLocaleDateString()}
                </td>
                <td className="px-4 py-3">
                  <button
                    onClick={async () => {
                      setRemoving(item._id);
                      await remove({ id: item._id as any, orgId: orgId! });
                      setRemoving(null);
                    }}
                    disabled={removing === item._id}
                    className="text-sm text-destructive hover:underline disabled:opacity-50"
                  >
                    {removing === item._id ? "Removing..." : "Remove"}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
