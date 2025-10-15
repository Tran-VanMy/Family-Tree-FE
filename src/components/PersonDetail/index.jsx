import React from 'react'
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  MenuItem,
  Select,
  InputLabel,
  FormControl,
} from '@mui/material'

export default function PersonDetail({
  open,
  onClose,
  name,
  gender,
  notes,
  birthYear,
  deathYear,
  avatarUrl,
  saving,
  onNameChange,
  onGenderChange,
  onNotesChange,
  onBirthYearChange,
  onDeathYearChange,
  onSave,
}) {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="xs"
      PaperProps={{
        sx: {
          margin: 0,
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
        },
      }}
    >
      <DialogTitle>Xem / Chỉnh sửa thông tin người</DialogTitle>
      <DialogContent>
        {/* === Ảnh đại diện + ô nhập tên === */}
        <div className="flex items-center gap-3 mb-3">
          <div className="w-18 h-18 rounded-full overflow-hidden flex items-center justify-center bg-gray-100 font-semibold text-2xl">
            {avatarUrl ? (
              <img
                src={avatarUrl}
                alt={name}
                className="w-full h-full object-cover"
              />
            ) : (
              <div>{name?.charAt(0) ?? '?'}</div>
            )}
          </div>

          <div className="flex-1">
            <TextField
              fullWidth
              label="Tên"
              value={name}
              onChange={onNameChange}
            />
          </div>
        </div>

        {/* === Giới tính === */}
        <div className="flex gap-2">
          <FormControl fullWidth>
            <InputLabel>Giới tính</InputLabel>
            <Select
              value={gender}
              label="Giới tính"
              onChange={onGenderChange}
            >
              <MenuItem value={''}>Chưa cung cấp</MenuItem>
              <MenuItem value={'Nam'}>Nam</MenuItem>
              <MenuItem value={'Nữ'}>Nữ</MenuItem>
              <MenuItem value={'Khác'}>Khác</MenuItem>
            </Select>
          </FormControl>
        </div>

        {/* === Ghi chú === */}
        <div className="mt-3">
          <TextField
            fullWidth
            label="Ghi chú"
            value={notes}
            onChange={onNotesChange}
            multiline
            rows={3}
          />
        </div>

        {/* === Năm sinh / Năm mất === */}
        <div className="flex gap-2 mt-3">
          <TextField
            fullWidth
            label="Năm sinh (yyyy)"
            type="number"
            inputProps={{ min: 1000, max: 3000 }}
            value={birthYear}
            onChange={onBirthYearChange}
          />
          <TextField
            fullWidth
            label="Năm mất (yyyy)"
            type="number"
            inputProps={{ min: 1000, max: 3000 }}
            value={deathYear}
            onChange={onDeathYearChange}
          />
        </div>
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose}>Hủy</Button>
        <Button onClick={onSave} variant="contained" disabled={saving}>
          {saving ? 'Đang lưu...' : 'Lưu'}
        </Button>
      </DialogActions>
    </Dialog>
  )
}
