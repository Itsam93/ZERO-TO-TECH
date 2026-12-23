import { useEffect, useState } from "react";
import PUBLIC_API from "@/services/publicApi";

const Testimonials = () => {
  const [items, setItems] = useState([]);

  useEffect(() => {
    let mounted = true;
    PUBLIC_API.get("/testimonials")
      .then((res) => {
        const body = res?.data;
        const list = body?.data ?? body?.testimonials ?? body;
        if (mounted && Array.isArray(list)) setItems(list);
      })
      .catch((err) => console.error("Testimonials fetch error:", err));
    return () => {
      mounted = false;
    };
  }, []);

  // Hide the section until there is something real to show
  if (items.length === 0) return null;

  return (
    <section id="testimonials" className="bg-slate-50 px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-4xl font-bold tracking-tight">What students say</h2>
        <div className="mt-10 grid gap-10 md:grid-cols-3">
          {items.map((t) => (
            <figure key={t._id || t.id}>
              <blockquote className="text-lg leading-8">“{t.message}”</blockquote>
              <figcaption className="mt-4 text-sm text-slate-500">
                <strong className="text-slate-900">{t.name || "Anonymous"}</strong>
                {t.role && `, ${t.role}`}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
