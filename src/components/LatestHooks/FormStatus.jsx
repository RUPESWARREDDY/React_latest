import React from 'react';
import SubmitButton from '@components/LatestHooks/SubmitButton';
"use server";

export async function submitAction(formData) {
  await new Promise((res) => setTimeout(res, 2000));
  const name = formData.get("username");
  console.log("Server Action Submitted Name:", name);
}

function FormStatus() {
  return (
    <div>
      <form action={submitAction}>
        <input name="username"/>
        <SubmitButton />
      </form>
    </div>
  );
}

export default FormStatus;
