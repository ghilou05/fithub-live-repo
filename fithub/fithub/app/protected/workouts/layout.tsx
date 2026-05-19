import WorkoutsSideNav from "../shared/tsx/WorkoutsSideNav";
import './layout.scss';

export default function ProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="workouts-layout">
        <WorkoutsSideNav />
        <div className="workouts__content">
            {children}
        </div>
    </div>
  );
}
