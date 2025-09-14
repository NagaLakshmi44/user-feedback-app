import React, { useState } from "react";
import type { FeedbackItem } from "../types/Feedback";
import ConfirmModal from "./ConfirmModal";

interface FeedbackListProps {
  feedback: FeedbackItem[];
  onDeleteFeedback: (id: number) => void;
}

export default function FeedbackList({ feedback, onDeleteFeedback }: FeedbackListProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [pendingId, setPendingId] = useState<number | null>(null);

  const handleDeleteClick = (id: number) => {
    setPendingId(id);
    setIsModalOpen(true);
  };

  const handleConfirm = () => {
    if (pendingId !== null) {
      onDeleteFeedback(pendingId);
    }
    setIsModalOpen(false);
    setPendingId(null);
  };

  const handleCancel = () => {
    setIsModalOpen(false);
    setPendingId(null);
  };

  if (feedback.length === 0) {
    return <p className="text-gray-500">No feedback yet.</p>;
  }

  return (
    <>
      <div className="space-y-2">
        {feedback.map((item) => (
          <div
            key={item.id}
            className="p-4 bg-white dark:bg-gray-800 shadow rounded flex justify-between items-start"
          >
            <div className="pr-4">
              <p className="font-semibold">{item.name}</p>
              <p className="text-sm text-gray-500">Category: {item.category}</p>
              <p className="mt-1">{item.message}</p>
            </div>

            <button
              onClick={() => handleDeleteClick(item.id)}
              className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
            >
              Delete
            </button>
          </div>
        ))}
      </div>

      <ConfirmModal
        isOpen={isModalOpen}
        title="Delete Feedback"
        message="Are you sure you want to delete this feedback? This action cannot be undone."
        onConfirm={handleConfirm}
        onCancel={handleCancel}
      />
    </>
  );
}
