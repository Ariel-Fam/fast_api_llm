"use client";

import EntryForm from "@/components/EntryForm";
import { useState } from "react";
import { Card, CardTitle, CardContent } from "@/components/ui/card";
import Loading from "@/components/Loading";

export default function Home() {
  const [prompt, setPrompt] = useState("");
  const [aiResponse, setAiResponse] = useState("");
  const [promptResponses, setPromptResponses] = useState<{prompt: string, response: string}[]>([]);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    setAiResponse("");

    try {
      setIsLoading(true);
      const response = await fetch("/api/prompt", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ prompt }),
      });

      if (!response.ok) {
        const errorBody = await response.json().catch(() => ({}));
        const message =
          typeof errorBody.error === "string" && errorBody.error.length > 0
            ? errorBody.error
            : `Request failed with status ${response.status}`;
        setError(message);
        return;
      }

      const data = await response.json();
      setAiResponse(data.ai_response || "No response from AI");
      console.log(aiResponse);

      setPromptResponses([...promptResponses, {prompt, response: aiResponse}]);
      console.log(promptResponses);
    } catch (err) {
      setError("Unable to reach the backend. Is it running?");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className=" justify-center items-center">
      <EntryForm prompt={prompt} onPromptChange={setPrompt} onSubmit={handleSubmit} />

      {aiResponse ? (


        <div className="flex flex-col gap-4 items-center ">

          <Card className="p-7 items-center mb-10 w-[80vw] bg-green-400">
            <CardTitle>Prompt:</CardTitle>
            <CardContent>{prompt}</CardContent>
          </Card>

          <Card className="p-14 items-center mb-40 w-[80vw] bg-red-400">
            <CardTitle>AI Response:</CardTitle>
            <CardContent>{aiResponse}</CardContent>
          </Card>
          
        </div>



      ) : error ? (
        <Card className="p-14 items-center mb-80">
          <CardTitle>Error</CardTitle>
          <CardContent>{error}</CardContent>
        </Card>
      )  : isLoading ? (
        <Loading />
      ) : (
        ""
      )}

      

      
    </div>
  );
}
