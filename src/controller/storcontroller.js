import prisma from "../generated/prisma/index.js";


export const getStores = async (req, res) => {
  try {
    const userId = req.user?.id; // available if logged in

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
