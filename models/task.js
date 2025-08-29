// models/task.js
const { Schema, model } = require('mongoose');

const validStatuses = ['pending', 'in_progress', 'completed'];

const TaskSchema = new Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 200 },
    description: { type: String, required: true, trim: true, maxlength: 2000 },
    dueDate: { type: Date, required: true },
    status: { type: String, enum: validStatuses, default: 'pending' }
  },
  {
    timestamps: true,
    toJSON: {
      virtuals: true,
      versionKey: false,
      transform: (_, ret) => {
        ret.id = ret._id.toString();
        delete ret._id;
        return ret;
      }
    }
  }
);

module.exports = model('Task', TaskSchema);
