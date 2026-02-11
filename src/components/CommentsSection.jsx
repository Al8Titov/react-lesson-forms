import { useState, useOptimistic, useActionState } from "react";
import { useRef } from "react";

async function addCommentAction(prevState, formData) {
  const text = formData.get("comment");

  // имитация запроса
  await new Promise(resolve => setTimeout(resolve, 1500));

  // случайная ошибка
  if (Math.random() < 0.3) {
    throw new Error("Ошибка сервера. Попробуйте снова.");
  }

  return {	
    success: true,
    comment: {
      id: Date.now(),
      text
    }
  };
}

function CommentsSection() {
  const [comments, setComments] = useState([
    { id: 1, text: "Первый комментарий" }
  ]);

  const [optimisticComments, addOptimisticComment] = useOptimistic(
    comments,
    (state, newComment) => [...state, newComment]
  );
const formRef = useRef(null);
  const [actionState, formAction, isPending] = useActionState(
  async (prevState, formData) => {
    try {
      const result = await addCommentAction(prevState, formData);

      setComments(prev => [...prev, result.comment]);

      formRef.current?.reset();

      return { error: null };
    } catch (error) {
      return { error: error.message };
    }
  },
  { error: null }
);

  function handleSubmit(event) {
    const formData = new FormData(event.currentTarget);
    const text = formData.get("comment");

    if (!text.trim()) return;

    addOptimisticComment({
      id: Date.now(),
      text
    });
  }

  return (
    <div style={{ maxWidth: "400px" }}>
      <h2>Комментарии</h2>

      <ul>
        {optimisticComments.map(comment => (
          <li key={comment.id}>{comment.text}</li>
        ))}
      </ul>

      <form
			  ref={formRef}
        action={formAction}
        onSubmit={handleSubmit}
      >
        <textarea
          name="comment"
          placeholder="Напишите комментарий..."
          disabled={isPending}
          style={{ width: "100%", marginBottom: "8px" }}
        />

        <button type="submit" disabled={isPending}>
          {isPending ? "Отправка..." : "Отправить"}
        </button>
      </form>

      {actionState.error && (
        <p style={{ color: "red" }}>{actionState.error}</p>
      )}
    </div>
  );
}

export default CommentsSection;