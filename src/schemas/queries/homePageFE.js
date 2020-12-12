// composer
import composer from '../composer'
// constant
import {
  RESOLVER_FIND_BY_ID,
  RESOLVER_FIND_MANY,
  RESOLVER_FIND_ONE
} from '../../constants/resolver'
// helper
import { pageHelper } from '../../models/extensions'
import { CATEGORY_FEATURE_COUNT, PRODUCT_IN_CATEGORY_FEATURE_COUNT, RECIPE_IN_CATEGORY_FEATURE_COUNT } from '../../constants'
import CategoryTC from '../composer/category'
import { PRODUCT_STATUS, RECIPE_STATUS, CATEGORY_OPTION, CATEGORY_STATUS } from '../../constants/enum'
import { CategoryOption } from '../composer/enum'

export default {
  getBannerHomePage: {
    type: composer.BannerGroupTC,
    args: {
      where: 'JSON'
    },
    resolve: async (_, { where }, context, info) => {
      // query
      try {
        // 1. get config home page
        const config = await pageHelper.getConfigHomePage()

        if (!config || !config.configBanner) {
          return null
        }

        // 2. get banner by config
        return await composer.BannerGroupTC.getResolver(
          RESOLVER_FIND_BY_ID
        ).resolve({
          args: {
            _id: config.configBanner.key
          }
        })
      } catch (error) {
        throw new Error(error)
      }
    }
  },

  //Done getBlockHomePage
  getBlockHomePage: {
    type: composer.BlockHomeTC,
    args: {
      where: 'JSON'
    },
    resolve: async (_, { where }, context, info) => {
      // query
      try {
        const blockHome = {
          block: null,
          blockSecond: null
        }

        // 1. get config home page
        const config = await pageHelper.getConfigHomePage()

        if (!config || !config.configBlock || !config.configBlockSecond) {
          return null
        }

        // 2. get block by config
        if (config.configBlock) {
          blockHome.block = await composer.HtmlBlockTC.getResolver(
            RESOLVER_FIND_BY_ID
          ).resolve({
            args: {
              _id: config.configBlock.key
            }
          })
        }

        // 2. get block 2 by config
        if (config.configBlockSecond) {

          blockHome.blockSecond = await composer.HtmlBlockTC.getResolver(
            RESOLVER_FIND_BY_ID
          ).resolve({
            args: {
              _id: config.configBlockSecond.key
            }
          })
        }

        return blockHome

      } catch (error) {
        throw new Error(error)
      }
    }
  },

  // Done getIntroduceBlock
  getIntroduceBlock: {
    type: composer.HtmlBlockTC,
    args: {
      where: 'JSON'
    },
    resolve: async (_, { where }, context, info) => {
      try {

        // 1. get config home page
        const config = await pageHelper.getConfigHomePage()

        if (!config || !config.configIntroduce) {
          return null
        }

        // 2. get Introduce by config
        return await composer.HtmlBlockTC.getResolver(
          RESOLVER_FIND_BY_ID
        ).resolve({
          args: {
            _id: config.configIntroduce.key
          }
        })

      } catch (error) {
        throw new Error(error)
      }
    }
  },

  categoryFeatures: {
    type: [composer.CategoryFeatureTC],
    args: {

    },
    resolve: async (_, args, context, info) => {
      // query
      try {
        // get config home page
        const config = await pageHelper.getConfigHomePage()

        const whereClause = {}
        let idWhereClause = []
        if (config) {
          const {
            // configCategory,
            configCategorySecond,
            configCategoryThird,
            configCategoryFour
          } = config



          if (configCategorySecond || configCategoryThird || configCategoryFour) {

            if (configCategorySecond && configCategorySecond.key) {
              idWhereClause.push(configCategorySecond.key)
            }

            if (configCategoryThird && configCategoryThird.key) {
              idWhereClause.push(configCategoryThird.key)
            }

            if (configCategoryFour && configCategoryFour.key) {
              idWhereClause.push(configCategoryFour.key)
            }

          }
        }

        // 1. get first 2 category
        let categories = []
        let indexId = 0

        while (indexId < idWhereClause.length) {
          const cate = await CategoryTC.getResolver(
            RESOLVER_FIND_ONE
          ).resolve({
            args: {
              filter: {
                _id: idWhereClause[indexId]
              },
              status: CATEGORY_STATUS.PUBLISHED,
              limit: CATEGORY_FEATURE_COUNT,
            }
          })

          if (cate) {
            categories.push(cate)
          }
          indexId++
        }

        if (!categories || categories.length === 0) {
          return []
        }

        // 2. get category info
        let resultData = []
        let index = 0

        while (index < categories.length) {

          // 2.1. get category name
          let productFilter = {
            OR: [
              {
                status: PRODUCT_STATUS.PUBLISHED
              }
            ],
            isPriority: true
          }

          productFilter.category = categories[index]._id
          const categoryName = categories[index].name

          let listProducts = []
          let listRecipes = []

          if (categories[index].option === CATEGORY_OPTION.PRODUCT) {
            listProducts = await composer.ProductTC.getResolver(
              RESOLVER_FIND_MANY
            ).resolve({
              args: {
                filter: productFilter,
                limit: PRODUCT_IN_CATEGORY_FEATURE_COUNT,
                // sort: args.orderBy
              }
            })
          }

          if (categories[index] === CATEGORY_OPTION.RECIPE) {
            listRecipes = await composer.RecipeTC.getResolver(
              RESOLVER_FIND_MANY
            ).resolve({
              args: {
                filter: {
                  category: productFilter,
                  status: RECIPE_STATUS.PUBLISHED
                },
                limit: RECIPE_IN_CATEGORY_FEATURE_COUNT
              }
            })
          }

          resultData.push({
            _id: categories[index]._id,
            index: categories[index].index,
            name: categoryName || null,
            option: categories[index].option,
            image: categories[index].image,
            slug: categories[index].slug,
            products: listProducts,
            recipes: listRecipes
          })

          index++
        }

        return resultData
      } catch (error) {
        throw new Error(error)
      }
    }
  },
  categoryProduct: {
    type: [composer.CategoryTC],
    args: {
      where: 'JSON'
    },
    resolve: async (_, { where }, context, info) => {
      // query
      try {

        let cateProduct = []

        const listCateProduct = await composer.CategoryTC.getResolver(
          RESOLVER_FIND_MANY
        ).resolve({
          args: {
            filter: {
              option: CATEGORY_OPTION.PRODUCT,
              status: CATEGORY_STATUS.PUBLISHED
            }
          }
        })

        if (listCateProduct && listCateProduct.length) {
          cateProduct = listCateProduct.filter((item => item.parentId))
        }

        return cateProduct

      } catch (error) {
        throw new Error(error)
      }
    }
  }
}
