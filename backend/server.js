const express = require('express')
const app = express()
const cors = require('cors')
const morgan = require('morgan')
require('dotenv').config()

app.use(morgan('dev'))
app.use(cors())
app.use(express.json())
app.use(express.urlencoded({extended: false}))

app.use('/api',require('./routes/router_auth'))
app.use('/api',require('./routes/router_judge'))
app.use('/api',require('./routes/router_manager'))
app.use('/api',require('./routes/router_candidate'))

app.listen(process.env.PORT,()=>{
    console.log(`Server Started At Port ${process.env.PORT}`)
})