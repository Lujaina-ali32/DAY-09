import { useState, useEffect, useMemo, useRef } from "react";
import "./App.css";

const defaultData = [
  "React Hooks",
  "JavaScript",
  "Tailwind CSS",
  "Frontend Developer",
  "Web Development",
  "UI Design"
];

export default function App() {
  const [data, setData] = useState([]);
  const [search, setSearch] = useState("");
  const [newItem, setNewItem] = useState("");
  const [sortOrder, setSortOrder] = useState("asc");
  const [view, setView] = useState("list");

  const inputRef = useRef(null);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("skills"));
    if (!saved || saved.length === 0) setData(defaultData);
    else setData(saved);
  }, []);

  useEffect(() => {
    localStorage.setItem("skills", JSON.stringify(data));
  }, [data]);

  useEffect(() => {
    inputRef.current.focus();
  }, []);

  const addItem = () => {
    if (newItem.trim() !== "") {
      setData([...data, newItem]);
      setNewItem("");
    }
  };

  const deleteItem = (item) => {
    const updated = data.filter((i) => i !== item);
    if (updated.length === 0) setData(defaultData);
    else setData(updated);
  };

  const resetDefault = () => setData(defaultData);

  const filteredData = useMemo(() => {
    let result = data.filter((item) =>
      item.toLowerCase().includes(search.toLowerCase())
    );

    result.sort((a, b) =>
      sortOrder === "asc"
        ? a.localeCompare(b)
        : b.localeCompare(a)
    );

    return result;
  }, [search, data, sortOrder]);

  return (
    <div className="min-h-screen bg-[#1A120B] text-[#F5F5DC] flex items-center justify-center px-3 sm:px-4 py-6">

      <div className="w-full max-w-3xl bg-[#3C2A21] border border-[#5C4033] 
      p-4 sm:p-6 rounded-2xl shadow-xl animate-fade">
        <h1 className="text-xl sm:text-2xl font-bold text-center mb-4 text-[#D4AF37]">
          Smart Search Manager 🚀
        </h1>

    
        <input
          ref={inputRef}
          type="text"
          placeholder="Search skills..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full p-2.5 sm:p-3 rounded-lg bg-[#1A120B] border border-[#5C4033] mb-3
          text-sm sm:text-base
          focus:outline-none focus:ring-2 focus:ring-[#D4AF37]
          placeholder:text-[#CBB89D] transition"
        />


        <div className="flex flex-col sm:flex-row gap-2 mb-3">
          <input
            type="text"
            placeholder="Add new skill..."
            value={newItem}
            onChange={(e) => setNewItem(e.target.value)}
            className="flex-1 p-2.5 sm:p-3 rounded-lg bg-[#1A120B] border border-[#5C4033]
            text-sm sm:text-base
            focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
          />

          <button
            onClick={addItem}
            className="bg-[#D4AF37] text-[#1A120B] px-4 py-2 rounded-lg
            hover:bg-[#E6C766] transition font-semibold text-sm sm:text-base"
          >
            Add
          </button>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4">

          <div className="flex gap-2 flex-wrap">
            <button
              onClick={() =>
                setSortOrder(sortOrder === "asc" ? "desc" : "asc")
              }
              className="bg-[#5C4033] px-3 py-1.5 rounded-md hover:bg-[#6B4A3A] transition text-xs sm:text-sm"
            >
              Sort: {sortOrder.toUpperCase()}
            </button>

            <button
              onClick={() =>
                setView(view === "list" ? "grid" : "list")
              }
              className="bg-[#5C4033] px-3 py-1.5 rounded-md hover:bg-[#6B4A3A] transition text-xs sm:text-sm"
            >
              View: {view === "list" ? "List" : "Grid"}
            </button>

            <button
              onClick={resetDefault}
              className="bg-[#D4AF37] text-[#1A120B] px-3 py-1.5 rounded-md hover:bg-[#E6C766] transition text-xs sm:text-sm"
            >
              Reset
            </button>
          </div>

        
          <p className="text-xs sm:text-sm text-[#CBB89D]">
            Total Skills:{" "}
            <span className="text-[#D4AF37] font-semibold">
              {data.length}
            </span>
          </p>
        </div>

      
        <div
          className={
            view === "grid"
              ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3"
              : "space-y-2"
          }
        >
          {filteredData.map((item, index) => (
            <div
              key={index}
              className="p-3 bg-[#1A120B] border border-[#5C4033]
              rounded-lg flex justify-between items-center
              hover:border-[#D4AF37] hover:scale-[1.02]
              transition duration-300 text-sm sm:text-base"
            >
              <span className="break-words">{item}</span>

              <button
                onClick={() => deleteItem(item)}
                className="text-[#D4AF37] hover:text-[#E6C766] ml-2"
              >
                ✖
              </button>
            </div>
          ))}
        </div>
        {filteredData.length === 0 && (
          <p className="text-center text-[#CBB89D] mt-4 animate-fade text-sm">
            No skills found 😢
          </p>
        )}
      </div>
    </div>
  );
}