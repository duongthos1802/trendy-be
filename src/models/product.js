import mongoose, { Schema } from 'mongoose'
import timestamp from 'mongoose-timestamp'
// constants
import { PRODUCT_STATUS } from '../constants/enum'


const Product = new Schema(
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
      enum: Object.values(PRODUCT_STATUS)
    },
    category: {
      type: Schema.Types.ObjectId,
      ref: 'Category'
    },
    isPriority: {
      type: Boolean,
      default: false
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
    application: {
      type: String
    },
    packing: {
      type: String
    },
    preservation: {
      type: String
    },
    recipeSuggestion: {
      type: String
    },
    productSuggestion: {
      type: [{
        type: Schema.Types.ObjectId,
        ref: 'Product'
      }]
    },
    goodProduct: {
      type: Boolean,
      default: false
    },
    recipes: [{
      type: Schema.Types.ObjectId,
      ref: 'Recipe'
    }],
  },
  { collection: 'products' }
)

Product.plugin(timestamp)

export default mongoose.model('Product', Product)