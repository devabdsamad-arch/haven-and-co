import { notFound } from 'next/navigation'
import { getPropertyById, getSimilarProperties } from '@/data/properties'
import PropertyPageClient from './PropertyPageClient'

// Next.js 15: params is a Promise
export default async function PropertyPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const property = getPropertyById(id)

  if (!property) notFound()

  const similar = getSimilarProperties(id, 3)

  return <PropertyPageClient property={property} similar={similar} />
}