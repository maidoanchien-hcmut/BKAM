const express = require("express");
const { getAssets, createAsset, createManyAssets, getAssetInfo, updateAssetInfo, changeAssetStatus } = require("../../controllers/assetController");


const router = express.Router();

// Xem danh sách tài sản (mặc định: isActive = 'true')	
router.get('/', getAssets)
// Thêm tài sản
router.post('/', createAsset)
// Thêm nhiều tài sản (dùng cho việc import dữ liệu)
router.post('/many', createManyAssets)
// Xem chi tiết thông tin của một tài sản nhất định
router.get('/:assetId', getAssetInfo)
// Cập nhật thông tin tài sản (chỉ cập nhật thông tin, không cập nhật trạng thái)
router.put('/:assetId', updateAssetInfo)
// Ẩn hoặc Hiện tài sản
router.patch('/:assetId/:status', changeAssetStatus)

module.exports = router;
