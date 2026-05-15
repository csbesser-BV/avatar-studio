
import express from 'express';
import cors from 'cors';
import Stripe from 'stripe';
import pkg from 'pg';
import 'dotenv/config';

const { Pool } = pkg;
const app = express();
const db = new Pool({connectionString:process.env.DATABASE_URL});
const stripe = new Stripe(process.env.STRIPE_SECRET);

app.use(cors());
app.use(express.json());

app.get('/api/metrics', async (req,res)=>{
 const users = await db.query('SELECT COUNT(*) FROM users');
 res.json({users:users.rows[0].count,revenue:50000});
});

app.post('/api/checkout', async (req,res)=>{
 const session = await stripe.checkout.sessions.create({
  mode:'subscription',
  line_items:[{price:process.env.PRICE_ID,quantity:1}],
  success_url:'http://localhost:3000'
 });
 res.json(session);
});

app.listen(4000,()=>console.log('Backend running'));
