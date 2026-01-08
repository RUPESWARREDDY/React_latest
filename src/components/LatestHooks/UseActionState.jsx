import { useActionState } from "react";

async function register(prevState, formData) {
  const email = formData.get("email");
  console.log("Registering email:", email);
  console.log("Previous state:", prevState);
  await new Promise(r => setTimeout(r, 2000));
  return { success: true };
}

export default function UseActionState() {
  const [state, submit, pending] = useActionState(register, null);

  return (
    <form action={submit}>
      <input name="email" />
      <button disabled={pending}>
        {pending ? "Registering..." : "Register"}
      </button>
      {state?.success && <p>Registered!</p>}
    </form>
  );
}
