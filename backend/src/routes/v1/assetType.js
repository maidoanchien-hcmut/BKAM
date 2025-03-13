const express = require('express');
const { getAssetTypes, createAssetType, createManyAssetTypes, getAssetType, updateAssetType, deleteAssetType } = require('../../controllers/assetTypeController');
const router = express.Router();

// Xem danh sách loại tài sản
router.get('/', getAssetTypes)
// Thêm loại tài sản
router.post('/', createAssetType)
// Thêm nhiều loại tài sản (dùng cho việc import dữ liệu)
router.post('/many', createManyAssetTypes)
// Xem chi tiết thông tin loại tài sản
router.get('/:assetTypeId', getAssetType)
// Cập nhật thông tin loại tài sản
router.put('/:assetTypeId', updateAssetType)
// Xóa loại tài sản
router.delete('/:assetTypeId', deleteAssetType)

module.exports = router;
