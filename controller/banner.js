const Banner = require("../model/banner");
const errorHandler = require("../utils/error_handler");
const add = errorHandler(async (req, res) => {
          const photoUrl = req.file.path || req.file.secure_url;

          const banner = new Banner({
                    photo: photoUrl
          });
          await banner.save();

          res.status(200).send({
                    success: true,
                    message: "تمت إضافة البانر بنجاح",
                    banner
          })
});
const allBanner = errorHandler(async (req, res) => {
      const banner = await Banner.find({});
      res.status(200).send({
            banner
      })
});
const updateBanners = errorHandler(async (req, res) => {
    const { bannerId } = req.body;
const banner = await Banner.findById(bannerId);
   
              const iconUrl = req.file.path || req.file.secure_url;
          banner.photo = iconUrl;

        const updateBanner = await banner.save();
    res.status(200).json(
        updateBanner
    )
})

const deleteBanner = errorHandler(async (req, res) => {
  const { id } = req.params;
  const banner = await Banner.findByIdAndDelete(id);

  if (!banner) {
    return res.status(404).json({ SUCCESS: false, message: "banner not found" });
  }

  res.status(200).json({ SUCCESS: true, message: "banner deleted successfully" });
});
const banner = errorHandler(async (req, res) => {
      const banner = await Banner.find({});
      res.status(200).send({
            banner
      })
});
module.exports = {
          add,
          allBanner,
          updateBanners,
          deleteBanner,
          banner
}