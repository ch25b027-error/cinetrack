const express = require("express");
const router = express.Router();
const Movie = require("../models/Movie");
const auth = require("../middleware/auth");

router.post("/", auth, async (req, res) => {
    try {
        const { movieId, title, poster, rating, review } = req.body;
        const movie = await Movie.create({
            user: req.userId,
            movieId,
            title,
            poster,
            rating,
            review,
        });
        res.status(201).json(movie);

    }
    catch (err) {
        console.error(err);
        res.status(500).json({ message: "Error"});
    }
});

router.get("/", auth, async (req, res) => {
    try {
        const movies = await Movie.find({ user: req.userId });
        res.json(movies);
    }
    catch (err) { 
        res.status(500).json({ message: "Error" });
    }
});

router.put("/:id", auth, async (req, res) => {
    try {
        const { rating, review } = req.body;
        const movie = await Movie.findOneAndUpdate(
            {_id: req.params.id, user: req.userId },
            { rating, review },
            { new: true }
        );
        res.json(movie);
    }
    catch (err) {
        res.status(500).json({ message: "Error"});
    }
});

router.delete("/:id", auth, async (req,res) => {
    try {
        await Movie.findOneAndDelete({ _id: req.params.id, user: req.userId });
        res.json({ message:"movie removed" });
    }
     catch (err) {
        res.status(500).json({ message: "Error" })
    };
});


router.post("/:movieId/review", async (req, res) => {
    try {
        const { rating, review, userId, title, poster } = req.body;
        let movie = await Movie.findOne({
            movieId: req.params.movieId
        });
        if (!movie) {
            movie = new Movie({
                movieId: req.params.movieId,
                title,
                poster,
                reviews: []
            });
        }
        const existingReview = movie.reviews.find(r => r.user.toString() === userId);
        if (existingReview) {
            existingReview.rating = rating;
            existingReview.review = review;
        } else {
            movie.reviews.push({ user: userId, rating, review });
        }
        await movie.save();
             res.json({ message: "Review saved", movie});

    } catch (err) {
        res.status(500).json({ error: err.message});
    }
});

router.delete("/:movieId/review/:userId", async (req, res) => {
    try {
        const movie = await Movie.findOne({ movieId: req.params.movieId });
        if (!movie) 
            return res.status(404).json({ message: "Movie not found "});
        movie.reviews = moie.reviews.filter(r => r.user.toString() !== req.params.userId);
        await movie.save();
        res.json({ message: "review deleted"});
    }
    catch (err) {
        res.status(500).json({error: err.message});
    }
});


module.exports = router;