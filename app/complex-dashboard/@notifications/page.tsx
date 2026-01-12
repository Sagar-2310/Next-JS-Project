import { Card } from "../../components/card";
import Link from "next/link";

export default function Notifications() {
  return (
    <Card>
      <div className="font-bold">Notifications</div>
      <div className="mt-2">
        <Link 
          href="/complex-dashboard/archieved" 
          className="text-blue-600 hover:text-blue-800 underline"
        >
          View Archived
        </Link>
      </div>
    </Card>
  );
}