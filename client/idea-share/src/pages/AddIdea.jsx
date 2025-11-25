import React, { useState } from "react";

const AddIdea = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [tags, setTags] = useState("");
  const [category, setCategory] = useState("");

  const options = [
    "Health",
    "Education",
    "Technology",
    "Business",
    "Social",
    "Other",
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log({
      title,
      description,
      tags: tags.split(",").map((tag) => tag.trim()),
      category,
    });

    setTitle("");
    setDescription("");
    setTags("");
    setCategory("");
  };

  return (
    <div className="min-h-screen flex justify-center items-start p-10 bg-gradient-to-b from-white to-blue-100">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8 flex flex-col gap-4">
        <h1 className="text-3xl font-bold text-center text-[#1E3A8A]">
          Share Your Idea
        </h1>
        <p className="text-center text-gray-600 mb-4">
          Tell us about your innovative idea
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <label>Idea Title</label>
          <input
            type="text"
            placeholder="Study Buddy"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="border border-gray-300 rounded-lg p-2"
            required
          />

          <label>Description</label>
          <input
            type="text"
            placeholder="Describe your idea in detail"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="border border-gray-300 rounded-lg p-2"
          />

          <label>Tags (comma separated)</label>
          <input
            type="text"
            placeholder="Education,Productivity"
            value={tags}
            onChange={(e) => setTags(e.target.value)}
            className="border border-gray-300 rounded-lg p-2"
          />

          <label>Category</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="border border-gray-300 rounded-lg p-2"
            required
          >
            <option value="" disabled>
              Select a Category
            </option>
            {options.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>

          <div className="flex gap-4 mt-4">
            <button
              type="submit"
              className="bg-green-600 hover:bg-green-700 text-white rounded-xl px-5 py-3 flex-1"
            >
              Submit Idea
            </button>
            <button
              type="button"
              className="bg-gray-300 hover:bg-gray-400 text-black rounded-xl px-5 py-3 flex-1"
              onClick={() => {
                setTitle("");
                setDescription("");
                setTags("");
                setCategory("");
              }}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddIdea;
