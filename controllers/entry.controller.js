const router = require("express").Router()


const isSignedIn = require('../middleware/is-signed-in')

const Entry = require('../models/Entry')
const User = require("../models/user")

// All Enteries
router.get('/',
    async (req, res) => {
        try{
            const allEnteries = await Entry.find({
                isPublic: true
            })
            res.render('entry/all-enteries.ejs', {allEnteries})
        }
        catch(err){
            console.log(err)
        }
    }
)

// My Enteries
router.get('/my-enteries', isSignedIn,
    async (req, res) => {
        try{
            const allEnteries = await Entry.find({
                owner: req.session.user._id
            })
            res.render('entry/my-enteries.ejs', {allEnteries})
        }
        catch(err){
            console.log(err)
        }   
    }
)

// New Form
// GET:
router.get('/new', isSignedIn,
    (req, res) => {
        res.render('entry/new-entry.ejs')
    }
)
// POST:
router.post('/', isSignedIn,
    async (req, res) => {

        try{
            const enteryOwner = req.session.user._id
            const isPublic = Boolean(req.body.isPublic)

            await Entry.create({
                title: req.body.title,
                entryBody: req.body.entryBody,
                isPublic,
                owner: enteryOwner
            })

            res.redirect('/enteries/my-enteries')
        }
        catch(err){
            console.log(err)
        }
    }
)

// Update Entry
// GET
router.get('/my-enteries/:id/edit', isSignedIn,
    async (req, res) => {
        try{
            const entery = await Entry.findById(req.params.id)
            res.render('entry/edit-entry.ejs', {entery})
        }
        catch(err){
            console.log(err)
        }
    }
 )
// PUT
router.put('/my-enteries/:id', isSignedIn,
    async (req, res) => {
        try{

            const enteryOwner = req.session.user._id
            const isPublic = Boolean(req.body.isPublic)

            await Entry.findByIdAndUpdate(req.params.id, {
                title: req.body.title,
                entryBody: req.body.entryBody,
                isPublic,
                owner: enteryOwner
            })

            res.redirect('/enteries/my-enteries')
        }
        catch(err){
            console.log(err)
        }
    }
 )

// Delete entery
router.delete('/my-enteries/:id', isSignedIn, 
    async (req, res) => {
        try{
            await Entry.findByIdAndDelete(req.params.id)
            res.redirect('/enteries/my-enteries')
        }
        catch(err){
            console.log(err)
        }
    }

)
module.exports = router;
