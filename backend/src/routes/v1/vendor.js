const express = require('express');
const { getVendors, createVendor, createManyVendors, getVendor, updateVendor, deleteVendor } = require('../../controllers/vendorController');
const router = express.Router();

// Xem danh sách nhà cung cấp
router.get('/', getVendors)
// Thêm nhà cung cấp
router.post('/', createVendor)
// Thêm nhiều nhà cung cấp (dùng cho việc import dữ liệu)
router.post('/many', createManyVendors)
// Xem chi tiết thông tin nhà cung cấp
router.get('/:vendorId', getVendor)
// Cập nhật thông tin nhà cung cấp
router.put('/:vendorId', updateVendor)
// Xóa nhà cung cấp
router.delete('/:vendorId', deleteVendor)

module.exports = router;
