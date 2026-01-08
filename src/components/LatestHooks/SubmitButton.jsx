"use client";

import { useFormStatus } from "react-dom";

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button 
      disabled={pending}
      type="submit"
      aria-busy={pending}
    >
      {pending ? "Submitting..." : "Submit"}
    </button>
  );
}

export default SubmitButton;