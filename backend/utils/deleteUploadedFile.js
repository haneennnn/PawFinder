const cloudinary = require("../config/cloudinary");
const path = require("path");

async function deleteUploadedFile(imageUrl) {
  try {
    if (!imageUrl) return;

    const url = new URL(imageUrl);

    const uploadIndex = url.pathname.indexOf("/upload/");

    if (uploadIndex === -1) {
      console.log("Invalid Cloudinary image URL");
      return;
    }

    let publicId = url.pathname.substring(uploadIndex + 8);

    const parts = publicId.split("/");

    // Remove Cloudinary version number, e.g. v123456
    if (/^v\d+$/.test(parts[0])) {
      parts.shift();
    }

    publicId = parts.join("/");

    // Remove image extension
    publicId = publicId.replace(/\.[^/.]+$/, "");

    const result = await cloudinary.uploader.destroy(publicId);

    console.log("Cloudinary deletion result:", result);

    return result;
  } catch (error) {
    console.error("Error deleting Cloudinary image:", error);
  }
}

module.exports = deleteUploadedFile;