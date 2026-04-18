import { NextRequest, NextResponse } from 'next/server';
let _clientPromise: Promise<any> | null = null;
async function getClient() {
  if (!_clientPromise) { _clientPromise = (async () => { const { default: OpenAI } = await import('openai'); return new OpenAI({ apiKey: process.env.OPENAI_API_KEY, baseURL: 'https://api.deepseek.com/v1' }); })(); }
  return _clientPromise;
}
export async function POST(req: NextRequest) {
  try {
    const { celestial_target, location, date_range } = await req.json();
    const client = await getClient();
    const completion = await client.chat.completions.create({ model: 'deepseek-chat', messages: [{ role: 'user', content: `You are an expert astronomical observer and observational astronomer. Create an optimal observation plan for the following target.

Celestial Target: ${celestial_target}
Observer Location: ${location}
Observation Date Range: ${date_range}

Provide:
1. Rise, transit, and set times for the target during the date range
2. Best observation window(s) with altitude and azimuth at key times
3. Moon phase and its impact on sky darkness (Bortle scale estimate)
4. Optimal equipment recommendations (aperture, focal length, filters needed)
5. Exposure/capture settings if applicable (for imaging targets)
6. Weather and atmospheric conditions to check before observing
7. Companion objects visible in the same field of view
8. Safety and logistics notes for the observing site
9. Alternative targets if the primary target is not well-placed
10. Record-keeping template for the observation session

Use astronomical calculation principles and cite ephemeris data patterns.` }] });
    return NextResponse.json({ result: completion.choices[0].message.content });
  } catch (err: any) { return NextResponse.json({ error: err.message }, { status: 500 }); }
}