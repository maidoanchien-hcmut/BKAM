const express = require('express');
const { getLocations, createLocation, createManyLocations, getLocation, updateLocation, deleteLocation } = require('../../controllers/locationController');
const router = express.Router();

// Xem danh sách vị trí
router.get('/', getLocations)
// Thêm vị trí
router.post('/', createLocation)
// Thêm nhiều vị trí (dùng cho việc import dữ liệu)
router.post('/many', createManyLocations)
// Xem chi tiết thông tin vị trí
router.get('/:locationId', getLocation)
// Cập nhật thông tin vị trí
router.put('/:locationId', updateLocation)
// Xóa vị trí
router.delete('/:locationId', deleteLocation)

module.exports = router;
