"use client"

import Link from "next/link"
import { useRouter, useSearchParams } from "next/navigation"

function Navbar() {
  const router = useRouter()
  const searchParams = useSearchParams()

  const archived = searchParams.get("archived")

  const handleFilter = (value: string | null) => {
    if (!value) {
      router.push("/")
    } else {
      router.push(`/?archived=${value}`)
    }
  }

  const baseStyle =
    "cursor-pointer text-xl pb-1 transition-all"

  const activeStyle =
    "border-b-4 border-blue-600"

  return (
    <div className="mt-4">
      <Link
        href="/create"
        className="bg-blue-600 px-6 py-2 rounded-sm text-lime-50 font-semibold"
      >
        Create New
      </Link>

      <div className="flex justify-end items-center gap-x-6 my-6">

        {/* All */}
        <div
          onClick={() => handleFilter(null)}
          className={`${baseStyle} ${
            archived === null ? activeStyle : "hover:underline"
          }`}
        >
          All
        </div>

        {/* Active */}
        <div
          onClick={() => handleFilter("false")}
          className={`${baseStyle} ${
            archived === "false" ? activeStyle : "hover:underline"
          }`}
        >
          Active
        </div>

        {/* Archive */}
        <div
          onClick={() => handleFilter("true")}
          className={`${baseStyle} ${
            archived === "true" ? activeStyle : "hover:underline"
          }`}
        >
          Archive
        </div>
      </div>
    </div>
  )
}

export default Navbar
