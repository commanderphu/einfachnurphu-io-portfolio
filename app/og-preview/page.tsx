// app/og-preview/page.tsx
import { OGPreview } from "@/components/mdx/OGPreview"

export default function Page() {
  return (
    <main className="min-h-screen bg-[#141414] text-white p-8">
      <h1 className="text-3xl font-bold mb-6 text-[#D6A419]">OG Image Preview</h1>
      <OGPreview />
    </main>
  )
}
