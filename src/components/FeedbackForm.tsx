import React, { useState } from "react";
import type { FeedbackItem } from "../App";

interface FeedbackFormProps {
  onAddFeedback: (item: FeedbackItem) => void;
}

export default function FeedbackForm({ onAddFeedback }: FeedbackFormProps) {
  const [name, setName] = useState("");
  const [category, setCategory] = useState("Performance");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!name || !message) return;

    const newFeedback: FeedbackItem = {
      id: Date.now(),
      name,
      category,
      message,
    };

    onAddFeedback(newFeedback);

    // reset form
    setName("");
    setCategory("Performance");
    setMessage("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="mb-6 p-4 bg-white dark:bg-gray-800 shadow rounded"
    >
      <h2 className="text-lg font-semibold mb-2">Submit Feedback</h2>

      <input
        type="text"
        placeholder="Your Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="w-full p-2 mb-2 border rounded"
        required
      />

      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        className="w-full p-2 mb-2 border rounded"
      >
        <option value="Performance">Performance</option>
        <option value="UI">UI</option>
        <option value="Bug">Bug</option>
        <option value="Other">Other</option>
      </select>

      <textarea
        placeholder="Your feedback..."
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        className="w-full p-2 mb-2 border rounded"
        required
      />

      <button
        type="submit"
        className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700"
      >
        Submit
      </button>
    </form>
  );
}
