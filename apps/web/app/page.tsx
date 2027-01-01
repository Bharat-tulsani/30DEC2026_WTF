import { db } from "@repo/db";

export default async function Home() {
  const user = await db.orm.public.User.first();

  return (
    <div>
      {user?.username}
    </div>
  );
}