"use client";

import { useRouter } from "next/router";
import InputForm from "../components/InputForm";

export default function Home() {
  const router = useRouter();

  const handleGenerated = (id: string) => {
    router.push(`/result?id=${id}`);
  };

  return (
    <div className="container">
      {/* <InputForm onGenerated={handleGenerated} /> */}
      <InputForm  />
    </div>
  );
}
