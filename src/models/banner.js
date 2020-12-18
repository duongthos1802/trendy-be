import mongoose, { Schema } from 'mongoose'
import timestamp from 'mongoose-timestamp'
import { BANNER_STATUS } from '../constants/enum'

const Banner = new Schema({
  name: {
    type: String
  },
  url: {
    type: String
  },
  codeEmbed: {
    type: String
  },
  description: {
    type: String
  },
  image: {
    type: String
  },
  published: {
    type: Boolean,
    default: true
  },
  images: {
    type: [String]
  },
  imageMobile: {
    type: String
  },
  // ref file
  files: [
    {
      type: Schema.Types.ObjectId,
      ref: 'File'
    }
  ],
  // ref recipe
  recipe: {
    type: Schema.Types.ObjectId,
    ref: 'Recipe'
  },
  // ref category
  category: {
    type: Schema.Types.ObjectId,
    ref: 'Category'
  },
  // ref banner group
  bannerGroup: {
    type: Schema.Types.ObjectId,
    ref: 'BannerGroup'
  },
  status: {
    type: String,
    enum: Object.values(BANNER_STATUS),

  }
})

Banner.plugin(timestamp)

export default mongoose.model('Banner', Banner)
