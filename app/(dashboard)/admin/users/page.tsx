import { AdminUsersTable } from "@/components/admin/admin-users-table";

export default function AdminUsersPage() {
  return (
    <div className="space-y-4">
      <header className="flex items-end justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-text-secondary">
            Administração
          </p>
          <h1 className="text-lg font-semibold text-text-primary">Usuários</h1>
        </div>
      </header>
      <AdminUsersTable />
    </div>
  );
}
