const express = require ('express')
const app = express();


app.get('/', (req, res) => {
    res.send('sever ready')
})

app.get("jokes",(req,res)=> {
const jokes = [
    {
        id: 1,
        title : "jaokes us fummy",
        content : " thid as ncdn..."
    },
    {
        id: 1,
        title: "jaokes mideam y",
        content: " thid as nckmijuhbhhb.."
    },
    {
        id: 1,
        title: " hfhfdjb bfiubgfny",
        content: " thid asAaysuh aya biucdjbiijdn..."
    }

];
res.send(jokes)
});

const port = process.env.PORT || 3000

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})
