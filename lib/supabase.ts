import { createClient } from '@supabase/supabase-js'

const supabaseUrl  = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseKey  = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseKey)

// ── Types ──────────────────────────────────────────────────────────
export type EnquiryInsert = {
  name:        string
  email:       string
  phone?:      string
  interest?:   'Buy' | 'Rent' | 'Valuation' | 'General'
  message?:    string
  property_id?: string
}

export async function submitEnquiry(data: EnquiryInsert) {
  const { error } = await supabase.from('enquiries').insert(data)
  if (error) throw error
}