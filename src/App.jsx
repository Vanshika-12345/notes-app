import React, { useState,useEffect } from "react";
import { X } from "lucide-react";
import { toast } from "react-toastify";
const App = () => {
  const [title, setTitle] = useState("");
  const [details, setDetails] = useState("");
  const [task, setTask] = useState(() => {
  const savedNotes = localStorage.getItem("notes");
  return savedNotes ? JSON.parse(savedNotes) : [];
});
useEffect(() => {
  localStorage.setItem("notes", JSON.stringify(task));
}, [task]);
  const SubmitHandler = (e) => {
    e.preventDefault();

    if (!title.trim() || !details.trim()) return;

    setTask([...task, { title, details }]);
    toast.success("Notes Added Successfully!");
    setTitle("");
    setDetails("");
  };
  const deleteNote = (ind)=>
  {
    const copyTask = [...task];
    copyTask.splice(ind,1);
    setTask(copyTask);
    toast.error("Note deleted");
  }
  return (
    <div className="min-h-screen w-full bg-black p-4 sm:p-6 lg:p-10">
      <div className="flex flex-col lg:flex-row gap-8">

        {/* Left Section */}
        <div className="w-full lg:w-[35%] rounded-2xl border border-white bg-white/10 p-6 sm:p-8">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-light text-white ">
            My Notes
          </h1>

          <form
            onSubmit={SubmitHandler}
            className="mt-8 flex flex-col gap-6"
          >
            <input
              className="border border-white rounded-xl bg-transparent px-4 py-4 text-lg text-white outline-none"
              type="text"
              placeholder="Add Notes"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />

            <textarea
              className="border border-white rounded-xl bg-transparent px-4 py-4 text-lg text-white outline-none resize-none h-40"
              placeholder="Add Details"
              value={details}
              onChange={(e) => setDetails(e.target.value)}
            ></textarea>

            <button className="rounded-xl bg-white py-4 text-lg font-semibold text-black cursor-pointer hover:bg-gray-200 transition">
              Add Notes
            </button>
          </form>
        </div>

        {/* Right Section */}
        <div className="w-full lg:w-[65%] rounded-2xl border border-white bg-white/10 p-6 sm:p-8">
          <h1 className="mb-6 text-3xl sm:text-4xl lg:text-5xl font-light text-white ">
            Recent Notes
          </h1>

          {task.length === 0 ? (
            <p className="text-gray-400 text-lg">
              No notes added yet.
            </p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6">
              {task.map((elem, ind) => (
                <div
                  key={ind}
                  className=" relative min-h-56 w-full rounded-2xl bg-cover bg-center p-6 overflow-auto text-black"
                  style={{
                    backgroundImage:
                      "url('https://static.vecteezy.com/system/resources/thumbnails/010/793/873/small/a-lined-note-paper-covered-with-transparent-tape-on-a-yellow-background-with-a-white-checkered-pattern-free-png.png')",
                  }}
                >
                  <h2
                  onClick={(()=>
                  {
                  deleteNote(ind);
                  }
                  )}
                   className="absolute right-4 top-8 bg-red-600 rounded-full"><X /></h2>
                  <h3 className="text-lg sm:text-xl font-bold break-words">
                    {elem.title}
                  </h3>

                  <p className="mt-3 text-sm sm:text-base leading-relaxed break-words">
                    {elem.details}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default App;