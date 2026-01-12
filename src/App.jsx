import React, { useState } from "react";

const App = () => {
  const [head, sethead] = useState("");
  const [data, setdata] = useState("");
  const [task, settask] = useState([]);

  const submitHandler = (e) => {
    e.preventDefault();

    let copytask = [...task];
    copytask.push({ head, data });
    settask(copytask);

    sethead("");
    setdata("");
  };

  const deleteNote = (idx) => {
    const copytask = [...task];
    copytask.splice(idx, 1);
    settask(copytask);
  };

  return (
    <div className="min-h-dvh bg-linear-to-br from-gray-900 via-gray-800 to-black text-white">
      <div className="mx-auto max-w-6xl px-5 py-10 lg:flex lg:gap-10">
        {/* LEFT */}
        <div className="lg:w-1/2">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6 shadow-xl backdrop-blur-md">
            <h1 className="text-3xl font-black tracking-tight">Add Notes</h1>
            <p className="mt-1 text-sm text-white/60">
              Save your important tasks & notes quickly.
            </p>

            <form onSubmit={submitHandler} className="mt-6 flex flex-col gap-4">
              {/* Title */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-white/80">
                  Title
                </label>
                <input
                  value={head}
                  onChange={(e) => sethead(e.target.value)}
                  className="w-full rounded-xl border border-white/10 bg-gray-900/60 px-4 py-3 text-sm font-medium outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-400/30"
                  type="text"
                  placeholder="Enter title..."
                />
              </div>

              {/* Details */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-white/80">
                  Details
                </label>
                <textarea
                  value={data}
                  onChange={(e) => setdata(e.target.value)}
                  className="min-h-35 w-full resize-none rounded-xl border border-white/10 bg-gray-900/60 px-4 py-3 text-sm font-medium outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-400/30"
                  placeholder="Enter details..."
                ></textarea>
              </div>

              {/* Button */}
              <button className="mt-2 rounded-xl bg-indigo-500 px-5 py-3 text-sm font-extrabold text-white transition active:scale-[0.98] hover:bg-indigo-600">
                Add Note
              </button>
            </form>
          </div>
        </div>

        {/* RIGHT */}
        <div className="mt-10 lg:mt-0 lg:w-1/2">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6 shadow-xl backdrop-blur-md">
            <div className="flex items-center justify-between">
              <h1 className="text-3xl font-black tracking-tight">Recent Notes</h1>
              <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-bold text-white/70">
                {task.length} Notes
              </span>
            </div>

            <div className="mt-6 grid max-h-125 grid-cols-1 gap-4 overflow-auto pr-2 sm:grid-cols-2">
              {task.length === 0 ? (
                <div className="col-span-full rounded-xl border border-dashed border-white/15 bg-white/5 p-6 text-center text-white/60">
                  No notes added yet.
                </div>
              ) : (
                task.map((elem, idx) => {
                  return (
                    <div
                      key={idx}
                      className="group relative flex min-h-45 flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-linear-to-br from-white/10 to-white/5 p-5 shadow-lg transition hover:-translate-y-1 hover:border-indigo-400/40"
                    >
                      {/* Glow */}
                      <div className="pointer-events-none absolute -top-20 -right-20 h-40 w-40 rounded-full bg-indigo-500/20 blur-3xl"></div>

                      <div>
                        <h3 className="text-lg font-extrabold capitalize leading-tight text-white">
                          {elem.head}
                        </h3>
                        <p className="mt-2 line-clamp-4 text-sm font-medium leading-relaxed text-white/65">
                          {elem.data}
                        </p>
                      </div>

                      <button
                        onClick={() => deleteNote(idx)}
                        className="mt-4 w-full rounded-xl bg-red-500/90 py-2 text-sm font-extrabold text-white transition active:scale-[0.98] hover:bg-red-600"
                      >
                        Delete
                      </button>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
