import { EmptyState } from "./ui";

export function NoDb() {
  return (
    <EmptyState title="Database not connected">
      Set <code>MONGODB_URI</code> in the environment and run <code>npm run seed</code>. The public site keeps working from the
      built-in project list until then.
    </EmptyState>
  );
}
