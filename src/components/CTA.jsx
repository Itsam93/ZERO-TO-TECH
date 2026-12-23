import { Link } from "react-router-dom";
import { ViewCoursesButton } from "@/components/buttons/ViewCoursesButton";

const CTA = () => (
  <section className="bg-blue-950 px-6 py-24 text-center text-white">
    <h2 className="text-4xl font-bold tracking-tight">Ready to start learning?</h2>
    <p className="mx-auto mt-4 max-w-xl text-blue-100">
      Create your account and pick the course that fits your goal.
    </p>
    <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
      <Link to="/register" className="rounded-xl bg-white px-10 py-3 font-semibold text-blue-950 hover:bg-blue-100">
        Enroll now
      </Link>
      <ViewCoursesButton className="rounded-xl border border-white/30 px-10 py-3 font-semibold text-white hover:bg-white/10" />
    </div>
  </section>
);

export default CTA;
