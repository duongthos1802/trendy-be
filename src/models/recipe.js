import mongoose, { Schema } from 'mongoose'
import timestamp from 'mongoose-timestamp'
// constants
import { RECIPE_STATUS, RECIPE_LEVEL } from '../constants/enum'

const Recipe = new Schema(
  {
    name: {
      type: String,
      require: true
    },
    description: {
      type: String
    },
    slug: {
      type: String
    },
    status: {
      type: String,
      enum: Object.values(RECIPE_STATUS)
    },
    // category ref
    category: [{
      type: Schema.Types.ObjectId,
      ref: 'Category'
    }],
    isPriority: {
      type: Boolean,
      default: false
    },
    ingredient: {
      type: String
    },
    decorate: {
      type: String
    },
    method: {
      type: String
    },
    images: [
      {
        type: Schema.Types.ObjectId,
        ref: 'File'
      }
    ],
    pictures: {
      type: [String]
    },
    products: {
      type: [{
        type: Schema.Types.ObjectId,
        ref: 'Product'
      }]
    },
    recipeSuggestion: {
      type: [{
        type: Schema.Types.ObjectId,
        ref: 'Recipe'
      }]
    },
    goodRecipe: {
      type: Boolean,
      default: false
    },
  },
  { collection: 'recipes' }
)

Recipe.plugin(timestamp)

export default mongoose.model('Recipe', Recipe)