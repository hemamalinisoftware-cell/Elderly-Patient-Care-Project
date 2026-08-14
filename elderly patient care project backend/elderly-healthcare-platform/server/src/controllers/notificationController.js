const Notification = require("../models/Notification");


// Get logged in user notifications
exports.getMyNotifications = async (req, res) => {
  try {

    const notifications = await Notification.find({
      userId: req.user.id,
    })
    .sort({
      createdAt: -1,
    });


    res.status(200).json({
      success: true,
      count: notifications.length,
      notifications,
    });


  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};



// Mark notification as read
exports.markAsRead = async (req, res) => {
  try {

    const notification =
      await Notification.findOne({
        _id: req.params.id,
        userId: req.user.id,
      });


    if (!notification) {

      return res.status(404).json({
        message: "Notification not found",
      });

    }


    notification.read = true;

    await notification.save();


    res.status(200).json({
      success: true,
      notification,
    });


  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
};



// Create notification
exports.createNotification = async (req, res) => {
  try {

    const notification =
      await Notification.create({

        userId: req.body.userId,

        message: req.body.message,

        type: req.body.type || "system",

      });


    res.status(201).json(notification);


  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
};