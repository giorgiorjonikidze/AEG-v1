import { NBG_CURRENCIES_URL } from '@/data/currency'

// Official National Bank of Georgia rates for showing GEL prices in EUR / USD.
// Display only: every booking is still priced and validated in GEL.
export const revalidate = 21600 // refresh at most every 6 hours

type NbgCurrency = { code: string; quantity: number; rate: number }

export async function GET() {
  try {
    const res = await fetch(NBG_CURRENCIES_URL, { next: { revalidate } })
    if (!res.ok) throw new Error(`NBG ${res.status}`)
    const data = (await res.json()) as Array<{ date?: string; currencies?: NbgCurrency[] }>
    const list = data?.[0]?.currencies ?? []
    const gelPer = (code: string) => {
      const c = list.find(x => x.code === code)
      return c && c.rate && c.quantity ? c.rate / c.quantity : null
    }
    const EUR = gelPer('EUR')
    const USD = gelPer('USD')
    if (!EUR || !USD) throw new Error('NBG rates missing')
    return Response.json({ date: (data[0].date ?? '').slice(0, 10), gelPer: { EUR, USD } })
  } catch (err) {
    console.error('[rates]', err)
    return Response.json({ error: 'Exchange rates unavailable.' }, { status: 502 })
  }
}
