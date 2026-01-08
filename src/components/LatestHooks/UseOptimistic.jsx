import { useOptimistic } from "react";

function UseOptimistic({ comments }) {
  const [optimisticComments, addOptimisticComment] =
    useOptimistic(
      comments,
      (state, newComment) => [...state, newComment]
    );

  const submit = async (text) => {
    // optimistic update
    addOptimisticComment(text);

    try {
      await fetch("/api/comment", {
        method: "POST",
        body: JSON.stringify({ text }),
      });
    } catch (err) {
      console.error("Failed to save comment");
      // rollback handled automatically on next render
    }
  };

  return (
    <>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          submit(e.target.comment.value);
          e.target.reset();
        }}
      >
        <input name="comment" />
        <button>Add</button>
      </form>

      {optimisticComments.map((c, i) => (
        <p key={i}>{c}</p>
      ))}
    </>
  );
}

export default UseOptimistic;
