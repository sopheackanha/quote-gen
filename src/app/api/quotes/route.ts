import { createClient } from '@/utils/supabase/server'

export async function GET() {
    const supabase = await createClient();

    try {
        //get total count of quotes
        const { count, error: countError } = await supabase.from('quotes').select('*', { count: 'exact', head: true});

        if (countError) throw countError;

        // return response if no quotes
        if (count == 0 || count == null) {
            return new Response(JSON.stringify({
                error: 'No quotes found in the database'
            }), {
                status: 404,
                headers: { 'Content-Type': 'application/json' },
            })
        }

        //get random offset
        const randomOffset = Math.floor(Math.random() * count);

        // Fetch a single quote at the random index
        const { data, error } = await supabase
        .from('quotes')
        .select('*')
        .range(randomOffset, randomOffset)
        .single();

        if (error) {
        throw error;
        }

        return new Response(JSON.stringify(data), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
        });
    } catch (error) {
        console.error('Error fetching quote:', error);
        return new Response(JSON.stringify({ error: 'Failed to fetch quote' }), {
        status: 500,
        headers: { 'Content-Type': 'application/json' },
    });
  }
}



// btw ah drizzle folder ng vea mean meta mean ey ng run npx drizzle-kit generate tv vea jenh mor auto hai


