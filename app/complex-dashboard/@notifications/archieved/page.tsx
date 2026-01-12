import { Card } from "../../../components/card";
import Link from "next/link";

export default function ArchivedNotifications() {
  return (
    <Card>
      <div className="font-bold">Archived Notifications</div>
      <div className="mt-2">
        <Link 
          href="/complex-dashboard" 
          className="text-blue-600 hover:text-blue-800 underline"
        >
          Back to Default
        </Link>
      </div>
    </Card>
  );
}