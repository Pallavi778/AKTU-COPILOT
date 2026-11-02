const feedbackModel = require('../models/Feedback');
const createFeedback = async function(req,res){
const {name,description,rating} = req.body;
try{
    const feedback = await feedbackModel.create({
        name,
        description,
        rating,
        user: req.user._id
    });
    return res.status(201).json({
    message: "Feedback submitted successfully!",
    feedback
});
}
catch(error){
    return res.status(500).json({
        message: "Internal server error",
        error:error.message
    })
}
}
const updateFeedback = async function(req, res) {

    const { name, description, rating } = req.body;

    try {

        const feedback = await feedbackModel.findOneAndUpdate(
            {
                _id: req.params.id,
                user: req.user._id
            },
            {
                name,
                description,
                rating
            },
            {
                new: true,
              //  Returns the updated document instead of the old document.
                runValidators: true
                // Makes sure your schema validations are applied during the update,
                //  such as rating between 1 and 5.
            }
        );

        if (!feedback) {
            return res.status(404).json({
                message: "Feedback not found or unauthorized"
            });
        }

        return res.status(200).json({
            message: "Feedback updated successfully!",
            feedback
        });

    }
    catch(error) {
        return res.status(500).json({
            message: "Internal server error",
            error: error.message
        });
    }
};
const deleteFeedback = async function(req, res) {

    try {

        const feedback = await feedbackModel.findOneAndDelete({
            _id: req.params.id,
            user: req.user._id
        });

        if (!feedback) {
            return res.status(404).json({
                message: "Feedback not found or unauthorized"
            });
        }

        return res.status(200).json({
            message: "Feedback deleted successfully!"
        });

    }
    catch(error) {

        return res.status(500).json({
            message: "Internal server error",
            error: error.message
        });

    }
};
const getAllFeedback = async function(req, res) {
    try {
        // Get all feedback, newest first
        const feedbacks = await feedbackModel
            .find()
            .sort({ createdAt: -1 });

        // Count unique students who submitted feedback
        const students = await feedbackModel.distinct('user');

        // Calculate average rating
        const result = await feedbackModel.aggregate([
            {
                $group: {
                    _id: null,
                    averageRating: { $avg: "$rating" }
                }
            }
        ]);

        const averageRating = result.length > 0
            ? Number(result[0].averageRating.toFixed(1))
            : 0;

        return res.status(200).json({
            success: true,
            totalStudents: students.length,
            averageRating,
            feedbacks
        });

    } catch(error) {
        return res.status(500).json({
            message: "Internal server error",
            error: error.message
        });
    }
};
module.exports = {createFeedback,updateFeedback,deleteFeedback,getAllFeedback};