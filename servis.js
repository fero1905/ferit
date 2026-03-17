import express from 'express'
import cors from 'cors'
import { supabase } from './abc/supabaseClient.js'

const app = express()
const PORT = 3001

app.use(cors())
app.use(express.json())

app.listen(PORT, () => console.log(` Server ${PORT} portunda çalışıyor`))

app.get("/", (req, res) => {
  return res.json({status: true, message:"hosgeldin"})
})


app.post("/attendance", async (req, res) => {
  const { userId } = req.body;

  if (!userId) return res.status(400).json({ error: "userId gerekli" });

  try {
    const { data: activeRecords, error: selectError } = await supabase
      .from("attendances")
      .select("*")
      .eq("user_id", userId)
      .is("check_out", null);

    if (selectError) return res.status(500).json({ error: selectError.message });

    if (activeRecords.length > 0) {
      
      const { data, error } = await supabase
        .from("attendances")
        .update({ check_out: new Date().toISOString() })
        .eq("user_id", userId)
        .is("check_out", null)
        .select();

      if (error) return res.status(500).json({ error: error.message });
      return res.json({ message: "Check-out başarılı", data });
    } else {
    
      const { data, error } = await supabase
        .from("attendances")
        .insert([
          { user_id: userId, check_in: new Date().toISOString(), status: "on_time" },
        ])
        .select();

      if (error) return res.status(500).json({ error: error.message });
      return res.json({ message: "Check-in başarılı", data });
    }
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});


app.post("/shuttle/location", async (req, res) => {
  const { shuttleId, latitude, longitude } = req.body;

  if (!shuttleId || !latitude || !longitude) {
    return res
      .status(400)
      .json({ error: "shuttleId, latitude ve longitude gerekli" });
  }

  try {
    const { data: existing, error: selectError } = await supabase
      .from("servis")
      .select("*")
      .eq("shuttle_id", shuttleId)
      .maybeSingle();

    if (selectError) throw selectError;

    let result;
    if (existing) {
     
      const { data, error } = await supabase
        .from("servis")
        .update({ latitude, longitude, updated_at: new Date().toISOString() })
        .eq("shuttle_id", shuttleId)
        .select();

      if (error) throw error;
      result = data;
    } else {
    
      const { data, error } = await supabase
        .from("servis")
        .insert([{ shuttle_id: shuttleId, latitude, longitude }])
        .select();

      if (error) throw error;
      result = data;
    }

    res.json({ success: true, data: result });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


app.get("/shuttle/locations", async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("servis")
      .select("shuttle_id, latitude, longitude, updated_at");

    if (error) throw error;
    res.json({ success: true, data });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
