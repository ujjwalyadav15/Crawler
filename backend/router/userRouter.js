const express = require('express');
const router = express.Router();
const Model = require('../models/UserModel');
require('dotenv').config();
const jwt = require('jsonwebtoken');

//add
router.post('/add', (req, res) => {
  console.log(req.body);
  new Model(req.body).save()
  .then((result) => {
    res.status(200).json(result);
  }).catch((err) => {
    console.log(err);
    res.status(500).json(err);
  });
});

//getall
router.get('/getall', (req, res) => {
  Model.find()
  .then((result) => {
    res.status(200).json(result);
  }).catch((err) => {
    console.log(err);
    res.status(500).json(err);
  }); 
});

// : denotes url parameter
router.get('/getbyemail/:email' , (req, res) => {
 console.log(req.params.email);
 Model.findOne({email: req.params.email})
  .then((result) => {
    res.status(200).json(result);
  }).catch((err) => {
    console.log(err);
    res.status(500).json(err);
  });
});
 
router.get('/getbyid/:id', (req, res) => {
  Model.findById(req.params.id)
  .then((result) => {
    res.status(200).json(result); 
  }).catch((err) => {
    console.log(err); 
    res.status(500).json(err);
  });
});


router.get('/getbycompany/:name', (req, res) => {
  Model.find({company: req.params.name})
  .then((result) => {
    res.status(200).json(result);
  }).catch((err) => {
    console.log(err);
    res.status(500).json(err);
  });
});

router.delete('/delete/:id', (req, res) => {
  Model.findByIdAndDelete(req.params.id)  
  .then((result) => {
    res.status(200).json( result);
  }).catch((err) => {
    console.log(err);
    res.status(500).json(err);
  })
});

//update
router.put('/update/:id', (req, res) => {
  Model.findByIdAndUpdate(req.params.id, req.body , { new: true})
  .then((result) => {
    res.status(200).json(result);
  }).catch((err) => {
    console.log(err);
    res.status(500).json(err);
  });
  });

router.post('/authenticate', (req, res) => {
    Model.findOne({ email: req.body.email })
    .then((user) => {
      if (user && user.password === req.body.password) {
        
        const { _id, name, email } = user;
        const payload = { _id, name, email };

        jwt.sign(
          payload,
          process.env.JWT_SECRET,
          { expiresIn: '1d' },
          (err, token) => {
            if (err) {
              console.log(err);
              res.status(500).json({ message: 'Error generating token' });
            } else {
              res.status(200).json({ token, payload });
            }
          }
        );
      } else {
        res.status(401).json({ message: 'Login Failed: Invalid credentials' });
      }
    }).catch((err) => {
      console.log(err);
      res.status(500).json({ message: 'Server Error' });
    });
});


// --- NEW GOOGLE SIGN-IN ROUTE ---
router.post('/google-signin', async (req, res) => {
    const { name, email, sub } = req.body; // 'sub' is the unique Google ID

    try {
        let user = await Model.findOne({ email: email });

        if (user) {
            // User exists, log them in
            if (!user.googleId) {
                user.googleId = sub;
                await user.save();
            }
        } else {
            // User doesn't exist, create a new one
            user = new Model({
                name,
                email,
                googleId: sub,
            });
            await user.save();
        }

        // Generate JWT for the user
        const payload = { _id: user._id, name: user.name, email: user.email };
        jwt.sign(
            payload,
            process.env.JWT_SECRET,
            { expiresIn: '1d' },
            (err, token) => {
                if (err) {
                    return res.status(500).json({ message: 'Error generating token' });
                }
                res.status(200).json({ token, payload });
            }
        );

    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server Error during Google Sign-In' });
    }
});


module.exports = router;
