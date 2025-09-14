import React, { useState } from "react";
import type { FeedbackItem } from "./types/Feedback";
import FeedbackForm from "./components/FeedbackForm";
import FeedbackList from "./components/FeedbackList";

export default function App() {
  const [feedback, setFeedback] = useState<FeedbackItem[]>([]);
  const [filterCategory, setFilterCategory] = useState("All");

  const addFeedback = (item: FeedbackItem) => {
    setFeedback((prev) => [...prev, item]);
  };

  const deleteFeedback = (id: number) => {
    setFeedback((prev) => prev.filter((f) => f.id !== id));
  };

  const filteredFeedback =
    filterCategory === "All"
      ? feedback
      : feedback.filter((f) => f.category === filterCategory);

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-white p-6">
      <h1 className="text-2xl font-bold mb-4">Feedback System</h1>

      {/* Filter */}
      <div className="mb-4">
        <label className="mr-2 font-medium">Filter by Category:</label>
        <select
          value={filterCategory}
          onChange={(e) => setFilterCategory(e.target.value)}
          className="p-2 border rounded bg-white dark:bg-gray-800"
        >
          <option value="All">All</option>
          <option value="Performance">Performance</option>
          <option value="UI">UI</option>
          <option value="Bug">Bug</option>
          <option value="Other">Other</option>
        </select>
      </div>

      <FeedbackForm onAddFeedback={addFeedback} />
      <FeedbackList feedback={filteredFeedback} onDeleteFeedback={deleteFeedback} />
    </div>
  );
}
