const asyncHandler = require('express-async-handler');
const Goal = require('../model/goalModel');

// desc Get goals
// @route GET /api/goals
// @access Private
const getGoals =  asyncHandler(
    async(req, res) => {
    const goals = await Goal.find({user: req.user.id});
  res.status(200).json(goals);   
}
)
// desc Set goals
// @route Post /api/goals
// @access Private
const setGoals = asyncHandler(
async (req, res) => {
    if (!req?.body?.text) {
        res.status(400) 
        // .json({ message: 'Please add a text field' });
        throw new Error('Please add a text field');
        return;
    }
    // Create a new goal
    const goal = await Goal.create({
        text: req.body.text,
        user: req.user.id // Associate the goal with the authenticated user 
    });
    // Return the created goal
  res.status(200).json(goal);   
}
)
// desc Update goals
// @route PUT /api/goals?:id
// @access Private
const updateGoals = asyncHandler(
async (req, res) => {
    const goal = await Goal.findById(req.params.id);

    const user = await User.findById(req.user.id);
    // Check if the user is authorized to update the goal   
    if (!req.user) {
        res.status(401);
        throw new Error('User not found');
    }
    // Check if the goal exists
    if (!goal) {
        res.status(404);
        throw new Error('Goal not found');
    }
    // Check if the goal belongs to the user
    if (goal.user.toString() !== req.user.id) {
        res.status(401);
        throw new Error('User not authorized');
    }

    // Check if the goal exists
    if (!goal) {
        res.status(400);
        throw new Error('Goal not found');
    }
    const updatedGoal = await Goal.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true } //creates  new if the goal is not found
    );
  res.status(200).json({message: `updated goals by ID ${req.params.id}`});  
}
)
// desc Delete goals
// @route Delete /api/goals
// @access Private
const deleteGoals = asyncHandler(
async (req, res) => {
    const goal = await Goal.findById(req.params.id);
    // Check if the user is authorized to update the goal   
    if (!req.user) {
        res.status(401);
        throw new Error('User not found');
    }
    // Check if the goal exists
    if (!goal) {
        res.status(404);
        throw new Error('Goal not found');
    }
    // Check if the goal belongs to the user
    if (goal.user.toString() !== req.user.id) {
        res.status(401);
        throw new Error('User not authorized');
    }

    // Check if the goal exists
    if (!goal) {
        res.status(400);
        throw new Error('Goal not found');
    }
    // Delete the goal
    await goal.deleteOne();    
  res.status(200).json({message: `deleted goals by ID ${req.params.id}`});  
}
)

module.exports = {
  getGoals,
  setGoals,
  updateGoals,
  deleteGoals
};