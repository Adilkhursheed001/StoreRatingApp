import prisma from "../config/prisma.js";



export const getStores = async (req, res) => {
  try {
    const userId = req.user?.id; 

    const stores = await prisma.store.findMany({
      include: {
        ratings: true,
      },
    });

    const result = stores.map(store => {
      const overallRating =
        store.ratings.length > 0
          ? store.ratings.reduce((sum, r) => sum + r.rating, 0) / store.ratings.length
          : null;

      const userRating = store.ratings.find(r => r.userId === userId)?.rating || null;

      return {
        id: store.id,
        name: store.name,
        address: store.address,
        overallRating,
        userRating,
      };
    });

    res.json(result);
  } catch (err) {
    console.error("Error fetching stores:", err);
    res.status(500).json({ error: "Something went wrong" });
  }
};


export const submitRating = async (req, res) => {
  try {
    const userId = req.user.id;
    const { storeId, rating } = req.body;

    if (!storeId || !rating || rating < 1 || rating > 5) {
      return res.status(400).json({ error: "Valid storeId and rating (1-5) required" });
    }

    // Check store exists
    const store = await prisma.store.findUnique({ where: { id: storeId } });
    if (!store) return res.status(404).json({ error: "Store not found" });

    // Check if user already rated this store
    const existingRating = await prisma.rating.findFirst({
      where: { userId, storeId },
    });

    let newRating;
    if (existingRating) {
      // Update rating
      newRating = await prisma.rating.update({
        where: { id: existingRating.id },
        data: { rating },
      });
    } else {
      // Create rating
      newRating = await prisma.rating.create({
        data: { userId, storeId, rating },
      });
    }

    res.json({ message: "Rating submitted successfully", rating: newRating });
  } catch (err) {
    console.error("Error submitting rating:", err);
    res.status(500).json({ error: "Something went wrong" });
  }
};
