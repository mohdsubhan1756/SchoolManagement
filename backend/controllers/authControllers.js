import userModel from '../models/userSchema.js';

export const getUser = async (req, res) => {
    try {
        const user = await userModel.findById(req.userId)
        if (!user) {
            return res.status(404).json({ success: false, message: "User not found" })
        }
        return res.status(200).json({ success: true, user })
    } catch (error) {
        return res.status(500).json({ message: 'Server error', error });
    }
}