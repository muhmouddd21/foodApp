"use client"
import { Input } from "@/components/ui/input"

function Search() {
  return (
    <div className="relative w-full max-w-sm">
      <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
      <Input
        type="text"
        placeholder="Search..."
        className="pl-10 pr-4 py-2 w-full rounded-full border border-gray-300 focus-visible:ring-2 focus-visible:ring-primary focus-visible:border-transparent transition"
      />
    </div>

  )
}

export default Search
