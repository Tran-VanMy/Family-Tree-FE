import React, { useState } from "react";
import { Link } from "react-router-dom";
import PersonDetail from "../components/PersonDetail";

export default function FamilyTree() {
  // Trạng thái bật/tắt modal chi tiết người
  const [openDetail, setOpenDetail] = useState(false);

  // Dữ liệu của người đang được chọn (hiện trong modal)
  const [selectedPerson, setSelectedPerson] = useState({
    name: "",
    gender: "",
    notes: "",
    birthYear: "",
    deathYear: "",
    avatarUrl: "",
  });

  // Khi click vào 1 người trong danh sách → mở modal
  const handleOpenDetail = (person) => {
    setSelectedPerson(person); // nạp dữ liệu người đó vào modal
    setOpenDetail(true);       // mở modal
  };

  // Khi nhấn nút "Lưu" trong modal
  const handleSave = () => {
    console.log("Đã lưu thông tin:", selectedPerson);
    setOpenDetail(false); // tắt modal
  };

  return (
    <div className="app-container flex h-screen">
      {/* SIDEBAR TRÁI (Controls + Danh sách người) */}
      <div className="sidebar w-72 bg-white border-r border-gray-200 p-4 flex flex-col">
        {/* --- Tiêu đề --- */}
        <h3 className="mt-0 mb-2 text-lg font-semibold text-gray-800">Controls</h3>

        {/* --- Form thêm người --- */}
        <form className="mb-3">
          <input
            className="w-full p-2.5 mb-2 border border-gray-300 rounded-md"
            placeholder="Tên người"
          />

          <div className="flex gap-2 mb-2">
            <input
              type="number"
              min="1000"
              max="3000"
              placeholder="Năm sinh"
              className="flex-1 p-2.5 border border-gray-300 rounded-md"
            />
            <input
              type="number"
              min="1000"
              max="3000"
              placeholder="Năm mất"
              className="flex-1 p-2.5 border border-gray-300 rounded-md"
            />
          </div>

          <div className="flex flex-wrap gap-2 mb-2">
            <select className="flex-1 p-2.5 border border-gray-300 rounded-md">
              <option value="">Giới tính (tùy chọn)</option>
              <option value="Nam">Nam</option>
              <option value="Nữ">Nữ</option>
              <option value="Khác">Khác</option>
            </select>
            <input
              placeholder="Ghi chú ngắn"
              className="flex-1 p-2.5 border border-gray-300 rounded-md"
            />
          </div>

          <button
            type="button"
            className="w-full py-2.5 rounded-md bg-blue-600 text-white font-semibold"
          >
            Thêm người
          </button>
        </form>

        {/* --- Danh sách người --- */}
        <div className="flex flex-col flex-1 overflow-y-auto">
          <h4 className="mb-2 text-base font-semibold text-gray-700">Danh sách người</h4>

          {/* Danh sách mẫu 1 người (tạm thời fix cứng) */}
          <div
            className="flex items-center justify-between w-full p-2.5 bg-white rounded-lg shadow-sm hover:bg-gray-50 transition cursor-pointer"
            onClick={() =>
              handleOpenDetail({
                name: "Nguyễn Văn A",
                gender: "Nam",
                notes: "Ông tổ của dòng họ",
                birthYear: "1980",
                deathYear: "2020",
                avatarUrl: "",
              })
            }
          >
            <div className="flex items-center gap-3 flex-1">
              <div className="w-11 h-11 rounded-full bg-gray-100 flex items-center justify-center font-semibold text-gray-800">
                A
              </div>
              <div className="text-left flex-1">
                <div className="text-[13px] font-semibold text-gray-800">Nguyễn Văn A</div>
                <div className="text-[12px] text-gray-500">1980 - 2020</div>
              </div>
            </div>
            <button className="ml-3 px-2.5 py-1.5 bg-red-500 hover:bg-red-600 text-white rounded-md">
              🗑
            </button>
          </div>
        </div>
      </div>

      {/*  KHU VỰC CÂY PHẢ HỆ */}
      <div className="flow-container flex-1 bg-[#f6f7fb] relative">
        <div className="w-full h-full flex items-center justify-center text-gray-400 text-xl">
          (Khu vực hiển thị cây phả hệ)
        </div>
      </div>

      {/* SIDEBAR PHẢI (Thông tin user, tìm kiếm, danh sách) */}
      <div className="right-sidebar w-64 bg-white border-l border-gray-200 p-4 flex flex-col">
        {/* --- Thông tin user --- */}
        <div className="flex flex-col gap-1">
          <div className="text-sm font-bold">Xin Chào Nguyễn Văn A</div>
          <div className="text-xs text-gray-500">nguyenvana@example.com</div>
        </div>

        {/* --- Ô tìm kiếm --- */}
        <div className="mt-3">
          <input
            type="text"
            placeholder="Tìm theo tên hoặc năm sinh"
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm outline-none"
          />
        </div>

        {/* --- Danh sách người bên phải --- */}
        <div className="flex-1 min-h-0 mt-3 overflow-y-auto flex flex-col gap-2 pr-1">
          <div
            className="flex items-center justify-between bg-white rounded-lg shadow-sm p-3 hover:bg-gray-50 transition cursor-pointer"
            onClick={() =>
              handleOpenDetail({
                name: "Trần Thị B",
                gender: "Nữ",
                notes: "Con gái trưởng",
                birthYear: "1995",
                deathYear: "",
                avatarUrl: "",
              })
            }
          >
            <div className="flex items-center gap-3 flex-1">
              <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center font-semibold overflow-hidden">
                B
              </div>
              <div className="flex flex-col text-left flex-1">
                <div className="text-sm font-semibold">Trần Thị B</div>
                <div className="text-xs text-gray-500">1995 - </div>
              </div>
            </div>
            <button className="bg-red-500 text-white rounded-md p-2 hover:bg-red-600">
              🗑
            </button>
          </div>
        </div>

        {/* --- Footer (nút đăng xuất) --- */}
        <div className="mt-3">
          <button className="w-full bg-red-500 text-white rounded-md py-2 text-sm font-semibold hover:bg-red-600">
            <Link to="/login">Đăng xuất</Link>
          </button>
        </div>
      </div>

      {/* MODAL CHI TIẾT NGƯỜI */}
      <PersonDetail
        open={openDetail}
        onClose={() => setOpenDetail(false)}
        name={selectedPerson.name}
        gender={selectedPerson.gender}
        notes={selectedPerson.notes}
        birthYear={selectedPerson.birthYear}
        deathYear={selectedPerson.deathYear}
        avatarUrl={selectedPerson.avatarUrl}
        saving={false}
        onNameChange={(e) =>
          setSelectedPerson({ ...selectedPerson, name: e.target.value })
        }
        onGenderChange={(e) =>
          setSelectedPerson({ ...selectedPerson, gender: e.target.value })
        }
        onNotesChange={(e) =>
          setSelectedPerson({ ...selectedPerson, notes: e.target.value })
        }
        onBirthYearChange={(e) =>
          setSelectedPerson({ ...selectedPerson, birthYear: e.target.value })
        }
        onDeathYearChange={(e) =>
          setSelectedPerson({ ...selectedPerson, deathYear: e.target.value })
        }
        onSave={handleSave}
      />
    </div>
  );
}
