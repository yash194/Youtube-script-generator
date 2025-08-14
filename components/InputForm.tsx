// "use client";

// import React, { useState } from "react";

// type FormDataType = {
//   topic: string;
//   reference_video: string;
//   script_style: string;
//   tone: string;
//   target_audience: string;
//   language: string;
//   target_length: number;
// };

// const InputForm: React.FC = () => {
//   const [formData, setFormData] = useState<FormDataType>({
//     topic: "",
//     reference_video: "",
//     script_style: "narrative",
//     tone: "friendly",
//     target_audience: "general",
//     language: "english",
//     target_length: 5,
//   });

//   const [script, setScript] = useState<string | null>(null);
//   const [loading, setLoading] = useState<boolean>(false);

//   const handleChange = (
//     e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
//   ) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
//     e.preventDefault();
//     setLoading(true);
//     setScript(null);

//     try {
//       const res = await fetch("/api/generate", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(formData),
//       });

//       const data = await res.json();
//       setScript(data.script || "No script returned.");
//     } catch (error) {
//       console.error("Error submitting form:", error);
//       setScript("Failed to generate script.");
//     }

//     setLoading(false);
//   };

//   return (
//     <div className="max-w-2xl mx-auto p-4">
//       <h1 className="text-2xl font-bold mb-4">YouTube Script Generator</h1>
//       <form onSubmit={handleSubmit} className="space-y-4">
//         <input
//           type="text"
//           name="topic"
//           placeholder="Topic"
//           value={formData.topic}
//           onChange={handleChange}
//           required
//           className="w-full p-2 border rounded"
//         />
//         <input
//           type="url"
//           name="reference_video"
//           placeholder="Reference Video URL"
//           value={formData.reference_video}
//           onChange={handleChange}
//           required
//           className="w-full p-2 border rounded"
//         />
//         <input
//           type="text"
//           name="script_style"
//           placeholder="Script Style (e.g. narrative, educational)"
//           value={formData.script_style}
//           onChange={handleChange}
//           className="w-full p-2 border rounded"
//         />
//         <input
//           type="text"
//           name="tone"
//           placeholder="Tone (e.g. friendly, professional)"
//           value={formData.tone}
//           onChange={handleChange}
//           className="w-full p-2 border rounded"
//         />
//         <input
//           type="text"
//           name="target_audience"
//           placeholder="Target Audience"
//           value={formData.target_audience}
//           onChange={handleChange}
//           className="w-full p-2 border rounded"
//         />
//         <input
//           type="text"
//           name="language"
//           placeholder="Language"
//           value={formData.language}
//           onChange={handleChange}
//           className="w-full p-2 border rounded"
//         />
//         <input
//           type="number"
//           name="target_length"
//           placeholder="Video Length (in mins)"
//           value={formData.target_length}
//           onChange={handleChange}
//           className="w-full p-2 border rounded"
//         />
//         <button
//           type="submit"
//           className="w-full bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700"
//         >
//           {loading ? "Generating..." : "Generate Script"}
//         </button>
//       </form>

//       {script && (
//         <div className="mt-6 p-4 border rounded bg-gray-100 whitespace-pre-wrap">
//           <h2 className="text-lg font-semibold mb-2">Generated Script:</h2>
//           <p>{script}</p>
//         </div>
//       )}
//     </div>
//   );
// };

// export default InputForm;


"use client";

import React, { useState } from "react";
import { useRouter } from "next/router";

type FormDataType = {
  topic: string;
  reference_video: string;
  script_style: string;
  tone: string;
  target_audience: string;
  language: string;
  target_length: number;
};

const InputForm: React.FC = () => {
  const router = useRouter();
  const [formData, setFormData] = useState<FormDataType>({
    topic: "",
    reference_video: "",
    script_style: "narrative",
    tone: "friendly",
    target_audience: "general",
    language: "english",
    target_length: 5,
  });

  const [loading, setLoading] = useState<boolean>(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (data?.id) {
        // ✅ Redirect to polling result page
        router.push(`/result?id=${data.id}`);
      } else {
        alert("Error: Could not start script generation");
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      alert("Submission failed. Check console.");
    }

    setLoading(false);
  };

  return (
    <div className="max-w-2xl mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">YouTube Script Generator</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          name="topic"
          placeholder="Topic"
          value={formData.topic}
          onChange={handleChange}
          required
          className="w-full p-2 border rounded"
        />
        <input
          type="url"
          name="reference_video"
          placeholder="Reference Video URL"
          value={formData.reference_video}
          onChange={handleChange}
          required
          className="w-full p-2 border rounded"
        />
        <input
          type="text"
          name="script_style"
          placeholder="Script Style (e.g. narrative, educational)"
          value={formData.script_style}
          onChange={handleChange}
          className="w-full p-2 border rounded"
        />
        <input
          type="text"
          name="tone"
          placeholder="Tone (e.g. friendly, professional)"
          value={formData.tone}
          onChange={handleChange}
          className="w-full p-2 border rounded"
        />
        <input
          type="text"
          name="target_audience"
          placeholder="Target Audience"
          value={formData.target_audience}
          onChange={handleChange}
          className="w-full p-2 border rounded"
        />
        <input
          type="text"
          name="language"
          placeholder="Language"
          value={formData.language}
          onChange={handleChange}
          className="w-full p-2 border rounded"
        />
        <input
          type="number"
          name="target_length"
          placeholder="Video Length (in mins)"
          value={formData.target_length}
          onChange={handleChange}
          className="w-full p-2 border rounded"
        />
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700"
        >
          {loading ? "Generating..." : "Generate Script"}
        </button>
      </form>
    </div>
  );
};

export default InputForm;






// "use client";

// import React, { useState } from "react";

// type FormDataType = {
//   topic: string;
//   reference_video: string;
//   script_style: string;
//   tone: string;
//   target_audience: string;
//   language: string;
//   target_length: number;
// };

// type InputFormProps = {
//   onGenerated?: (id: string) => void;
// };

// const InputForm: React.FC<InputFormProps> = ({ onGenerated }) => {
//   const [formData, setFormData] = useState<FormDataType>({
//     topic: "",
//     reference_video: "",
//     script_style: "narrative",
//     tone: "friendly",
//     target_audience: "general",
//     language: "english",
//     target_length: 5,
//   });

//   const [loading, setLoading] = useState<boolean>(false);

//   const handleChange = (
//     e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
//   ) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
//     e.preventDefault();
//     setLoading(true);

//     try {
//       const res = await fetch("/api/generate", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(formData),
//       });

//       const data = await res.json();

//       if (data?.id) {
//         if (onGenerated) {
//           onGenerated(data.id); // Call the parent callback with the generated ID
//         }
//       } else {
//         alert("Error: Could not start script generation");
//       }
//     } catch (error) {
//       console.error("Error submitting form:", error);
//       alert("Submission failed. Check console.");
//     }

//     setLoading(false);
//   };

//   return (
//     <div className="max-w-2xl mx-auto p-4">
//       <h1 className="text-2xl font-bold mb-4">YouTube Script Generator</h1>
//       <form onSubmit={handleSubmit} className="space-y-4">
//         {/* input fields unchanged */}
//         {/* ... */}
//         <button
//           type="submit"
//           className="w-full bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700"
//         >
//           {loading ? "Generating..." : "Generate Script"}
//         </button>
//       </form>
//     </div>
//   );
// };

// export default InputForm;
