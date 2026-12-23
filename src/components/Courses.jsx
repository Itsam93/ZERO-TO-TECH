import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { X } from "lucide-react";
import PUBLIC_API from "@/services/publicApi";
import { EnrollButton } from "@/components/buttons/EnrollButton";

const Courses = ({ fallback }) => {
  const [courses, setCourses] = useState([]);
  const [selected, setSelected] = useState(null);
  const [status, setStatus] = useState("loading");

  const load = useCallback(async () => {
    setStatus("loading");
    try {
      const res = await PUBLIC_API.get("/courses");
      const data = res?.data?.data ?? res?.data;
      setCourses(Array.isArray(data) ? data : []);
      setStatus("ready");
    } catch (err) {
      console.error(err);
      setStatus("error");
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setSelected(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  if (status === "loading" && fallback) return fallback;

  return (
    <section id="courses" className="mx-auto max-w-6xl px-6 py-24">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h2 className="text-4xl font-bold tracking-tight">Featured courses</h2>
        <Link to="/courses" className="font-semibold text-blue-600 hover:underline">
          View all courses →
        </Link>
      </div>

      {status === "loading" && <p className="mt-10 text-slate-500">Loading courses…</p>}
      {status === "error" && (
        <p className="mt-10 text-slate-600">
          Courses didn’t load.{" "}
          <button onClick={load} className="font-semibold text-blue-600 underline">Try again</button>
        </p>
      )}
      {status === "ready" && courses.length === 0 && (
        <p className="mt-10 text-slate-500">No courses are open right now.</p>
      )}

      {status === "ready" && (
        <div className="mt-10 grid gap-x-8 gap-y-10 md:grid-cols-3">
          {courses.slice(0, 3).map((course) => (
            <button
              key={course._id || course.id}
              onClick={() => setSelected(course)}
              className="group border-t-2 border-slate-900 pt-5 text-left hover:border-blue-600"
            >
              <h3 className="text-xl font-bold group-hover:text-blue-600">{course.title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">{course.description}</p>
              {course.duration && <p className="mt-4 text-sm text-slate-500">{course.duration}</p>}
            </button>
          ))}
        </div>
      )}

      {selected && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-900/50 px-4"
          onClick={() => setSelected(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={selected.title}
            className="relative max-h-[85svh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button onClick={() => setSelected(null)} aria-label="Close" className="absolute right-4 top-4">
              <X size={20} />
            </button>
            <h3 className="pr-8 text-2xl font-bold">{selected.title}</h3>
            <p className="mt-4 leading-7 text-slate-600">{selected.description}</p>
            <p className="mt-4 text-sm text-slate-500">
              {[selected.duration, selected.level].filter(Boolean).join(", ")}
            </p>
            <EnrollButton className="mt-8 w-full rounded-xl bg-blue-600 py-4 font-semibold text-white hover:bg-blue-700" />
          </div>
        </div>
      )}
    </section>
  );
};

export default Courses;
