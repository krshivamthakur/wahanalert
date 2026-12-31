"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { UserPlus, Search, Trash2, Edit3, X } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { StatCard } from "@/components/dashboard/StatCard";
import type { AdminUserItem } from "@/features/admin/store";

export default function AdminUsersPage() {
  const [users, setUsers] = useState<AdminUserItem[]>([]);
  const [unauthorized, setUnauthorized] = useState(false);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState<"ALL" | "OWNER" | "ADMIN" | "CUSTOMER">("ALL");

  // Create user modal state
  const [showCreate, setShowCreate] = useState(false);
  const [newName, setNewName] = useState("");
  const [newEmail, setNewEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [newRole, setNewRole] = useState<"OWNER" | "ADMIN" | "CUSTOMER">("OWNER");
  const [submitting, setSubmitting] = useState(false);

  // Edit user modal state
  const [editing, setEditing] = useState<AdminUserItem | null>(null);
  const [editName, setEditName] = useState("");
  const [editRole, setEditRole] = useState<"OWNER" | "ADMIN" | "CUSTOMER">("OWNER");
  const [editPassword, setEditPassword] = useState("");

  useEffect(() => {
    let ignore = false;
    async function load() {
      const res = await fetch("/api/admin/users");
      if (ignore) return;
      if (res.status === 401 || res.status === 403) {
        setUnauthorized(true);
        return;
      }
      if (res.ok) {
        const j = await res.json();
        setUsers(j.users ?? []);
      }
    }
    void load();
    return () => {
      ignore = true;
    };
  }, []);

  async function handleCreateUser(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await fetch("/api/admin/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: newName,
          email: newEmail,
          password: newPassword,
          role: newRole,
        }),
      });
      if (res.ok) {
        const j = await res.json();
        if (j.user) setUsers((prev) => [j.user, ...prev]);
        setShowCreate(false);
        setNewName("");
        setNewEmail("");
        setNewPassword("");
      }
    } finally {
      setSubmitting(false);
    }
  }

  async function toggleActive(u: AdminUserItem) {
    const res = await fetch("/api/admin/users", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: u.id, isActive: !u.isActive }),
    });
    if (res.ok) {
      setUsers((prev) =>
        prev.map((item) => (item.id === u.id ? { ...item, isActive: !u.isActive } : item))
      );
    }
  }

  async function handleSaveEdit(e: React.FormEvent) {
    e.preventDefault();
    if (!editing) return;
    setSubmitting(true);
    try {
      const res = await fetch("/api/admin/users", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: editing.id,
          name: editName,
          role: editRole,
          ...(editPassword.trim().length >= 6 ? { password: editPassword } : {}),
        }),
      });
      if (res.ok) {
        const j = await res.json();
        setUsers((prev) => prev.map((u) => (u.id === editing.id ? j.user : u)));
        setEditing(null);
        setEditPassword("");
      }
    } finally {
      setSubmitting(false);
    }
  }

  async function handleDelete(id: string) {
    const res = await fetch(`/api/admin/users?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    if (res.ok) {
      setUsers((prev) => prev.filter((u) => u.id !== id));
    }
  }

  if (unauthorized) {
    return (
      <Card className="p-6 text-center text-sm">
        <Link href="/admin/login" className="font-bold text-red-600 hover:underline">
          Sign in as Admin to manage users →
        </Link>
      </Card>
    );
  }

  const filtered = users.filter((u) => {
    const matchesRole = roleFilter === "ALL" || u.role === roleFilter;
    const term = search.trim().toLowerCase();
    const matchesTerm =
      !term ||
      u.name.toLowerCase().includes(term) ||
      u.email.toLowerCase().includes(term);
    return matchesRole && matchesTerm;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">User Manager</h1>
          <p className="text-xs text-slate-500">
            Create, edit, suspend, or change roles for owners and administrators.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowCreate((prev) => !prev)}
          className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-orange-500 px-4 py-2 text-xs font-bold text-white hover:bg-orange-600"
        >
          <UserPlus className="h-4 w-4" />
          Add User
        </button>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-5">
        <StatCard title="Total Users" value={users.length} />
        <StatCard title="Active" value={users.filter((u) => u.isActive).length} />
        <StatCard title="Owners" value={users.filter((u) => u.role === "OWNER").length} />
        <StatCard title="Customers" value={users.filter((u) => u.role === "CUSTOMER").length} />
        <StatCard title="Admins" value={users.filter((u) => u.role === "ADMIN").length} />
      </div>

      {/* Create User Panel */}
      {showCreate && (
        <Card className="border-orange-200 bg-orange-50/30">
          <form onSubmit={handleCreateUser} className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-bold text-slate-900">Create New User</h2>
              <button type="button" onClick={() => setShowCreate(false)}>
                <X className="h-4 w-4 text-slate-500" />
              </button>
            </div>
            <div className="grid gap-3 sm:grid-cols-4">
              <input
                type="text"
                required
                placeholder="Full Name"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
              />
              <input
                type="email"
                required
                placeholder="Email"
                value={newEmail}
                onChange={(e) => setNewEmail(e.target.value)}
                className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
              />
              <input
                type="password"
                required
                minLength={6}
                placeholder="Password (min 6)"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
              />
              <select
                value={newRole}
                onChange={(e) => setNewRole(e.target.value as "OWNER" | "ADMIN" | "CUSTOMER")}
                className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
              >
                <option value="OWNER">OWNER</option>
                <option value="CUSTOMER">CUSTOMER</option>
                <option value="ADMIN">ADMIN</option>
              </select>
            </div>
            <button
              type="submit"
              disabled={submitting}
              className="rounded-lg bg-slate-900 px-4 py-2 text-xs font-bold text-white hover:bg-slate-800"
            >
              {submitting ? "Creating..." : "Create User"}
            </button>
          </form>
        </Card>
      )}

      {/* Edit User Modal Card */}
      {editing && (
        <Card className="border-slate-300 bg-slate-50">
          <form onSubmit={handleSaveEdit} className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-bold text-slate-900">Edit User: {editing.email}</h2>
              <button type="button" onClick={() => setEditing(null)}>
                <X className="h-4 w-4 text-slate-500" />
              </button>
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              <input
                type="text"
                required
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
                className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
              />
              <select
                value={editRole}
                onChange={(e) => setEditRole(e.target.value as "OWNER" | "ADMIN" | "CUSTOMER")}
                className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
              >
                <option value="OWNER">OWNER</option>
                <option value="CUSTOMER">CUSTOMER</option>
                <option value="ADMIN">ADMIN</option>
              </select>
              <input
                type="password"
                placeholder="New password (optional)"
                value={editPassword}
                onChange={(e) => setEditPassword(e.target.value)}
                className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
              />
            </div>
            <button
              type="submit"
              disabled={submitting}
              className="rounded-lg bg-orange-500 px-4 py-2 text-xs font-bold text-white hover:bg-orange-600"
            >
              Save Changes
            </button>
          </form>
        </Card>
      )}

      {/* Search & Filters */}
      <Card className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name or email..."
            className="w-full rounded-lg border border-slate-300 py-2 pl-9 pr-3 text-sm"
          />
        </div>
        <div className="flex gap-1.5">
          {(["ALL", "OWNER", "CUSTOMER", "ADMIN"] as const).map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRoleFilter(r)}
              className={`rounded-lg px-3 py-1.5 text-xs font-bold ${
                roleFilter === r ? "bg-slate-900 text-white" : "bg-slate-100 text-slate-700"
              }`}
            >
              {r}
            </button>
          ))}
        </div>
      </Card>

      {/* Users Table */}
      <Card className="overflow-x-auto p-0">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase text-slate-500">
            <tr>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Email</th>
              <th className="px-4 py-3">Role</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filtered.map((u) => (
              <tr key={u.id} className="hover:bg-slate-50">
                <td className="px-4 py-3 font-medium text-slate-900">{u.name}</td>
                <td className="px-4 py-3 text-slate-600">{u.email}</td>
                <td className="px-4 py-3">
                  <span className="rounded bg-slate-100 px-2 py-0.5 text-xs font-bold">
                    {u.role}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                      u.isActive ? "bg-emerald-100 text-emerald-800" : "bg-rose-100 text-rose-800"
                    }`}
                  >
                    {u.isActive ? "Active" : "Suspended"}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => toggleActive(u)}
                      className="rounded-lg border border-slate-300 px-2.5 py-1 text-xs font-semibold hover:bg-slate-100"
                    >
                      {u.isActive ? "Suspend" : "Activate"}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setEditing(u);
                        setEditName(u.name);
                        setEditRole(u.role);
                        setEditPassword("");
                      }}
                      title="Edit user"
                      className="rounded-lg border border-slate-200 p-1.5 text-slate-700 hover:bg-slate-100"
                    >
                      <Edit3 className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(u.id)}
                      title="Delete user"
                      className="rounded-lg border border-rose-200 p-1.5 text-rose-600 hover:bg-rose-50"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}
