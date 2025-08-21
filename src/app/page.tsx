import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function Home() {
  return (
    <div className="font-sans items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <main className="flex flex-col gap-[32px] row-start-2 items-center sm:items-start">
        <h1 className="text-9xl p-20">Hospital Apps</h1>
      </main>
      <div className="flex gap-4 items-center flex-col sm:flex-row">
        <Link href={'/pasien'}>
          <Button className="w-[200px] h-[50px] rounded-xl">
            Pasien List
          </Button>
        </Link>
      </div>
    </div>
  )
}
