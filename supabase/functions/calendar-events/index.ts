import { createClient } from 'npm:@supabase/supabase-js@2';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Client-Info, Apikey',
};

interface Event {
  id?: string;
  title: string;
  description?: string;
  start_time: string;
  end_time: string;
  color?: string;
  location?: string;
  all_day?: boolean;
}

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, {
      status: 200,
      headers: corsHeaders,
    });
  }

  try {
    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const supabaseKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    const supabase = createClient(supabaseUrl, supabaseKey);

    const url = new URL(req.url);
    const pathParts = url.pathname.split('/').filter(Boolean);
    const eventId = pathParts[pathParts.length - 1];

    if (req.method === 'GET') {
      const startParam = url.searchParams.get('start');
      const endParam = url.searchParams.get('end');

      let query = supabase
        .from('events')
        .select('*')
        .order('start_time', { ascending: true });

      if (startParam && endParam) {
        query = query
          .gte('start_time', startParam)
          .lte('end_time', endParam);
      }

      const { data, error } = await query;

      if (error) throw error;

      return new Response(JSON.stringify(data), {
        headers: {
          ...corsHeaders,
          'Content-Type': 'application/json',
        },
      });
    }

    if (req.method === 'POST') {
      const event: Event = await req.json();

      const { data, error } = await supabase
        .from('events')
        .insert([{
          title: event.title,
          description: event.description || '',
          start_time: event.start_time,
          end_time: event.end_time,
          color: event.color || '#3b82f6',
          location: event.location || '',
          all_day: event.all_day || false,
        }])
        .select()
        .single();

      if (error) throw error;

      return new Response(JSON.stringify(data), {
        status: 201,
        headers: {
          ...corsHeaders,
          'Content-Type': 'application/json',
        },
      });
    }

    if (req.method === 'PUT') {
      const event: Event = await req.json();

      if (!event.id) {
        throw new Error('Event ID is required for updates');
      }

      const { data, error } = await supabase
        .from('events')
        .update({
          title: event.title,
          description: event.description,
          start_time: event.start_time,
          end_time: event.end_time,
          color: event.color,
          location: event.location,
          all_day: event.all_day,
          updated_at: new Date().toISOString(),
        })
        .eq('id', event.id)
        .select()
        .single();

      if (error) throw error;

      return new Response(JSON.stringify(data), {
        headers: {
          ...corsHeaders,
          'Content-Type': 'application/json',
        },
      });
    }

    if (req.method === 'DELETE') {
      if (!eventId || eventId === 'calendar-events') {
        throw new Error('Event ID is required for deletion');
      }

      const { error } = await supabase
        .from('events')
        .delete()
        .eq('id', eventId);

      if (error) throw error;

      return new Response(JSON.stringify({ success: true }), {
        headers: {
          ...corsHeaders,
          'Content-Type': 'application/json',
        },
      });
    }

    return new Response(JSON.stringify({ error: 'Method not allowed' }), {
      status: 405,
      headers: {
        ...corsHeaders,
        'Content-Type': 'application/json',
      },
    });
  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 400,
      headers: {
        ...corsHeaders,
        'Content-Type': 'application/json',
      },
    });
  }
});