import prisma from "../config/prisma.js";

export const getStoreOwnerRatings = async (req, res) => {
  try {
    const ownerId = req.user.id; // comes from JWT/auth middleware

    // fetch stores with ratings and users who rated
    const stores = await prisma.store.findMany({
      where: { ownerId }, // only this owner's stores
      include: {
        ratings: {
          include: {
            user: { select: { id: true, name: true, email: true } }
          }
        }
      }
    });

    // format response
    const result = stores.map(store => ({
      storeId: store.id,
      storeName: store.name,
      averageRating: store.ratings.length > 0
        ? store.ratings.reduce((sum, r) => sum + r.rating, 0) / store.ratings.length
        : 0,
      ratings: store.ratings.map(rating => ({
        ratingId: rating.id,
        score: rating.rating,
        comment: rating.comment,
        ratedBy: rating.user
      }))
    }));

    res.json(result);
  } catch (err) {
    console.error("Error fetching store owner ratings:", err);
    res.status(500).json({ error: "Something went wrong" });
  }
};