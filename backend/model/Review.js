// import mongoose from 'mongoose';

// const reviewSchema = new mongoose.Schema({
//   userId: {
//     type: mongoose.Schema.Types.ObjectId,
//     ref: 'User',
//     required: true
//   },
//   skills: {
//     type: [String],
//     default: []
//   },
//   experience: { 
//     type: String,
//     required: true,
//     trim: true
//   },
//   documents: [
//     {
//       url: { type: String },
//       filename: { type: String },
//     },
//   ],
// }, { timestamps: true });

// const Review = mongoose.model('Review', reviewSchema);

// export default Review;










// import mongoose from 'mongoose';

// const reviewSchema = new mongoose.Schema(
//   {
//     userId: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: 'User',
//       required: true,
//     },

//     companyName: {
//       type: String,
//       required: true,
//       trim: true,
//     },

//     status: {
//       type: String,
//       enum: ['Selected', 'Rejected'],
//       required: true,
//       default: 'Selected',
//     },

//     skills: {
//       type: [String],
//       default: [],
//     },

//     experience: {
//       type: String,
//       required: true,
//       trim: true,
//     },

//     documents: [
//       {
//         url: { type: String },
//         filename: { type: String },
//       },
//     ],
//   },
//   { timestamps: true }
// );

// const Review = mongoose.model('Review', reviewSchema);

// export default Review;








import mongoose from 'mongoose';

const reviewSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },

    companyName: {
      type: String,
      required: true,
      trim: true,
    },

    status: {
      type: String,
      enum: ['Selected', 'Rejected'],
      required: true,
      default: 'Selected',
    },

    skills: {
      type: [String],
      default: [],
    },

    experience: {
      type: String,
      required: true,
      trim: true,
    },

    documents: [
      {
        url: { type: String },
        filename: { type: String },
      },
    ],
  },
  { timestamps: true }
);

/* 
 ⭐ Prevent Duplicate Reviews 
 One student cannot submit more than one review 
 for the SAME company 
*/
reviewSchema.index({ userId: 1, companyName: 1 }, { unique: true });

const Review = mongoose.model('Review', reviewSchema);

export default Review;
