"use client"

import { Card, CardTitle, CardContent} from "@/components/ui/card"
import { Textarea } from "./ui/textarea"
import { Button } from "./ui/button"
import Image from "next/image"

type formProps = {

    prompt: string
    onPromptChange: (value: string) => void
    onSubmit: (e: React.FormEvent<HTMLFormElement>) => void

}


export default function EntryForm ({prompt, onPromptChange, onSubmit}: formProps) {

    return (

        <form onSubmit={onSubmit}>

            <div className="flex flex-col items-center mt-24">

                <div className="flex flex-row items-center justify-center">

                    <Image
                    src={"/fastApi.png"}
                    alt=""
                    height={140}
                    width={300}
                    className=""
                    />

                    <Image
                    src={"/space_pointer.png"}
                    alt=""
                    height={180}
                    width={180}
                    className=""
                    />
                </div>


                <Card className="p-14 items-center">

                    <CardTitle>
                        App description
                    </CardTitle>

                    <CardContent>

                        Chat with a locally installed llama 3.1 Model that has been installed through Ollama

                    </CardContent>

                </Card>

            </div>

            <div className="flex flex-col items-center mt-24">

                <label className="mb-10">Enter a promt for the Ai:</label>

                <Textarea className="bg-gray-100 text-black w-[80vw]" value={prompt} onChange={(e) => onPromptChange(e.target.value)} />

                <Button className="mt-10 mb-40 bg-blue-500 text-black" type="submit">Submit</Button>

            </div>
        </form>
    )

}


