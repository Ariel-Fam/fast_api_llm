import Image from "next/image";

export default function Loading () {

    return (


        <div role="status" className="flex justify-center items-center animate-spin mb-40">
            <Image src="/galaxy.png" alt="Loading" width={300} height={300} />
        </div>


    )
}