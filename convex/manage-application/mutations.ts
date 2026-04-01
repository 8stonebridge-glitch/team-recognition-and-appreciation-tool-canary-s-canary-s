import { mutation } from "../_generated/server";
import { v } from "convex/values";

export const create = mutation({
  args: {
    orgId: v.string(),
    createdBy: v.string(),
    title: v.string(),
    status: v.string(),
  },
  returns: v.id("manage_application"),
  handler: async (ctx: any, args: any) => {
    const now = Date.now();
    return await ctx.db.insert("manage_application", {
      ...args,
      createdAt: now,
      updatedAt: now,
    });
  },
});

export const remove = mutation({
  args: { id: v.id("manage_application"), orgId: v.string() },
  returns: v.null(),
  handler: async (ctx: any, args: any) => {
    const item = await ctx.db.get(args.id);
    if (!item || item.orgId !== args.orgId) {
      throw new Error("Not found or unauthorized");
    }
    await ctx.db.delete(args.id);
    return null;
  },
});
