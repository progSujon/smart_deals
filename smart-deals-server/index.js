const express = require("express");
const cors = require("cors");
require('dotenv').config()
const { MongoClient, ServerApiVersion, ObjectId } = require("mongodb");
console.log(process.env);


const app = express();
const port = process.env.PORT || 3000;

//middle ware
app.use(cors());
app.use(express.json());

// const dbUser = "smartdbuser";
// const dbPass = "kuJ6xpP8fxQJtOsF";

const uri = `mongodb+srv://${process.env.DB_USER}:${ process.env.DB_PASS}@cluster0.ivplppx.mongodb.net/?appName=Cluster0`;

// const uri = `mongodb+srv://${dbUser}:${dbPass}@cluster0.ivplppx.mongodb.net/?appName=Cluster0`;

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});

async function run() {
  try {
    // Connect the client to the server	(optional starting in v4.7)
    await client.connect();

    const db = client.db("smart_db");
    const productsCollection = db.collection("products");
    const bidsCollection = db.collection("bids");
    const usersCollection = db.collection("users");

    // app.post('/users',async (req,res) => {
    //     const newUser = req.body;

    //     const email = req.body.email;
    //     const query = {email:email};
    //     const exitingUser = await usersCollection.findOne(query)
    //     if(exitingUser){
    //         res.send({message:'user already exits. dont need to insert again'})
    //     }
    //     else{
    //         const result = await usersCollection.insertOne(newUser);
    //         res.send(result);
    //     }

    //     const result = await usersCollection.insertOne(newUser)
    //     res.send(result);
    // })

    app.post("/users", async (req, res) => {
      const newUser = req.body;

      const query = {
        email: newUser.email,
      };

      const existingUser = await usersCollection.findOne(query);

      if (existingUser) {
        return res.send({
          message: "User already exists",
        });
      }

      const result = await usersCollection.insertOne(newUser);

      res.send(result);
    });

    app.get("/users", async (req, res) => {
      const result = await usersCollection.find().toArray();
      res.send(result);
    });

    app.get("/products", async (req, res) => {
      // const projectFields = {title:1,price_min:1,price_max:1,image:1}
      // const cursor = productsCollection.find().sort({price_min:1}).skip(2).limit(2).project(projectFields);
      console.log(req.query);
      const email = req.query.email;
      const quary = {};
      if (email) {
        quary.email = email;
      }

      const cursor = productsCollection.find(quary);
      const result = await cursor.toArray();
      res.send(result);
    });

    app.get('/latest-products',async(req,res) => {
      const cursor = productsCollection.find().sort({created_at: -1}).limit(6);
      const result = await cursor.toArray();
      res.send(result)
    })

    app.get("/products/:id", async (req, res) => {
      const id = req.params.id;
      console.log("ID",id);
      
      // const quary = { _id: new ObjectId(id) };
      const result = await productsCollection.findOne({_id:id});
      console.log("RESULT:", result);
      res.send(result);
    });


//   app.get("/products/:id", async (req, res) => {
//   const id = req.params.id;


//   const result2 = await productsCollection.findOne({
//     _id: id,
//   });
//   console.log("String:", result2);

//   res.send({
//     string: result2,
//   });
// });



    app.post("/products", async (req, res) => {
      const newProduct = req.body;
      const result = await productsCollection.insertOne(newProduct);
      res.send(result);
    });

    app.delete("/products/:id", async (req, res) => {
      const id = req.params.id;
      const quary = { _id: new ObjectId(id) };
      const result = await productsCollection.deleteOne(quary);
  
      res.send(result);
    });

    app.patch("/products/:id", async (req, res) => {
      const id = req.params.id;
      const updateProduct = req.body;
      const query = { _id: new ObjectId(id) };
      const update = {
        $set: {
          name: updateProduct.name,
          price: updateProduct.price,
        },
      };
      const result = await productsCollection.updateOne(query, update);
      res.send(result);
    });

    //bids related api

    app.get("/bids", async (req, res) => {
      const email = req.query.email;
      const quary = {};
      if (email) {
        quary.buyer_email = email;
      }
      const cursor = bidsCollection.find(quary);
      const result = await cursor.toArray();
      res.send(result);
    });



    app.get('/products/bids/:productId',async(req,res) => {
      const productId = req.params.productId;
      const quary = {product:productId}
      const cursor = bidsCollection.find(quary).sort({bid_price:-1})
      const result = await cursor.toArray();
      res.send(result)
    })

    app.post("/bids", async (req, res) => {
      const newBid = req.body;
      const result = await bidsCollection.insertOne(newBid);
      res.send(result);
    });



    app.delete('/bids/:id',async (req,res) =>{
      const id = req.params.id;
      const quary = {_id:new ObjectId(id)}
      const result = await bidsCollection.deleteOne(quary);
      res.send(result);
    })

    await client.db("admin").command({ ping: 1 });
    console.log(
      "Pinged your deployment. You successfully connected to MongoDB!",
    );
  } finally {
  }
}
run().catch(console.dir);

app.listen(port, () => {
  console.log(`this server on running ${port} port`);
});
